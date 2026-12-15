import Link from "next/link";
import Head from "@/components/Head";
import Tile from "@/components/Tile";
import { getWorkspace } from "@/lib/store";
import { guardada } from "@/lib/agenda";
import { STATUS_PECA, REDE, FORMATO, data } from "@/lib/format";

export const metadata = { title: "Biblioteca" };
type SP = Promise<Record<string, string | undefined>>;

export default async function Biblioteca({ params, searchParams }: { params: Promise<{ ws: string }>; searchParams: SP }) {
  const { ws: slug } = await params;
  const sp = await searchParams;
  const ws = await getWorkspace(slug);
  const base = `/w/${slug}`;
  const visao = sp.visao === "arquivos" ? "arquivos" : sp.visao === "comparar" ? "comparar" : "pecas";
  const filtros = { leva: sp.leva, rede: sp.rede, formato: sp.formato, evento: sp.evento, status: sp.status };
  // Peças arquivadas (levas superadas) e congeladas (fora do foco do trimestre) só aparecem com o filtro do status ligado.
  const ativas = filtros.status === "arquivada" || filtros.status === "congelada" ? ws.pecas : ws.pecas.filter((p) => !guardada(p));
  const lista = ativas.filter((p) =>
    (!filtros.leva || p.leva === filtros.leva) && (!filtros.rede || p.rede === filtros.rede) && (!filtros.formato || p.formato === filtros.formato) &&
    (!filtros.evento || p.evento === filtros.evento) && (!filtros.status || p.status === filtros.status));

  const href = (k: string, v?: string) => {
    const q = new URLSearchParams(Object.entries({ ...filtros, visao: visao !== "pecas" ? visao : undefined }).filter(([, x]) => x) as [string, string][]);
    if (v) q.set(k, v); else q.delete(k);
    const s = q.toString();
    return `${base}/biblioteca${s ? `?${s}` : ""}`;
  };
  const grupo = (k: keyof typeof filtros, opcoes: [string, string][]) => (
    <div className="filters" style={{ margin: 0 }}>
      <Link className="chip" href={href(k)} aria-current={!filtros[k] ? "true" : undefined}>Todos</Link>
      {opcoes.map(([v, l]) => {
        const n = (k === "status" ? ws.pecas : ativas).filter((p) => (p as unknown as Record<string, string>)[k] === v).length;
        return <Link key={v} className="chip" href={href(k, v)} aria-current={filtros[k] === v ? "true" : undefined}>{l} <span>{n}</span></Link>;
      })}
    </div>
  );
  const eventos = [...new Set(ativas.map((p) => p.evento))];
  const formatos = [...new Set(ativas.map((p) => p.formato))];
  const status = [...new Set(ws.pecas.map((p) => p.status))];
  const arquivos = lista.flatMap((p) => p.arquivos.map((a) => ({ ...a, peca: p })));

  return (
    <>
      <Head eyebrow="Conteúdo" title="Biblioteca" lead="Histórico completo do que foi produzido: cada peça com seus arquivos, legenda, data e todas as decisões tomadas sobre ela.">
        <div className="filters" style={{ margin: 0 }}>
          <Link className="chip" href={`${base}/biblioteca`} aria-current={visao === "pecas" ? "true" : undefined}>Por peça</Link>
          <Link className="chip" href={`${base}/biblioteca?visao=comparar`} aria-current={visao === "comparar" ? "true" : undefined}>Comparar levas</Link>
          <Link className="chip" href={`${base}/biblioteca?visao=arquivos`} aria-current={visao === "arquivos" ? "true" : undefined}>Todos os arquivos</Link>
        </div>
      </Head>

      <div className="card" style={{ marginBottom: 20, display: "grid", gap: 10 }}>
        {grupo("leva", ws.levas.filter((l) => ativas.some((p) => p.leva === l.id)).map((l) => [l.id, `${l.nome} · ${data(l.data)}`]))}
        {grupo("rede", Object.entries(REDE))}
        {grupo("formato", formatos.map((f) => [f, FORMATO[f]]))}
        {grupo("evento", eventos.map((e) => [e, e]))}
        {grupo("status", status.map((s) => [s, STATUS_PECA[s]]))}
      </div>

      {visao === "comparar" ? (
        <div className="grid g2" style={{ alignItems: "start" }}>
          {ws.levas.map((l) => {
            const daLeva = lista.filter((p) => p.leva === l.id);
            return (
              <section key={l.id} className="card" style={{ background: "transparent" }}>
                <h2>{l.nome}</h2>
                <p className="sub">{data(l.data, true)} · {daLeva.length} peças. {l.descricao}</p>
                {daLeva.length ? (
                  <div className="lib" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))" }}>
                    {daLeva.map((p) => <Tile key={p.id} p={p} base={base} />)}
                  </div>
                ) : <div className="empty">Nenhuma peça desta leva com esses filtros.</div>}
              </section>
            );
          })}
        </div>
      ) : visao === "pecas" ? (
        lista.length ? <div className="lib">{lista.map((p) => <Tile key={p.id} p={p} base={base} />)}</div>
          : <div className="empty"><b>Nenhuma peça com esses filtros</b><Link href={`${base}/biblioteca`}>Limpar filtros</Link></div>
      ) : (
        <>
          <p className="sub">{arquivos.length} arquivos. Clique para abrir no tamanho original.</p>
          <div className="files">
            {arquivos.map((a, i) => (
              <a key={i} className="file" href={a.src} target="_blank" rel="noreferrer">
                <div className="fth">
                  {a.tipo === "pdf" ? "PDF" : /* eslint-disable-next-line @next/next/no-img-element */ <img src={a.poster ?? a.src} alt="" loading="lazy" />}
                </div>
                <div title={`${a.peca.titulo} · ${a.rotulo}`}>{a.tipo === "video" ? "▶ " : ""}{a.rotulo} · {a.peca.titulo}</div>
              </a>
            ))}
          </div>
        </>
      )}
    </>
  );
}
