import "server-only";
import { cookies } from "next/headers";
import { COOKIE, lerToken, loginLigado } from "./sessao";

// Segunda checagem, dentro de cada ação do servidor (além do middleware).
export async function exigirSessao() {
  if (!loginLigado()) return;
  const ok = await lerToken((await cookies()).get(COOKIE)?.value);
  if (!ok) throw new Error("Sessão expirada. Entre de novo.");
}
