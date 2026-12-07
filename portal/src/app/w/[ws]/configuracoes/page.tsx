import Head from "@/components/Head";
import { APP_NAME } from "@/config/app";
import { getWorkspace, currentUser, listWorkspaces } from "@/lib/store";
import { trocarUsuario } from "@/app/actions";
import { REDE } from "@/lib/format";

export const metadata = { title: "Configurações" };
const PAPEL = { admin: "Admin: tudo, inclusive usuários e verba", aprovador: "Aprovador: aprova ou pede ajuste nas peças", colaborador: "Colaborador: cria pautas e registra dados", leitor: "Leitor: só vê" } as const;
const INTEG = [
  { n: "Metricool", d: "Agendar, publicar, medir e comparar concorrentes", st: "Não conectado" },
  { n: "Meta (Instagram + Facebook)", d: "Conta profissional e Gerenciador de Anúncios", st: "Não conectado" },
  { n: "LinkedIn", d: "Página da empresa e Campaign Manager", st: "Não conectado" },
  { n: "Agente de conteúdo (Claude)", d: "Radar, pautas, legendas, peças e relatórios", st: "Roda no projeto, fora do portal" },
];

export default async function Config({ params }: { params: Promise<{ ws: string }> }) {
  const { ws: slug } = await params;
  const ws = await getWorkspace(slug);
  const u = await currentUser(ws);
  const todos = await listWorkspaces();

  return (
    <>
      <Head eyebrow="Conta" title="Configurações" lead="Cliente, pessoas com acesso, perfis e integrações." />

      <div className="grid g2">
        <div className="card">
          <h2>Pessoas e papéis</h2>
          <p className="sub">Rodando local, não há senha: escolha quem está usando para testar as permissões. Ao ir ao ar, cada pessoa entra com o próprio e-mail.</p>
          <ul className="list">
            {ws.usuarios.map((x) => (
              <li key={x.id} style={{ alignItems: "center" }}>
                <div className="avatar">{x.nome.slice(0, 1)}</div>
                <div style={{ flex: 1 }}><b style={{ fontWeight: 600 }}>{x.nome}</b><div className="note">{x.funcao} · {PAPEL[x.papel]}</div></div>
                {x.id === u.id ? <span className="pill ok">Usando agora</span> : (
                  <form action={trocarUsuario}><input type="hidden" name="id" value={x.id} /><button className="btn sm">Usar como</button></form>
                )}
              </li>
            ))}
          </ul>
          <button className="btn sm" disabled style={{ marginTop: 12 }} title="Disponível na versão online">Convidar pessoa</button>
        </div>

        <div className="card">
          <h2>Perfis do cliente</h2>
          <ul className="list" style={{ marginTop: 8 }}>
            {ws.perfis.map((p) => (
              <li key={p.id}>
                <span className={`tag ${p.rede}`} style={{ flex: "none" }}>{REDE[p.rede]}</span>
                <div style={{ flex: 1 }}><b style={{ fontWeight: 600 }}>{p.handle}</b><div className="note">{p.observacao}</div></div>
                <span className={`pill ${p.status}`}>{p.status === "ativo" ? "Ativo" : p.status === "proposto" ? "Proposto" : "A criar"}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h2>Integrações</h2>
          <ul className="list" style={{ marginTop: 8 }}>
            {INTEG.map((i) => (
              <li key={i.n} style={{ alignItems: "center" }}>
                <div style={{ flex: 1 }}><b style={{ fontWeight: 600 }}>{i.n}</b><div className="note">{i.d}</div></div>
                <span className="pill pend">{i.st}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h2>Clientes</h2>
          <p className="sub">O portal já separa tudo por cliente: cada um tem as próprias peças, perfis, pesquisas e pessoas.</p>
          <ul className="list">
            {todos.map((w) => <li key={w.slug}><b style={{ fontWeight: 600, flex: 1 }}>{w.nome}</b><span className="note">{w.cliente}</span></li>)}
          </ul>
          <button className="btn sm" disabled style={{ marginTop: 12 }} title="Disponível na versão online">Adicionar cliente</button>
          <h3 style={{ marginTop: 22 }}>Nome do portal</h3>
          <p className="note">Hoje: <b>{APP_NAME}</b> (provisório). Muda num lugar só: <code>src/config/app.ts</code>.</p>
          <h3 style={{ marginTop: 18 }}>Documentos da vertical</h3>
          <ul className="list">{ws.links.map((l) => <li key={l.url}><a href={l.url} target="_blank" rel="noreferrer" style={{ color: "var(--palha)", fontWeight: 600 }}>{l.rotulo} →</a></li>)}</ul>
        </div>
      </div>
    </>
  );
}
