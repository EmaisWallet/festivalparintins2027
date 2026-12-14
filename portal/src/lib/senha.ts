import "server-only";
import { randomBytes, scrypt as scryptCb, timingSafeEqual } from "crypto";
import { promisify } from "util";

const scrypt = promisify(scryptCb) as (s: string, salt: Buffer, len: number, o: { N: number; r: number; p: number }) => Promise<Buffer>;
const P = { N: 16384, r: 8, p: 1 };

// Guarda só "scrypt$N$sal$hash". A senha em si nunca é gravada.
export async function gerarHash(senha: string) {
  const sal = randomBytes(16);
  const h = await scrypt(senha, sal, 32, P);
  return `scrypt$${P.N}$${sal.toString("base64url")}$${h.toString("base64url")}`;
}

export async function conferirSenha(senha: string, guardado: string) {
  const [alg, n, sal, h] = guardado.split("$");
  if (alg !== "scrypt" || !sal || !h) return false;
  const esperado = Buffer.from(h, "base64url");
  const calc = await scrypt(senha, Buffer.from(sal, "base64url"), esperado.length, { ...P, N: Number(n) });
  return timingSafeEqual(calc, esperado);
}

// Senha provisória forte (16 caracteres, sem letras que se confundem), mostrada uma vez ao admin.
export function senhaProvisoria() {
  const A = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  const b = randomBytes(16);
  return Array.from(b, (x) => A[x % A.length]).join("").replace(/(.{4})(?!$)/g, "$1-");
}
