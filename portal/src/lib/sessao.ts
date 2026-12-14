// Sessão do Bastidor: um token assinado com HMAC-SHA256 (Web Crypto), guardado num cookie
// httpOnly. Funciona no middleware (edge) e no servidor. Sem segredo configurado, nada abre.
export const COOKIE = "bastidor_sessao";
export const DURACAO_S = 12 * 60 * 60; // 12 horas

const enc = new TextEncoder();
const b64url = (buf: ArrayBuffer | Uint8Array) =>
  btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const deB64url = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

// Chave que assina a sessão: AUTH_SECRET, se existir; senão, derivada da própria senha do
// administrador (trocar a senha derruba todas as sessões abertas).
export const segredo = () => {
  const s = process.env.AUTH_SECRET ?? "";
  if (s.length >= 32) return s;
  const p = process.env.ADMIN_PASSWORD ?? "";
  return p.length >= 10 ? `bastidor-sessao::${p}::${process.env.ADMIN_USER ?? ""}` : null;
};

async function chave(s: string) {
  return crypto.subtle.importKey("raw", enc.encode(s), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

export async function criarToken(usuario: string) {
  const s = segredo();
  if (!s) throw new Error("Senha do administrador não configurada");
  const corpo = b64url(enc.encode(JSON.stringify({ u: usuario, iat: Math.floor(Date.now() / 1000), exp: Math.floor(Date.now() / 1000) + DURACAO_S })));
  const sig = await crypto.subtle.sign("HMAC", await chave(s), enc.encode(corpo));
  return `${corpo}.${b64url(sig)}`;
}

export async function lerToken(token: string | undefined): Promise<{ u: string; iat: number } | null> {
  const s = segredo();
  if (!s || !token) return null;
  const [corpo, sig] = token.split(".");
  if (!corpo || !sig) return null;
  try {
    const ok = await crypto.subtle.verify("HMAC", await chave(s), deB64url(sig), enc.encode(corpo));
    if (!ok) return null;
    const dados = JSON.parse(new TextDecoder().decode(deB64url(corpo)));
    if (typeof dados.exp !== "number" || dados.exp < Date.now() / 1000) return null;
    return { u: String(dados.u), iat: Number(dados.iat) || 0 };
  } catch {
    return null;
  }
}

// Em desenvolvimento local, sem nada configurado, o portal abre direto (como antes).
// Em produção, sem configuração, tudo fica fechado.
export const loginLigado = () =>
  process.env.NODE_ENV === "production" || !!process.env.ADMIN_PASSWORD || !!process.env.AUTH_SECRET;
