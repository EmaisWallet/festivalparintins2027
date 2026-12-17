import Head from "@/components/Head";
import { APP_NAME } from "@/config/app";
import { getWorkspace, currentUser, workspacesVisiveis, ehAdmin, armazenamento } from "@/lib/store";
import { trocarUsuario, adicionarPessoa, mudarPapel, removerAcesso, desconectarInstagram, definirPublicadora, sincronizarInstagram } from "@/app/actions";
import { integracaoConfigurada, urlRetorno } from "@/lib/instagram";
import { loginLigado } from "@/lib/sessao";
import { dataHora } from "@/lib/format";
import Acesso from "./Acesso";
import { REDE } from "@/lib/format";
import Enviar from "@/components/Enviar";

export const metadata = { title: "Configurações" };
const PAPEL = { admin: "Admin: tudo, inclusive usuários e verba", aprovador: "Aprovador: aprova ou pede ajuste nas peças", colaborador: "Colaborador: cria pautas e registra dados", leitor: "Leitor: só vê" } as const;
const INTEG = [
  { n: "Metricool", d: "Agendar, publicar, medir e comparar concorrentes", st: "Não conectado" },
  { n: "Meta Ads (turbinados e anúncios)", d: "Gerenciador de Anúncios", st: "Não conectado" },
  { n: "LinkedIn", d: "Página da empresa e Campaign Manager", st: "Não conectado" },
  { n: "Agente de conteúdo (Claude)", d: "Radar, pautas, legendas, peças e relatórios", st: "Roda no projeto, fora do portal" },
];

const AVISO_IG: Record<string, string> = {
  ok: "Conta do Instagram conectada.",
  cancelado: "Conexão cancelada no Instagram.",
  erro: "O Instagram não confirmou a conexão. Tente de novo.",
  "sem-app": "Falta configurar o app da Meta na Vercel (INSTAGRAM_APP_ID e INSTAGRAM_APP_SECRET).",
};

