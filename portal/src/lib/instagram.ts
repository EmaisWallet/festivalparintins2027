import "server-only";
import { cifrar, decifrar } from "./cripto";
import { assinarMidia } from "./link-midia";
import type { ContaInstagram, Peca } from "./types";

// Integração com a API oficial do Instagram (Instagram API com Instagram Login).
// Docs: developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login
// Nada aqui usa senha: a pessoa entra no próprio Instagram e autoriza o app do Bastidor.
// INSTAGRAM_API_BASE só serve para testes locais (servidor falso da API).
const GRAPH = process.env.INSTAGRAM_API_BASE || "https://graph.instagram.com";
const VERSAO = "v26.0";
export const ESCOPOS = [
  "instagram_business_basic",
  "instagram_business_content_publish",
  "instagram_business_manage_insights",
];

export const appId = () => process.env.INSTAGRAM_APP_ID ?? "";
const appSecret = () => process.env.INSTAGRAM_APP_SECRET ?? "";
export const integracaoConfigurada = () => !!appId() && !!appSecret();

// Endereço público do Bastidor (para o retorno do login e para a Meta baixar as imagens).
export function urlBase() {
  const u = process.env.BASTIDOR_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3100");
  return u.replace(/\/$/, "");
}
export const urlRetorno = () => `${urlBase()}/api/instagram/retorno`;

export class ErroInstagram extends Error {
  constructor(msg: string, public codigo?: number) { super(msg); }
}

async function chamar<T>(url: string, init?: RequestInit): Promise<T> {
  const r = await fetch(url, { ...init, cache: "no-store" });
  const j = (await r.json().catch(() => ({}))) as { error?: { message?: string; code?: number; error_user_msg?: string }; error_message?: string } & T;
  if (!r.ok || j.error) {
    const e = j.error;
    throw new ErroInstagram(e?.error_user_msg || e?.message || j.error_message || `HTTP ${r.status}`, e?.code);
  }
  return j;
}

const q = (o: Record<string, string>) => new URLSearchParams(o).toString();

// ---- Login ----
export function urlAutorizacao(state: string) {
  return `https://www.instagram.com/oauth/authorize?${q({
    client_id: appId(), redirect_uri: urlRetorno(), response_type: "code", scope: ESCOPOS.join(","), state,
  })}`;
}

export async function trocarCodigo(code: string) {
  const curto = await chamar<{ data?: { access_token: string; user_id: string }[]; access_token?: string; user_id?: string }>(
    `${process.env.INSTAGRAM_API_BASE || "https://api.instagram.com"}/oauth/access_token`,
    { method: "POST", body: new URLSearchParams({ client_id: appId(), client_secret: appSecret(), grant_type: "authorization_code", redirect_uri: urlRetorno(), code }) },
  );
  const tokenCurto = curto.data?.[0]?.access_token ?? curto.access_token;
  if (!tokenCurto) throw new ErroInstagram("O Instagram não devolveu o token.");
  const longo = await chamar<{ access_token: string; expires_in: number }>(
    `${GRAPH}/access_token?${q({ grant_type: "ig_exchange_token", client_secret: appSecret(), access_token: tokenCurto })}`,
  );
  const eu = await chamar<{ user_id?: string; id: string; username: string; account_type?: string }>(
    `${GRAPH}/${VERSAO}/me?${q({ fields: "user_id,username,account_type", access_token: longo.access_token })}`,
  );
  return {
    igUserId: String(eu.user_id ?? eu.id),
    username: eu.username,
    tipo: eu.account_type,
    tokenCifrado: cifrar(longo.access_token),
    expiraEm: new Date(Date.now() + longo.expires_in * 1000).toISOString(),
  };
}

// Token longo vale 60 dias; renova quando faltam menos de 15 (e já tem mais de 24 h).
export async function renovarSePreciso(c: ContaInstagram): Promise<Partial<ContaInstagram> | null> {
  const falta = Date.parse(c.expiraEm) - Date.now();
  if (falta > 15 * 86400000) return null;
  const r = await chamar<{ access_token: string; expires_in: number }>(
    `${GRAPH}/refresh_access_token?${q({ grant_type: "ig_refresh_token", access_token: decifrar(c.tokenCifrado) })}`,
  );
  return { tokenCifrado: cifrar(r.access_token), expiraEm: new Date(Date.now() + r.expires_in * 1000).toISOString() };
}

// ---- Imagens públicas temporárias ----
// O Bastidor é fechado por login; a Meta baixa a imagem por um link assinado que vale 2 horas.
export const linkPublico = async (src: string) => `${urlBase()}${await assinarMidia(src)}`;

