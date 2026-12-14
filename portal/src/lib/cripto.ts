import "server-only";
import { createCipheriv, createDecipheriv, createHash, randomBytes } from "crypto";
import { segredo } from "./sessao";

// Chave derivada do segredo do Bastidor (AUTH_SECRET ou senha do admin). Trocar o segredo
// invalida os tokens guardados: aí é só conectar o Instagram de novo.
function chave(uso: string) {
  const s = segredo();
  if (!s) throw new Error("Segredo do Bastidor não configurado");
  return createHash("sha256").update(`bastidor::${uso}::${s}`).digest();
}

// AES-256-GCM: "v1.<iv>.<tag>.<dados>" em base64url.
export function cifrar(texto: string) {
  const iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", chave("cifra"), iv);
  const dados = Buffer.concat([c.update(texto, "utf8"), c.final()]);
  return ["v1", iv.toString("base64url"), c.getAuthTag().toString("base64url"), dados.toString("base64url")].join(".");
}

export function decifrar(guardado: string) {
  const [v, iv, tag, dados] = guardado.split(".");
  if (v !== "v1") throw new Error("Formato de cifra desconhecido");
  const d = createDecipheriv("aes-256-gcm", chave("cifra"), Buffer.from(iv, "base64url"));
  d.setAuthTag(Buffer.from(tag, "base64url"));
  return Buffer.concat([d.update(Buffer.from(dados, "base64url")), d.final()]).toString("utf8");
}
