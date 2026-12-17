import Link from "next/link";
import { itensDoCalendario } from "@/lib/agenda";
import Head from "@/components/Head";
import Tile from "@/components/Tile";
import { getWorkspace } from "@/lib/store";
import { alternarPendencia } from "@/app/actions";
import { compacto, data, dataHora, diaSemana, REDE } from "@/lib/format";
import Enviar from "@/components/Enviar";

export const metadata = { title: "Visão geral" };

export default async function Overview({ params }: { params: Promise<{ ws: string }> }) {
  const { ws: slug } = await params;
  const ws = await getWorkspace(slug);
  const base = `/w/${slug}`;
  const pend = ws.pecas.filter((p) => p.status === "em-aprovacao");
  const arquivos = ws.pecas.reduce((n, p) => n + p.arquivos.length, 0);
  const perfilPrincipal = ws.perfis.find((p) => p.medicoes.length) ?? ws.perfis[0];
  const ultima = perfilPrincipal.medicoes.at(-1);
  const hoje = new Date().toISOString().slice(0, 10);
  const proximas = itensDoCalendario(ws).filter((p) => (p.data ?? "") >= hoje).sort((a, b) => (a.data ?? "").localeCompare(b.data ?? "")).slice(0, 6);
  const atividade = ws.pecas
    .flatMap((p) => p.historico.map((h) => ({ ...h, peca: p })))
    .sort((a, b) => b.em.localeCompare(a.em))
    .slice(0, 6);

  return (
    <>
      <Head eyebrow={ws.nome} title="Visão geral" lead={`Tudo o que a vertical de social media produziu, mede e planeja para ${ws.porta_voz}, num lugar só.`}>
        <Link className="btn" href={`${base}/calendario`}>Ver calendário</Link>
        <Link className="btn pri" href={`${base}/biblioteca?status=em-aprovacao`}>Revisar pendentes</Link>
      </Head>

      <div className="grid g4">
        <div className="card kpi">
          <div className="lbl">Peças na biblioteca</div>
          <div className="val">{ws.pecas.length}</div>
          <div className="det">{arquivos} arquivos entre lâminas, Reels e PDFs</div>
        </div>
        <div className="card kpi">
          <div className="lbl">Aguardando aprovação</div>
          <div className="val">{pend.length}</div>
          <div className="det">{pend.length ? "Revise na Biblioteca" : "Nada pendente"}</div>
        </div>
        <div className="card kpi">
          <div className="lbl">Seguidores · {perfilPrincipal.handle}</div>
          <div className={`val ${ultima ? "" : "vazio"}`}>{ultima ? compacto(ultima.seguidores) : "—"}</div>
          <div className="det">{ultima ? `Medido em ${data(ultima.data, true)} · ${ultima.fonte.toLowerCase()}` : "Sem medição"}</div>
        </div>
        <div className="card kpi">
          <div className="lbl">Campanhas</div>
          <div className="val">{ws.campanhas.length}</div>
          <div className="det">Todas em rascunho · verba a definir</div>
        </div>
      </div>

      <div className="grid g3 section">
        <div className="card span2">
          <div className="card-head"><h2>Aguardando aprovação</h2><Link href={`${base}/biblioteca`}>Biblioteca completa →</Link></div>
          {pend.length ? (
            <div className="lib" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))" }}>
              {pend.slice(0, 3).map((p) => <Tile key={p.id} p={p} base={base} />)}
            </div>
          ) : <div className="empty"><b>Tudo revisado</b>Nenhuma peça esperando decisão.</div>}
        </div>
        <div className="card">
          <div className="card-head"><h2>Próximos posts</h2><Link href={`${base}/calendario`}>Calendário →</Link></div>
          <ul className="list">
            {proximas.map((p) => (
              <li key={p.id}>
                <div style={{ width: 52, flex: "none" }}>
                  <div style={{ font: "400 22px/1 var(--serif)" }}>{data(p.data!).split(" ")[0]}</div>
                  <div className="note">{diaSemana(p.data!)} · {data(p.data!).split(" ")[1]}</div>
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{p.pecaId ? <Link href={`${base}/biblioteca/${p.pecaId}`}>{p.titulo}</Link> : p.titulo}</div>
                  <div className="note"><span className={`tag ${p.rede}`}>{REDE[p.rede]}</span> {p.pecaId ? "Peça pronta" : "Pauta"}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid g2 section">
        <div className="card">
          <div className="card-head"><h2>Pendências para destravar</h2></div>
          <p className="sub">Sem isso, o agente só rascunha: não publica, não mede e não impulsiona.</p>
          <ul className="list">
            {ws.pendencias.map((p, i) => (
              <li key={i}>
                <form action={alternarPendencia}>
                  <input type="hidden" name="ws" value={slug} /><input type="hidden" name="i" value={i} />
                  <Enviar className="btn sm" style={{ width: 28, minWidth: 28, height: 28, minHeight: 28, padding: 0, flex: "none" }} aria-label={p.feito ? "Marcar como pendente" : "Marcar como feito"}>{p.feito ? "✓" : ""}</Enviar>
                </form>
                <div style={{ textDecoration: p.feito ? "line-through" : undefined, color: p.feito ? "var(--mudo)" : undefined }}>
                  {p.texto}<div className="note">{p.dono}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="card">
          <div className="card-head"><h2>Atividade recente</h2></div>
          <ul className="timeline">
            {atividade.map((a, i) => (
              <li key={i}>
                <b>{a.acao}</b> · <Link href={`${base}/biblioteca/${a.peca.id}`}>{a.peca.titulo}</Link>
                <div><time>{dataHora(a.em)} · {a.por}</time></div>
                {a.nota ? <div className="note">{a.nota}</div> : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
