import Link from "next/link";
import { itensDoCalendario } from "@/lib/agenda";
import Head from "@/components/Head";
import { getWorkspace } from "@/lib/store";
import Carousel from "@/components/Carousel";
import { STATUS_PECA, FORMATO, collabDe, data, diaSemana } from "@/lib/format";

export const metadata = { title: "Calendário" };
const MESES = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

const SEMANA_TIPO = [
  ["Segunda", "—", "Documento (experiência como resultado)", "—"],
  ["Terça", "Post ou carrossel: curiosidade do evento + contato", "—", "Opinião do Alexis"],
  ["Quarta", "—", "Caso ou dado de mercado", "—"],
  ["Quinta", "Hospitalidade: o que o convidado recebe", "—", "Bastidor profissional"],
  ["Sexta", "—", "—", "—"],
  ["Sábado", "Post extra (opcional): detalhe ou bilhete do Alexis", "—", "—"],
];
const SAZONAL = [
  ["Dez 2026 a jan 2027", "Abertura do perfil; venda do Carnaval; curiosidades e hospitalidade dos quatro eventos"],
  ["Carnaval (desfiles 7, 8 e 9 fev 2027)", "Conteúdo que o Francês mandar dos dias de desfile (sem cobertura ao vivo da equipe)"],
  ["Fevereiro a maio", "Venda de Mônaco e de Parintins; hospedagem na Kwati"],
  ["Mônaco (4 a 6 jun) e Parintins (25 a 27 jun)", "Conteúdo enviado pelo Francês; depois, os melhores momentos"],
  ["Julho a outubro", "Venda do GP de São Paulo"],
  ["GP de São Paulo (5 a 7 nov 2027)", "Fechamento do ano e calendário 2028"],
];

