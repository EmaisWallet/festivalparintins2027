import type { Peca } from "./types";
import { guardada } from "./agenda";

// "sap-apoteose" e "sap-apoteose.jpg" são a mesma foto.
const chave = (f: string) => f.replace(/\.(jpe?g|png|webp)$/i, "");

// Fotos de origem usadas em mais de uma peça ativa (fora arquivadas e congeladas).
// Regra do Leonardo (17/12/2026): nenhum post aprovado pode repetir foto de outro.
export function fotosRepetidas(pecas: Peca[]) {
  const grupoDe = new Map(pecas.map((p) => [p.id, p.grupo ?? p.id]));
  const uso = new Map<string, string[]>();
  for (const p of pecas.filter((x) => !guardada(x)))
    for (const f of new Set((p.fotosBase ?? []).map(chave))) uso.set(f, [...(uso.get(f) ?? []), p.id]);
  return [...uso].filter(([, ids]) => new Set(ids.map((id) => grupoDe.get(id))).size > 1).map(([foto, pecas]) => ({ foto, pecas }));
}

// Para uma peça: com quais outras ela divide foto.
export function repeteCom(p: Peca, pecas: Peca[]) {
  return fotosRepetidas(pecas).filter((r) => r.pecas.includes(p.id)).flatMap((r) => r.pecas).filter((id, i, a) => id !== p.id && a.indexOf(id) === i);
}
