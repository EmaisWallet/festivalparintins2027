import Link from "next/link";
import Head from "@/components/Head";
import Carousel from "@/components/Carousel";
import { getWorkspace, currentUser, podeAprovar } from "@/lib/store";
import { decidirPeca } from "@/app/actions";
import { porPrioridade, DATAS_FIXAS } from "@/lib/agenda";
import { data, dataHora, diaSemana, collabDe } from "@/lib/format";
import Enviar from "@/components/Enviar";

export const metadata = { title: "Aprovação" };

// Aprovação, uma peça por vez: pensada para quem aprova pelo celular, sem muita informação na tela.
// A peça aprovada ganha sozinha a próxima data livre (ter/qui/sáb). A visão completa fica na Biblioteca e no Mural.
export default async function Aprovacao({ params, searchParams }: { params: Promise<{ ws: string }>; searchParams: Promise<{ i?: string }> }) {
  const { ws: slug } = await params;
  const ws = await getWorkspace(slug);
  const u = await currentUser(ws);
  const base = `/w/${slug}`;
  const fila = ws.pecas.filter((p) => p.status === "em-aprovacao").sort(porPrioridade);
  const ajustes = ws.pecas.filter((p) => p.status === "ajustes");
  const pode = podeAprovar(u);
  const n = fila.length;
  const i = n ? Math.min(Math.max(Number((await searchParams).i) || 0, 0), n - 1) : 0;
  const p = fila[i];

  // Retorno da última decisão desta pessoa (últimos 10 minutos), para ela ver o que aconteceu.
  const ultima = ws.pecas
    .flatMap((x) => x.historico.filter((h) => h.por === u.nome && (h.acao === "Aprovada" || h.acao === "Ajuste pedido")).map((h) => ({ h, x })))
    .sort((a, b) => b.h.em.localeCompare(a.h.em))[0];
  const recente = ultima && Date.now() - Date.parse(ultima.h.em) < 10 * 60000 ? ultima : undefined;

  const imgs = p ? p.arquivos.filter((a) => a.tipo === "imagem") : [];
  const video = p?.arquivos.find((a) => a.tipo === "video");
  const pdf = p?.arquivos.find((a) => a.tipo === "pdf");
  const linkI = (k: number) => `${base}/aprovacao${k ? `?i=${k}` : ""}`;

  return (
    <>
      <Head eyebrow="Conteúdo" title="Aprovação"
        lead={n ? `${n === 1 ? "Falta 1 peça" : `Faltam ${n} peças`}. Veja uma de cada vez e decida: aprovar ou pedir ajuste.` : "Tudo decidido. Nada esperando aprovação agora."} />

      {recente ? (
        <div className="card aviso-ok" role="status">
          {recente.h.acao === "Aprovada"
            ? <>✓ <b>{recente.x.titulo}</b> aprovada.{recente.x.dataSugerida ? <> Vai ao ar em <b>{diaSemana(recente.x.dataSugerida)} {data(recente.x.dataSugerida)}</b>, às 19h.</> : null}</>
            : <>Ajuste pedido em <b>{recente.x.titulo}</b>. A equipe já recebeu.</>}
        </div>
      ) : null}

      {p ? (
        <div className="card aprova-uma">
          <div className="aprova-midia">
            {video ? <video controls playsInline preload="metadata" poster={video.poster} src={video.src} />
              : imgs.length ? <Carousel imgs={imgs} />
              : pdf ? <a className="btn" href={pdf.src} target="_blank" rel="noreferrer">Abrir o documento (PDF)</a> : null}
          </div>
          <div className="aprova-texto">
            <div className="note">{i + 1} de {n}</div>
            <h2 style={{ margin: "4px 0 6px" }}>{p.titulo}</h2>
            <p className="note" style={{ margin: 0 }}>{p.formatoDetalhe}{collabDe(p).length ? ` · collab ${collabDe(p).join(", ")}` : ""}</p>
            <p className="caption aprova-legenda">{p.legenda}</p>

            {pode ? (
              <div style={{ display: "grid", gap: 10, marginTop: 18 }}>
                <form action={decidirPeca}>
                  <input type="hidden" name="ws" value={slug} /><input type="hidden" name="id" value={p.id} /><input type="hidden" name="acao" value="aprovada" />
                  <Enviar className="btn ok aprova-btn" ok="Aprovado ✓" enviando="Aprovando…">Aprovar</Enviar>
                </form>
                <details className="adj">
                  <summary className="btn aprova-btn">Pedir ajuste</summary>
                  <form action={decidirPeca} style={{ marginTop: 10, display: "grid", gap: 8 }}>
                    <input type="hidden" name="ws" value={slug} /><input type="hidden" name="id" value={p.id} /><input type="hidden" name="acao" value="ajustes" />
                    <textarea name="nota" required rows={5} placeholder="O que mudar? Pode escrever do seu jeito ou colar a legenda inteira já reescrita." />
                    <Enviar className="btn pri" style={{ justifySelf: "start" }} ok="Ajuste enviado ✓" enviando="Enviando…">Enviar ajuste</Enviar>
                  </form>
                </details>
                <p className="note" style={{ margin: 0 }}>{DATAS_FIXAS[p.id] ? `Data deste post: ${data(DATAS_FIXAS[p.id])}.` : "Ao aprovar, a peça entra sozinha na próxima data livre (terça, quinta ou sábado, às 19h)."}{p.grupo ? " Há mais de uma opção deste post: aprove só a que preferir (e o Story, se quiser)." : ""}</p>
              </div>
            ) : <p className="note" style={{ marginTop: 14 }}>Seu papel ({u.papel}) pode ver, mas não aprovar.</p>}

            {n > 1 ? (
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 18 }}>
                {i > 0 ? <Link className="btn sm" href={linkI(i - 1)}>← Anterior</Link> : <span />}
                {i < n - 1 ? <Link className="btn sm" href={linkI(i + 1)}>Pular para a próxima →</Link> : null}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      {ajustes.length ? (
        <details className="card" style={{ marginTop: 18 }}>
          <summary style={{ cursor: "pointer", fontWeight: 600 }}>Ajustes pedidos, esperando a equipe ({ajustes.length})</summary>
          <ul className="list" style={{ marginTop: 10 }}>{ajustes.map((x) => {
            const ult = [...x.historico].reverse().find((h) => h.acao === "Ajuste pedido");
            return (
              <li key={x.id} style={{ display: "block" }}>
                <Link href={`${base}/biblioteca/${x.id}#ajuste`} style={{ fontWeight: 600 }}>{x.titulo}</Link>
                {ult ? <div className="note">Pedido por {ult.por} · {dataHora(ult.em)}</div> : null}
                {ult?.nota ? <div className="ajuste-resumo">{ult.nota}</div> : null}
              </li>
            );
          })}</ul>
        </details>
      ) : null}
      <p className="note" style={{ marginTop: 14 }}>Para ver tudo de uma vez: <Link href={`${base}/biblioteca`}>Biblioteca</Link> (peça por peça) e <Link href={`${base}/mural`}>Mural</Link> (o feed inteiro).</p>
    </>
  );
}