export default async function Calendario({ params, searchParams }: { params: Promise<{ ws: string }>; searchParams: Promise<{ m?: string }> }) {
  const { ws: slug } = await params;
  const { m } = await searchParams;
  const ws = await getWorkspace(slug);
  const itens = itensDoCalendario(ws);
  const base = `/w/${slug}`;
  const hoje = new Date();
  const ref = /^\d{4}-\d{2}$/.test(m ?? "") ? m! : `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}`;
  const [y, mo] = ref.split("-").map(Number);
  const first = new Date(Date.UTC(y, mo - 1, 1));
  const start = new Date(first); start.setUTCDate(1 - ((first.getUTCDay() + 6) % 7)); // semana começa na segunda
  const dias = Array.from({ length: 42 }, (_, i) => { const d = new Date(start); d.setUTCDate(start.getUTCDate() + i); return d; });
  const semanas = dias[35].getUTCMonth() === mo - 1 ? 6 : 5;
  const iso = (d: Date) => d.toISOString().slice(0, 10);
  const hojeIso = new Date(hoje.getTime() - 3 * 3600e3).toISOString().slice(0, 10);
  const mes = (delta: number) => { const d = new Date(Date.UTC(y, mo - 1 + delta, 1)); return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`; };
  const noMes = itens.filter((p) => p.data?.startsWith(ref));
  const visiveis = new Set(dias.slice(0, semanas * 7).map((d) => iso(d)));
  const naGrade = itens.filter((p) => p.data && visiveis.has(p.data));

  return (
    <>
      <Head eyebrow="Conteúdo" title="Calendário editorial" lead="Cada post aprovado aparece no dia em que vai ao ar. Peça em aprovação não tem dia: ganha a próxima data livre (ter, qui ou sáb) quando é aprovada.">
        <Link className="btn sm" href={`${base}/calendario?m=${mes(-1)}`}>‹</Link>
        <span style={{ font: "400 22px var(--serif)", minWidth: 170, textAlign: "center", alignSelf: "center" }}>{MESES[mo - 1]} {y}</span>
        <Link className="btn sm" href={`${base}/calendario?m=${mes(1)}`}>›</Link>
      </Head>

      <div className="dow">{["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((d) => <div key={d}>{d}</div>)}</div>
      <div className="week">
        {dias.slice(0, semanas * 7).map((d) => {
          const k = iso(d);
          const evs = itens.filter((p) => p.data === k);
          return (
            <div key={k} className={`day ${d.getUTCMonth() !== mo - 1 ? "out" : ""} ${k === hojeIso ? "today" : ""}`}>
              <div className="dn"><span>{d.getUTCDate()}</span></div>
              {evs.map((e) => {
                const peca = e.pecaId ? ws.pecas.find((p) => p.id === e.pecaId) : undefined;
                const inner = <>{e.titulo}<small>{peca ? `Peça pronta · ${STATUS_PECA[peca.status]}` : "Pauta"}</small></>;
                return peca
                  ? <a key={e.id} className={`ev ${e.rede} pronta`} href={`#ver-${e.id}`}>{inner}</a>
                  : <div key={e.id} className={`ev ${e.rede}`}>{inner}</div>;
              })}
            </div>
          );
        })}
      </div>
      {/* Janela da peça: abre pelo endereço #ver-<pauta> (funciona também na prévia estática, sem JavaScript). */}
      {naGrade.map((e) => {
        const p = e.pecaId ? ws.pecas.find((x) => x.id === e.pecaId) : undefined;
        if (!p) return null;
        const imgs = p.arquivos.filter((a) => a.tipo === "imagem");
        const video = p.arquivos.find((a) => a.tipo === "video");
        const collab = collabDe(p);
        return (
          <div key={e.id} id={`ver-${e.id}`} className="modal" role="dialog" aria-modal="true" aria-label={p.titulo}>
            <a className="modal-fundo" href="#_" aria-label="Fechar" />
            <div className="modal-caixa">
              <a className="modal-x" href="#_" aria-label="Fechar">×</a>
              <div className="modal-midia">
                {video ? <video src={video.src} poster={video.poster} controls playsInline preload="none" />
                  : imgs.length > 1 ? <Carousel imgs={imgs} />
                  // eslint-disable-next-line @next/next/no-img-element
                  : imgs[0] ? <img src={imgs[0].src} alt={p.titulo} loading="lazy" /> : null}
              </div>
              <div className="modal-texto">
                <div className="eyebrow">{diaSemana(e.data!)} {data(e.data!, true)}{p.horario ? ` · ${p.horario}` : ""} · {FORMATO[p.formato]}</div>
                <h2>{p.titulo}</h2>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "8px 0 14px" }}>
                  <span className={`tag ${p.rede}`}>{p.rede === "instagram" ? "Instagram" : "LinkedIn"}</span>
                  <span className={`pill ${p.status}`}>{STATUS_PECA[p.status]}</span>
                  <span className="tag">{p.evento}</span>
                </div>
                {collab.length ? <p className="collab">Collab com {collab.join(", ")}</p> : null}
                <p className="caption">{p.legenda}</p>
                {p.nota ? <p className="note" style={{ marginTop: 12 }}><b>Nota:</b> {p.nota}</p> : null}
                <Link className="btn pri" style={{ marginTop: 16 }} href={`${base}/biblioteca/${p.id}`}>Abrir a peça para aprovar</Link>
              </div>
            </div>
          </div>
        );
      })}

      <p className="note" style={{ marginTop: 10 }}>
        {noMes.length} itens neste mês · <span className="tag instagram">Instagram</span> <span className="tag linkedin">LinkedIn</span> · Novas pautas entram pela página <Link href={`${base}/criacao`}>Criação</Link>.
      </p>

      <div className="grid g2 section">
        <div className="card flush">
          <div style={{ padding: "18px 20px 6px" }}><h2>Semana-tipo</h2><p className="sub">Instagram: 2 a 3 posts por semana, todos em collab com @alexisdevaulx.</p></div>
          <div className="scroll-x"><table className="t"><thead><tr><th>Dia</th><th>Instagram</th><th>LinkedIn página</th><th>LinkedIn Alexis</th></tr></thead>
            <tbody>{SEMANA_TIPO.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={c === "—" ? "muted" : ""} style={i === 0 ? { fontWeight: 600 } : undefined}>{c}</td>)}</tr>)}</tbody></table></div>
        </div>
        <div className="card flush">
          <div style={{ padding: "18px 20px 6px" }}><h2>Sazonalidade 2027</h2><p className="sub">Calendário 2027 do site. Datas a confirmar com a vertical de marketing.</p></div>
          <table className="t"><tbody>{SAZONAL.map((r) => <tr key={r[0]}><td style={{ fontWeight: 600, width: "40%" }}>{r[0]}</td><td>{r[1]}</td></tr>)}</tbody></table>
        </div>
      </div>
    </>
  );
}
