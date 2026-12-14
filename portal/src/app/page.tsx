import { redirect } from "next/navigation";
import { listWorkspaces } from "@/lib/store";

// Sempre no pedido, nunca na publicação: o build não depende do banco estar acessível.
export const dynamic = "force-dynamic";

export default async function Home() {
  const [primeiro] = await listWorkspaces();
  redirect(`/w/${primeiro.slug}`);
}
