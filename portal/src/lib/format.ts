import type { StatusPeca, Rede } from "./types";

export const num = (n: number) => n.toLocaleString("pt-BR");
export const compacto = (n: number) =>
  n >= 1000 ? `${(n / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mil` : String(n);

const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const DIAS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
export function data(iso: string, comAno = false) {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return `${d} ${MESES[m - 1]}${comAno ? ` ${y}` : ""}`;
}
export function diaSemana(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return DIAS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
}
export function dataHora(iso: string) {
  return new Date(iso).toLocaleString("pt-BR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" });
}

export const STATUS_PECA: Record<StatusPeca, string> = {
  rascunho: "Rascunho",
  "em-aprovacao": "Em aprovação",
  aprovada: "Aprovada",
  ajustes: "Ajuste pedido",
  agendada: "Agendada",
  publicada: "Publicada",
  arquivada: "Arquivada",
  congelada: "Congelada",
};
export const REDE: Record<Rede, string> = { instagram: "Instagram", linkedin: "LinkedIn" };
export const FORMATO: Record<string, string> = { carrossel: "Carrossel", reel: "Reel", documento: "Documento", imagem: "Post", story: "Story" };

// Regra do Leonardo (10/12/2026): todo post do Instagram da marca sai em collab com o perfil pessoal do Alexis.
export const COLLAB_PADRAO = ["@alexisdevaulx"];
export const collabDe = (p: { rede: Rede; collab?: string[] }) => p.collab ?? (p.rede === "instagram" ? COLLAB_PADRAO : []);
