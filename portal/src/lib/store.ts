import "server-only";
import { promises as fs } from "fs";
import path from "path";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { SEED } from "@/data/seed";
import { PAUTAS_SUBSTITUIDAS, PECAS_REMOVIDAS } from "@/data/pecas-v3";
import type { Store, Workspace, Usuario } from "./types";

// Camada de dados. Hoje: um arquivo JSON local (data/local/store.json), criado a partir
// do seed na primeira execução. Para ir ao ar, só esta camada muda (banco + login);
// as telas continuam iguais.
// Na Vercel o disco do projeto é só leitura: os dados vão para /tmp, que é temporário
// (some quando o servidor reinicia). Para guardar de vez, o próximo passo é um banco.
const FILE = process.env.VERCEL
  ? path.join("/tmp", "bastidor", "store.json")
  : path.join(process.cwd(), "data", "local", "store.json");

async function read(): Promise<Store> {
  try {
    const store = JSON.parse(await fs.readFile(FILE, "utf8")) as Store;
    // Traz para os dados locais o que entrou no seed depois (novas levas e peças), sem apagar nada.
    for (const s of SEED.workspaces) {
      const w = store.workspaces.find((x) => x.slug === s.slug);
      if (!w) { store.workspaces.push(structuredClone(s)); continue; }
      w.levas ??= [];
      for (const l of s.levas) if (!w.levas.some((x) => x.id === l.id)) w.levas.push(l);
      for (const p of s.pecas) {
        const atual = w.pecas.find((x) => x.id === p.id);
        if (!atual) w.pecas.push(structuredClone(p));
        else { atual.leva ??= p.leva; atual.collab ??= p.collab; }
      }
      w.pecas = w.pecas.filter((x) => !PECAS_REMOVIDAS.includes(x.id));
      // Pautas novas do seed entram; as que o seed substituiu saem.
      w.pautas = w.pautas.filter((x) => !PAUTAS_SUBSTITUIDAS.includes(x.id));
      for (const pa of s.pautas) if (!w.pautas.some((x) => x.id === pa.id)) w.pautas.push(structuredClone(pa));
    }
    return store;
  } catch {
    return structuredClone(SEED);
  }
}

async function write(store: Store) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(store, null, 2));
}

export async function listWorkspaces() {
  return (await read()).workspaces.map((w) => ({ slug: w.slug, nome: w.nome, cliente: w.cliente }));
}

export async function getWorkspace(slug: string): Promise<Workspace> {
  const ws = (await read()).workspaces.find((w) => w.slug === slug);
  if (!ws) notFound();
  return ws;
}

export async function updateWorkspace(slug: string, fn: (ws: Workspace) => void) {
  const store = await read();
  const ws = store.workspaces.find((w) => w.slug === slug);
  if (!ws) throw new Error("workspace não encontrado");
  fn(ws);
  await write(store);
}

// Sessão local: escolhe "quem está usando" por cookie. Sem senha, só para rodar local.
// Ao ir ao ar, troca por login de verdade (e-mail + link mágico ou Google).
export async function currentUser(ws: Workspace): Promise<Usuario> {
  const id = (await cookies()).get("portal_user")?.value;
  return ws.usuarios.find((u) => u.id === id) ?? ws.usuarios[0];
}

export const podeAprovar = (u: Usuario) => u.papel === "admin" || u.papel === "aprovador";
export const podeEditar = (u: Usuario) => u.papel !== "leitor";
