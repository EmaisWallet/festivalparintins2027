import Link from "next/link";
import Head from "@/components/Head";
import { getWorkspace, currentUser, podeAprovar } from "@/lib/store";
import { decidirPeca } from "@/app/actions";
import { STATUS_PECA, data, dataHora, diaSemana, collabDe } from "@/lib/format";

export const metadata = { title: "Aprovação" };

// Caixa de aprovação: só o que espera decisão, com aprovar e pedir ajuste ali mesmo.
export default async function Aprovacao({ params }: { params: Promise<{ ws: string }> }) {
  const { ws: slug } = await params;
  const ws = await getWorkspace(slug);
  const u = await currentUser(ws);
  const base = `/w/${slug}`;
  const porData = (a: { dataSugerida?: string }, b: { dataSugerida?: string }) => (a.dataSugerida ?? "9").localeCompare(b.dataSugerida ?? "9");
  const esperando = ws.pecas.filter((p) => p.status === "em-aprovacao").sort(porData);
  const ajustes = ws.pecas.filter((p) => p.status === "ajustes").sort(porData);
  const decisoes = ws.pecas
    .flatMap((p) => p.historico.filter((h) => h.acao === "Aprovada" || h.acao === "Ajuste pedido").map((h) => ({ ...h, peca: p })))
    .sort((a, b) => b.em.localeCompare(a.em)).slice(0, 10);
  const pode = podeAprovar(u);

  return (
    <>
      <Head eyebrow="Conteúdo" title="Aprovação"
        lead={esperando.length ? `${esperando.length} ${esperando.length === 1 ? "peça espera" : "peças esperam"} decisão, da mais próxima de publicar para a mais distante.` : "Nada esperando aprovação agora."} />
      {!pode ? <p className="note" style={{ marginBottom: 14 }}>Seu papel ({u.papel}) pode ver a fila, mas não aprovar.</p> : null}

      <div style={{ display: "grid", gap: 14 }}>
        {esperando.map((p) => {
          const capa = p.arquivos.find((a) => a.tipo === "imagem")?.src ?? p.arquivos.find((a) => a.poster)?.poster;
          return (
            <div key={p.id} className="card caixa-item">
              <Link href={`${base}/biblioteca/${p.id}`} aria-label={`Abrir ${p.titulo}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {capa ? <img src={capa} alt="" loading="lazy" /> : <div className="empty" style={{ padding: 12 }}>PDF</div>}
              </Link>
              <div style={{ display: "grid", gap: 10, minWidth: 0 }}>
                <div>
                  <h3 style={{ margin: 0 }}><Link href={`${base}/biblioteca/${p.id}`}>{p.titulo}</Link></h3>
                  <p className="note" style={{ margin: "4px 0 0" }}>
                    {p.formatoDetalhe}{p.dataSugerida ? ` · ${diaSemana(p.dataSugerida)} ${data(p.dataSugerida, true)}` : ""}
                    {collabDe(p).length ? ` · collab ${collabDe(p).join(", ")}` : ""}
                  </p>
                </div>
                <p className="caption" style={{ margin: 0, maxHeight: 88, overflow: "hidden" }}>{p.legenda}</p>
                {pode ? (
                  <div className="decide">
                    <form action={decidirPeca}>
                      <input type="hidden" name="ws" value={slug} /><input type="hidden" name="id" value={p.id} /><input type="hidden" name="acao" value="aprovada" />
                      <button className="btn ok sm">Aprovar</button>
                    </form>
                    <details className="adj" style={{ flex: "1 1 260px" }}>
                      <summary className="btn sm">Pedir ajuste</summary>
                      <form action={decidirPeca} style={{ marginTop: 10, display: "grid", gap: 8 }}>
                        <input type="hidden" name="ws" value={slug} /><input type="hidden" name="id" value={p.id} /><input type="hidden" name="acao" value="ajustes" />
                        <textarea name="nota" required rows={4} placeholder="O que mudar? Se preferir, cole a legenda inteira já reescrita." />
                        <button className="btn pri sm" style={{ justifySelf: "start" }}>Enviar ajuste</button>
                      </form>
                    </details>
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid g2" style={{ marginTop: 22 }}>
        <div className="card">
          <h2>Com ajuste pedido</h2>
          {ajustes.length ? (
            <ul className="list">{ajustes.map((p) => {
              const ult = [...p.historico].reverse().find((h) => h.acao === "Ajuste pedido");
              return (
                <li key={p.id} style={{ display: "block" }}>
                  <Link href={`${base}/biblioteca/${p.id}#ajuste`} style={{ fontWeight: 600 }}>{p.titulo}</Link>
                  {ult ? <div className="note">Pedido por {ult.por} · {dataHora(ult.em)}</div> : null}
                  {ult?.nota ? <div className="ajuste-resumo">{ult.nota}</div> : null}
                  <Link href={`${base}/biblioteca/${p.id}#ajuste`} className="btn sm" style={{ marginTop: 8 }}>Ver pedido completo e ajustar</Link>
                </li>
              );
            })}</ul>
          ) : <p className="note">Nenhum ajuste em aberto.</p>}
        </div>
        <div className="card">
          <h2>Últimas decisões</h2>
          {decisoes.length ? (
            <ul className="timeline" style={{ marginTop: 10 }}>{decisoes.map((d, k) => (
              <li key={k}><b>{d.acao}</b> · {d.por} · <Link href={`${base}/biblioteca/${d.peca.id}`}>{d.peca.titulo}</Link><div><time>{dataHora(d.em)}</time></div>{d.nota ? <div className="ajuste-resumo">{d.nota}</div> : null}</li>
            ))}</ul>
          ) : <p className="note">Nenhuma decisão registrada ainda.</p>}
          <p className="note" style={{ marginTop: 10 }}>Status possíveis: {Object.values(STATUS_PECA).join(", ")}.</p>
        </div>
      </div>
    </>
  );
}