// ---- Publicação ----
const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function aguardarContainer(id: string, token: string) {
  for (let i = 0; i < 20; i++) {
    const s = await chamar<{ status_code?: string }>(`${GRAPH}/${VERSAO}/${id}?${q({ fields: "status_code", access_token: token })}`);
    if (!s.status_code || s.status_code === "FINISHED") return;
    if (s.status_code === "ERROR" || s.status_code === "EXPIRED") throw new ErroInstagram(`O Instagram recusou a mídia (${s.status_code}).`);
    await espera(3000);
  }
  throw new ErroInstagram("O Instagram demorou demais para processar a mídia.");
}

export function podePublicarPelaApi(p: Peca) {
  const imgs = p.arquivos.filter((a) => a.tipo === "imagem");
  if (p.rede !== "instagram") return "Só peças do Instagram.";
  if (p.formato === "reel" || p.arquivos.some((a) => a.tipo === "video")) return "Reels ainda são publicados à mão.";
  if (!imgs.length) return "A peça não tem imagem.";
  if (imgs.length > 10) return "Carrossel com mais de 10 lâminas.";
  if (imgs.some((a) => !/\.jpe?g$/i.test(a.src))) return "O Instagram só aceita JPEG.";
  return null;
}

// Publica uma peça (foto única ou carrossel), com convite de collab. Devolve id e link.
export async function publicar(conta: ContaInstagram, p: Peca, collab: string[]) {
  const token = decifrar(conta.tokenCifrado);
  const imgs = p.arquivos.filter((a) => a.tipo === "imagem");
  const colaboradores = collab.map((h) => h.replace(/^@/, "")).filter((h) => h && h.toLowerCase() !== conta.username.toLowerCase()).slice(0, 3);
  const base = { access_token: token } as Record<string, string>;
  const extra: Record<string, string> = { caption: p.legenda };
  if (colaboradores.length) extra.collaborators = JSON.stringify(colaboradores);

  let criacao: string;
  if (imgs.length === 1) {
    const c = await chamar<{ id: string }>(`${GRAPH}/${VERSAO}/${conta.igUserId}/media`, {
      method: "POST", body: new URLSearchParams({ ...base, ...extra, image_url: await linkPublico(imgs[0].src) }),
    });
    criacao = c.id;
  } else {
    const filhos: string[] = [];
    for (const a of imgs) {
      const c = await chamar<{ id: string }>(`${GRAPH}/${VERSAO}/${conta.igUserId}/media`, {
        method: "POST", body: new URLSearchParams({ ...base, image_url: await linkPublico(a.src), is_carousel_item: "true" }),
      });
      filhos.push(c.id);
    }
    for (const f of filhos) await aguardarContainer(f, token);
    const c = await chamar<{ id: string }>(`${GRAPH}/${VERSAO}/${conta.igUserId}/media`, {
      method: "POST", body: new URLSearchParams({ ...base, ...extra, media_type: "CAROUSEL", children: filhos.join(",") }),
    });
    criacao = c.id;
  }
  await aguardarContainer(criacao, token);
  const pub = await chamar<{ id: string }>(`${GRAPH}/${VERSAO}/${conta.igUserId}/media_publish`, {
    method: "POST", body: new URLSearchParams({ ...base, creation_id: criacao }),
  });
  const info = await chamar<{ permalink?: string }>(`${GRAPH}/${VERSAO}/${pub.id}?${q({ fields: "permalink", access_token: token })}`).catch(() => ({ permalink: undefined }));
  return { mediaId: pub.id, link: info.permalink };
}

// ---- Métricas ----
// Lidas da API (nunca estimadas). Podem levar até 48 h para estabilizar.
export async function metricasDoPost(conta: ContaInstagram, mediaId: string) {
  const token = decifrar(conta.tokenCifrado);
  const r = await chamar<{ data: { name: string; values?: { value: number }[]; total_value?: { value: number } }[] }>(
    `${GRAPH}/${VERSAO}/${mediaId}/insights?${q({ metric: "reach,saved,shares,likes,comments,views", access_token: token })}`,
  );
  const v = (n: string) => {
    const m = r.data.find((x) => x.name === n);
    return m?.total_value?.value ?? m?.values?.[0]?.value;
  };
  return { alcance: v("reach"), salvamentos: v("saved"), envios: v("shares"), curtidas: v("likes"), comentarios: v("comments"), visualizacoes: v("views") };
}

export async function seguidores(conta: ContaInstagram) {
  const token = decifrar(conta.tokenCifrado);
  const r = await chamar<{ followers_count?: number; media_count?: number }>(`${GRAPH}/${VERSAO}/me?${q({ fields: "followers_count,media_count", access_token: token })}`);
  return { seguidores: r.followers_count, posts: r.media_count };
}
