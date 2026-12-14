import Sidebar from "@/components/Sidebar";
import { APP_NAME, APP_TAGLINE } from "@/config/app";
import { getWorkspace, currentUser, workspacesVisiveis } from "@/lib/store";

export default async function WsLayout({ children, params }: { children: React.ReactNode; params: Promise<{ ws: string }> }) {
  const { ws: slug } = await params;
  const ws = await getWorkspace(slug);
  const u = await currentUser(ws);
  const clientes = await workspacesVisiveis();
  const pend = ws.pecas.filter((p) => p.status === "em-aprovacao").length;
  return (
    <div className="app">
      <Sidebar base={`/w/${slug}`} app={APP_NAME} tagline={APP_TAGLINE} wsNome={ws.nome} pendentes={pend} clientes={clientes}
        user={{ nome: u.nome, funcao: u.funcao, papel: u.papel }} />
      <main className="main">{children}</main>
    </div>
  );
}
