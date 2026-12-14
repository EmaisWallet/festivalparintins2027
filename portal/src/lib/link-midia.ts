// Links públicos temporários para imagens de /midia (a Meta baixa a imagem para publicar,
// e o Bastidor é fechado por login). Usa Web Crypto para rodar também no middleware.
import { segredo } from "./sessao";

const enc = new TextEncoder();
const b64url = (buf: ArrayBuffer) =>
  btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

async function assinatura(caminho: string, exp: number) {
  const s = segredo();
  if (!s) return null;
  const k = await crypto.subtle.importKey("raw", enc.encode(`bastidor-midia::${s}`), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64url(await crypto.subtle.sign("HMAC", k, enc.encode(`${caminho}|${exp}`)));
}

const caminhoOk = (c: string) => c.startsWith("/midia/") && !c.includes("..") && !c.includes("//");

// Caminho + ?exp=&sig= (vale `horas` horas).
export async function assinarMidia(caminho: string, horas = 2) {
  if (!caminhoOk(caminho)) throw new Error("Arquivo fora de /midia");
  const exp = Math.floor(Date.now() / 1000) + horas * 3600;
  const sig = await assinatura(caminho, exp);
  if (!sig) throw new Error("Segredo do Bastidor não configurado");
  return `${caminho}?exp=${exp}&sig=${sig}`;
}

export async function midiaLiberada(caminho: string, exp: string | null, sig: string | null) {
  if (!exp || !sig || !caminhoOk(caminho) || !(Number(exp) > Date.now() / 1000)) return false;
  const certo = await assinatura(caminho, Number(exp));
  if (!certo || certo.length !== sig.length) return false;
  let dif = 0;
  for (let i = 0; i < sig.length; i++) dif |= certo.charCodeAt(i) ^ sig.charCodeAt(i);
  return dif === 0;
}
