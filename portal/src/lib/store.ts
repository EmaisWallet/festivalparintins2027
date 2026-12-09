import "server-only";
import { promises as fs } from "fs";
import path from "path";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { SEED } from "@/data/seed";
import type { Store, Workspace, Usuario } from "./types";

// Camada de dados. Hoje: um arquivo JSON local (data/local/store.json), criado a partir
// do seed na primeira execução. Para ir ao ar, só esta camada muda (banco + login);
// as telas continuam iguais.
const FILE = path.join(process.cwd(), "data", "local", "store.json");

async function read(): Promise<Store> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8")) as Store;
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
