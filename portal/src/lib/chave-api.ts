import type { NextRequest } from "next/server";

// Chave das leituras sem login para os agentes do projeto (AJUSTES_API_KEY na Vercel, 12+ caracteres).
// Vale para /api/ajustes e /api/pecas. Só leitura: nada muda no Bastidor por estas rotas.
const enc = new TextEncoder();
async function igual(a: string, b: string) {
  // Compara os resumos SHA-256 em tempo constante (não vaza o tamanho nem o prefixo da chave).
  const [x, y] = await Promise.all([crypto.subtle.digest("SHA-256", enc.encode(a)), crypto.subtle.digest("SHA-256", enc.encode(b))]);
  const ua = new Uint8Array(x), ub = new Uint8Array(y);
  let d = 0;
  for (let i = 0; i < ua.length; i++) d |= ua[i] ^ ub[i];
  return d === 0;
}

export type Checagem = { ok: true } | { ok: false; status: 401 | 503; erro: string };
export async function checarChave(req: NextRequest): Promise<Checagem> {
  const chave = process.env.AJUSTES_API_KEY ?? "";
  if (chave.length < 12) return { ok: false, status: 503, erro: "Leitura desligada (AJUSTES_API_KEY ausente ou com menos de 12 caracteres)." };
  const auth = req.headers.get("authorization") ?? "";
  const enviada = auth.startsWith("Bearer ") ? auth.slice(7).trim() : (req.headers.get("x-bastidor-chave") ?? "").trim();
  if (!enviada || !(await igual(enviada, chave))) return { ok: false, status: 401, erro: "Não autorizado" };
  return { ok: true };
}