export default async function Config({ params, searchParams }: { params: Promise<{ ws: string }>; searchParams: Promise<{ ig?: string }> }) {
  const { ws: slug } = await params;
  const aviso = AVISO_IG[(await searchParams).ig ?? ""];
  const contas = ws_contas(await getWorkspace(slug));
  const ws = await getWorkspace(slug);
  const u = await currentUser(ws);
  const todos = await workspacesVisiveis();
  const admin = ehAdmin(u);
  const local = !loginLigado();
  const arm = armazenamento();

  return (
    <>
      <Head eyebrow="Conta" title="Configurações" lead="Cliente, pessoas com acesso, perfis e integrações." />

      <div className="grid g2">
        <div className="card">
          <h2>Pessoas e acessos</h2>
          <p className="sub">{local
            ? "Rodando local, sem login: escolha quem está usando para testar as permissões."
            : "Cada pessoa entra com o próprio usuário e senha, e só vê este cliente. O papel define o que ela pode fazer."}</p>
          <ul className="list">
            {ws.usuarios.map((x) => (
              <li key={x.id} style={{ alignItems: "flex-start", flexWrap: "wrap" }}>
                <div className="avatar">{x.nome.slice(0, 1)}</div>
                <div style={{ flex: "1 1 220px" }}>
                  <b style={{ fontWeight: 600 }}>{x.nome}</b>{x.id === u.id ? <span className="note"> · você</span> : null}
                  <div className="note">{x.funcao} · {PAPEL[x.papel]}</div>
                  <div className="note">{x.login && x.senhaHash ? <>Acesso: <code>{x.login}</code>{x.acessoCriadoEm ? `, senha criada em ${dataHora(x.acessoCriadoEm)}` : ""}</> : "Sem acesso próprio"}</div>
                </div>
                {local ? (x.id === u.id ? <span className="pill ok">Usando agora</span> : (
                  <form action={trocarUsuario}><input type="hidden" name="id" value={x.id} /><Enviar className="btn sm">Usar como</Enviar></form>
                )) : admin && x.id !== u.id ? (
                  <div style={{ display: "grid", gap: 8, flex: "1 1 100%", paddingLeft: 46 }}>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      <form action={mudarPapel} style={{ display: "flex", gap: 6 }}>
                        <input type="hidden" name="ws" value={slug} /><input type="hidden" name="id" value={x.id} />
                        <select name="papel" defaultValue={x.papel} style={{ width: "auto", padding: "4px 8px" }} aria-label={`Papel de ${x.nome}`}>
                          {Object.keys(PAPEL).map((k) => <option key={k} value={k}>{k}</option>)}
                        </select>
                        <Enviar className="btn sm">Salvar papel</Enviar>
                      </form>
                      {x.login && x.senhaHash ? (
                        <form action={removerAcesso}><input type="hidden" name="ws" value={slug} /><input type="hidden" name="id" value={x.id} /><Enviar className="btn sm">Remover acesso</Enviar></form>
                      ) : null}
                    </div>
                    <Acesso ws={slug} id={x.id} login={x.senhaHash ? x.login : undefined} />
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
          {admin && !local ? (
            <details style={{ marginTop: 12 }}>
              <summary className="btn sm">Adicionar pessoa</summary>
              <form action={adicionarPessoa} style={{ display: "grid", gap: 8, marginTop: 10 }}>
                <input type="hidden" name="ws" value={slug} />
                <input type="text" name="nome" required placeholder="Nome" />
                <input type="text" name="funcao" placeholder="Função (ex.: Marketing do cliente)" />
                <select name="papel" defaultValue="leitor">{Object.entries(PAPEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
                <Enviar className="btn pri sm" style={{ justifySelf: "start" }}>Adicionar</Enviar>
              </form>
            </details>
          ) : null}
          <p className="note" style={{ marginTop: 12 }}>Dados: {arm === "banco" ? "guardados no banco de dados." : arm === "temporario" ? "SEM banco ligado: aprovações e acessos se perdem quando o servidor reinicia." : "arquivo local (data/local/store.json)."}</p>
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
          <h2>Instagram (API oficial da Meta)</h2>
          <p className="sub">Conecte as contas pelo login do próprio Instagram. O Bastidor nunca recebe a senha: guarda só uma autorização (cifrada) que vale 60 dias e é renovada sozinha.</p>
          {aviso ? <p className="note" style={{ color: "var(--palha)" }}>{aviso}</p> : null}
          {contas.length ? (
            <ul className="list" style={{ marginTop: 8 }}>
              {contas.map((c) => (
                <li key={c.igUserId} style={{ alignItems: "center", flexWrap: "wrap" }}>
                  <div style={{ flex: "1 1 200px" }}>
                    <b style={{ fontWeight: 600 }}>@{c.username}</b>{c.publicadora ? <span className="pill ok" style={{ marginLeft: 8 }}>Publica as peças</span> : <span className="note"> · entra como collab</span>}
                    <div className="note">Conectada por {c.conectadaPor} em {dataHora(c.conectadaEm)} · autorização até {dataHora(c.expiraEm)}{c.tipo ? ` · ${c.tipo === "MEDIA_CREATOR" ? "criador" : "empresa"}` : ""}</div>
                  </div>
                  {admin ? (
                    <div style={{ display: "flex", gap: 6 }}>
                      {!c.publicadora ? <form action={definirPublicadora}><input type="hidden" name="ws" value={slug} /><input type="hidden" name="ig" value={c.igUserId} /><Enviar className="btn sm">Publicar por esta</Enviar></form> : null}
                      <form action={desconectarInstagram}><input type="hidden" name="ws" value={slug} /><input type="hidden" name="ig" value={c.igUserId} /><Enviar className="btn sm">Desconectar</Enviar></form>
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : <p className="note">Nenhuma conta conectada ainda.</p>}
          {admin && !local ? (
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
              {integracaoConfigurada()
                ? <a className="btn pri sm" href={`/api/instagram/conectar?ws=${slug}`}>Conectar conta do Instagram</a>
                : <span className="note">Para ligar: criar o app na Meta e pôr INSTAGRAM_APP_ID e INSTAGRAM_APP_SECRET na Vercel. Endereço de retorno: <code>{urlRetorno()}</code></span>}
              {contas.length ? <form action={sincronizarInstagram}><input type="hidden" name="ws" value={slug} /><Enviar className="btn sm">Atualizar métricas agora</Enviar></form> : null}
            </div>
          ) : null}
          <p className="note" style={{ marginTop: 10 }}>Conecte as duas contas: @experiencesdofrances publica as peças; @alexisdevaulx entra para os seguidores dele aparecerem aqui. O convite de collab chega no app do Alexis e ele aceita por lá. Reels ainda saem à mão.</p>
        </div>

        <div className="card">
          <h2>Outras integrações</h2>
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
          <button className="btn sm" disabled style={{ marginTop: 12 }} title="Entra quando houver um cliente novo">Adicionar cliente</button>
          <h3 style={{ marginTop: 22 }}>Nome do portal</h3>
          <p className="note">Hoje: <b>{APP_NAME}</b>. Muda num lugar só: <code>src/config/app.ts</code>.</p>
          <h3 style={{ marginTop: 18 }}>Documentos da vertical</h3>
          <ul className="list">{ws.links.map((l) => <li key={l.url}><a href={l.url} target="_blank" rel="noreferrer" style={{ color: "var(--palha)", fontWeight: 600 }}>{l.rotulo} →</a></li>)}</ul>
        </div>
      </div>
    </>
  );
}

// Só o que a tela precisa (o token cifrado não sai daqui).
function ws_contas(ws: Awaited<ReturnType<typeof getWorkspace>>) {
  return (ws.integracoes?.instagram ?? []).map(({ tokenCifrado: _t, ...c }) => c);
}
