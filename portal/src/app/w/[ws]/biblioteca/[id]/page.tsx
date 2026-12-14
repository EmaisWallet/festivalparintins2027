import Link from "next/link";
import { notFound } from "next/navigation";
import Carousel from "@/components/Carousel";
import { getWorkspace, currentUser, podeAprovar, ehAdmin } from "@/lib/store";
import { decidirPeca, registrarProducao } from "@/app/actions";
import { loginLigado } from "@/lib/sessao";
import { STATUS_PECA, REDE, data, dataHora, diaSemana, collabDe, num } from "@/lib/format";

export default async function PecaPage({ params }: { params: Promise<{ ws: string; id: string }> }) {
  const { ws: slug, id } = await params;
  const ws = await getWorkspace(slug);
  const p = ws.pecas.find((x) => x.id === id);
  if (!p) notFound();
  const u = await currentUser(ws);
  const base = `/w/${slug}`;
  const imgs = p.arquivos.filter((a) => a.tipo === "imagem");
  const video = p.arquivos.find((a) => a.tipo === "video");
  const pdf = p.arquivos.find((a) => a.tipo === "pdf");
  const idx = ws.pecas.findIndex((x) => x.id === id);
  const prox = ws.pecas[(idx + 1) % ws.pecas.length];

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, fontSize: 14 }}>
        <Link href={`${base}/biblioteca`} style={{ color: "var(--mudo)" }}>← Biblioteca</Link>
        <Link href={`${base}/biblioteca/${prox.id}`} style={{ color: "var(--mudo)" }}>Próxima peça →</Link>
      </div>
      <div className="peca">
        <div className="viewer">
          {video ? <video controls playsInline preload="metadata" poster={video.poster} src={video.src} /> : <Carousel imgs={imgs} />}
        </div>
        <div style={{ display: "grid", gap: 18 }}>
          <div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginBottom: 10 }}>
              <span className={`tag ${p.rede}`}>{REDE[p.rede]}</span>
              <span className="tag">{p.evento}</span>
              {p.leva ? <span className="tag">{ws.levas.find((l) => l.id === p.leva)?.nome}</span> : null}
              {p.pilar ? <span className="tag">{p.pilar}</span> : null}
              <span className={`pill ${p.status}`}>{STATUS_PECA[p.status]}</span>
            </div>
            <h1 style={{ fontSize: 36 }}>{p.titulo}</h1>
            <p className="lead">{p.formatoDetalhe}{p.dataSugerida ? ` · data sugerida ${diaSemana(p.dataSugerida)} ${data(p.dataSugerida, true)}${p.horario ? `, ${p.horario}` : ""}` : ""}</p>
          </div>

          <div className="card">
            <h3>Legenda</h3>
            <p className="caption">{p.legenda}</p>
            {collabDe(p).length ? <p className="collab">Collab com {collabDe(p).join(", ")}</p> : null}
            {p.nota ? <p className="note" style={{ marginTop: 14 }}><b>Nota de publicação:</b> {p.nota}</p> : null}
          </div>

          <div className="card">
            <h3>Decisão</h3>
            {podeAprovar(u) ? (
              <div className="decide">
                <form action={decidirPeca}>
                  <input type="hidden" name="ws" value={slug} /><input type="hidden" name="id" value={p.id} /><input type="hidden" name="acao" value="aprovada" />
                  <button className="btn ok">Aprovar</button>
                </form>
                <details className="adj" style={{ flex: "1 1 260px" }}>
                  <summary className="btn">Pedir ajuste</summary>
                  <form action={decidirPeca} style={{ marginTop: 10, display: "grid", gap: 8 }}>
                    <input type="hidden" name="ws" value={slug} /><input type="hidden" name="id" value={p.id} /><input type="hidden" name="acao" value="ajustes" />
                    <textarea name="nota" required placeholder="Ex.: trocar a foto da lâmina 3, encurtar a legenda" />
                    <button className="btn pri" style={{ justifySelf: "start" }}>Enviar ajuste</button>
                  </form>
                </details>
              </div>
            ) : <p className="note">Seu papel ({u.papel}) pode ver e comentar, mas não aprovar.</p>}
            <p className="note" style={{ marginTop: 10 }}>Decidindo como <b>{u.nome}</b>.{loginLigado() ? "" : " Troque o usuário em Configurações."}</p>
          </div>

          <div className="card">
            <h3>Arquivos</h3>
            <div className="files">
              {p.arquivos.map((a, k) => (
                <a key={k} className="file" href={a.src} target="_blank" rel="noreferrer">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <div className="fth">{a.tipo === "pdf" ? "PDF" : <img src={a.poster ?? a.src} alt="" loading="lazy" />}</div>
                  <div>{a.rotulo}</div>
                </a>
              ))}
            </div>
            {pdf ? <p className="note" style={{ marginTop: 10 }}>No LinkedIn, o PDF sobe como documento e vira carrossel.</p> : null}
          </div>

          <div className="card">
            <h3>Produção</h3>
            <dl className="custo" style={{ borderTop: 0, paddingTop: 0 }}>
              <div><dt>Tokens</dt><dd>{p.producao?.tokens !== undefined ? num(p.producao.tokens) : "—"}</dd></div>
              <div><dt>Tempo</dt><dd>{p.producao?.minutos !== undefined ? `${num(p.producao.minutos)} min` : "—"}</dd></div>
              <div><dt>Ferramenta</dt><dd>{p.producao?.ferramenta ?? "—"}</dd></div>
            </dl>
            {p.producao?.fonte ? <p className="note" style={{ marginTop: 8 }}>Medido por: {p.producao.fonte}</p> : null}
            {!p.producao ? <p className="note" style={{ marginTop: 8 }}>Sem medição: esta arte foi feita antes de o Bastidor registrar tempo e tokens.</p> : null}
            {ehAdmin(u) ? (
              <details style={{ marginTop: 10 }}>
                <summary className="btn sm">Registrar medição</summary>
                <form action={registrarProducao} style={{ display: "grid", gap: 8, marginTop: 10, gridTemplateColumns: "1fr 1fr" }}>
                  <input type="hidden" name="ws" value={slug} /><input type="hidden" name="id" value={p.id} />
                  <label className="note">Tokens<input type="number" name="tokens" min="0" step="1" /></label>
                  <label className="note">Tempo (min)<input type="number" name="minutos" min="0" step="0.5" /></label>
                  <label className="note">Ferramenta<input type="text" name="ferramenta" placeholder="ex.: gerador próprio" /></label>
                  <label className="note">Como foi medido<input type="text" name="fonte" placeholder="ex.: relógio do gerador" /></label>
                  <button className="btn pri sm" style={{ justifySelf: "start" }}>Salvar</button>
                </form>
                <p className="note" style={{ marginTop: 8 }}>Só números medidos. Campo em branco continua “—”.</p>
              </details>
            ) : null}
          </div>

          <div className="card">
            <h3>Desempenho</h3>
            {p.metricas ? <p>{JSON.stringify(p.metricas)}</p> : (
              <div className="empty" style={{ padding: 18 }}><b>Ainda não publicada</b>Alcance, salvamentos e envios aparecem aqui quando a conta estiver conectada à ferramenta de métricas.</div>
            )}
          </div>

          <div className="card">
            <h3>Histórico</h3>
            <ul className="timeline" style={{ marginTop: 10 }}>
              {[...p.historico].reverse().map((h, k) => (
                <li key={k}><b>{h.acao}</b> · {h.por}<div><time>{dataHora(h.em)}</time></div>{h.nota ? <div className="note">{h.nota}</div> : null}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
