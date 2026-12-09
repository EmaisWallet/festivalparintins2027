import Link from "next/link";
import Head from "@/components/Head";
import { getWorkspace } from "@/lib/store";
import { STATUS_PECA } from "@/lib/format";

export const metadata = { title: "Calendário" };
const MESES = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

const SEMANA_TIPO = [
  ["Segunda", "Story de abertura da semana", "Documento (experiência como resultado)", "—"],
  ["Terça", "Reel: o olhar do Francês", "—", "Opinião do Alexis"],
  ["Quarta", "Carrossel: cultura dos eventos", "Caso ou dado de mercado", "—"],
  ["Quinta", "Reel: por dentro da experiência", "—", "Bastidor profissional"],
  ["Sexta", "Carrossel ou depoimento: quem viveu", "Fotos de bastidor", "—"],
  ["Sábado", "Chamada ou Reel extra (opcional)", "—", "—"],
];
const SAZONAL = [
  ["Dez 2026 a jan 2027", "Lançamento das contas; venda do Carnaval; “como funciona o camarote”"],
  ["Carnaval (Grupo Especial 7 e 8 fev 2027)", "Cobertura ao vivo: Stories o dia todo, 1 Reel por noite, depoimentos"],
  ["Fevereiro a março", "Relatório pós-Carnaval no LinkedIn; melhores momentos; abertura da venda de Parintins"],
  ["Abril a junho", "Contagem regressiva para Parintins; cultura dos bois; hospedagem na Kwati"],
  ["Parintins (25 a 27 jun 2027, a confirmar)", "Cobertura ao vivo"],
  ["Julho em diante", "Relatório pós-Parintins; próximos eventos do portfólio"],
];

export default async function Calendario({ params, searchParams }: { params: Promise<{ ws: string }>; searchParams: Promise<{ m?: string }> }) {
  const { ws: slug } = await params;
  const { m } = await searchParams;
  const ws = await getWorkspace(slug);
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
  const noMes = ws.pautas.filter((p) => p.data?.startsWith(ref));

  return (
    <>
      <Head eyebrow="Conteúdo" title="Calendário editorial" lead="Pautas e peças prontas por dia. Clique numa peça pronta para revisar.">
        <Link className="btn sm" href={`${base}/calendario?m=${mes(-1)}`}>‹</Link>
        <span style={{ font: "400 22px var(--serif)", minWidth: 170, textAlign: "center", alignSelf: "center" }}>{MESES[mo - 1]} {y}</span>
        <Link className="btn sm" href={`${base}/calendario?m=${mes(1)}`}>›</Link>
      </Head>

      <div className="dow">{["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((d) => <div key={d}>{d}</div>)}</div>
      <div className="week">
        {dias.slice(0, semanas * 7).map((d) => {
          const k = iso(d);
          const evs = ws.pautas.filter((p) => p.data === k);
          return (
            <div key={k} className={`day ${d.getUTCMonth() !== mo - 1 ? "out" : ""} ${k === hojeIso ? "today" : ""}`}>
              <div className="dn"><span>{d.getUTCDate()}</span></div>
              {evs.map((e) => {
                const peca = e.pecaId ? ws.pecas.find((p) => p.id === e.pecaId) : undefined;
                const inner = <>{e.titulo}<small>{peca ? `Peça pronta · ${STATUS_PECA[peca.status]}` : "Pauta"}</small></>;
                return peca
                  ? <Link key={e.id} className={`ev ${e.rede} pronta`} href={`${base}/biblioteca/${peca.id}`}>{inner}</Link>
                  : <div key={e.id} className={`ev ${e.rede}`}>{inner}</div>;
              })}
            </div>
          );
        })}
      </div>
      <p className="note" style={{ marginTop: 10 }}>
        {noMes.length} itens neste mês · <span className="tag instagram">Instagram</span> <span className="tag linkedin">LinkedIn</span> · Novas pautas entram pela página <Link href={`${base}/criacao`}>Criação</Link>.
      </p>

      <div className="grid g2 section">
        <div className="card flush">
          <div style={{ padding: "18px 20px 6px" }}><h2>Semana-tipo</h2><p className="sub">7 a 8 peças no feed das duas redes, mais Stories diários.</p></div>
          <div className="scroll-x"><table className="t"><thead><tr><th>Dia</th><th>Instagram</th><th>LinkedIn página</th><th>LinkedIn Alexis</th></tr></thead>
            <tbody>{SEMANA_TIPO.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={c === "—" ? "muted" : ""} style={i === 0 ? { fontWeight: 600 } : undefined}>{c}</td>)}</tr>)}</tbody></table></div>
        </div>
        <div className="card flush">
          <div style={{ padding: "18px 20px 6px" }}><h2>Sazonalidade 2027</h2><p className="sub">Datas a confirmar com a vertical de marketing.</p></div>
          <table className="t"><tbody>{SAZONAL.map((r) => <tr key={r[0]}><td style={{ fontWeight: 600, width: "40%" }}>{r[0]}</td><td>{r[1]}</td></tr>)}</tbody></table>
        </div>
      </div>
    </>
  );
}
