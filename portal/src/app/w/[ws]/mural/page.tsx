import Link from "next/link";
import Head from "@/components/Head";
import { getWorkspace } from "@/lib/store";
import { guardada, porPrioridade } from "@/lib/agenda";
import { STATUS_PECA, FORMATO, data, num } from "@/lib/format";
import type { Peca } from "@/lib/types";

export const metadata = { title: "Mural" };
type SP = Promise<Record<string, string | undefined>>;

// Mural: todas as artes produzidas, para ver (aprovar continua na Biblioteca).
// Tokens e tempo só aparecem quando foram medidos; o resto fica "—".
const ABAS = [
  { id: "posts", rotulo: "Posts", formatos: ["carrossel", "imagem", "story"] },
  { id: "reels", rotulo: "Reels e vídeos", formatos: ["reel"] },
  { id: "documentos", rotulo: "Documentos do LinkedIn", formatos: ["documento"] },
] as const;
const MES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const mesRotulo = (m: string) => `${MES[Number(m.slice(5, 7)) - 1]} ${m.slice(0, 4)}`;
const tempo = (min?: number) =>
  min === undefined ? "—" : min < 60 ? `${num(Math.round(min))} min` : `${Math.floor(min / 60)} h ${String(Math.round(min % 60)).padStart(2, "0")} min`;

export default async function Mural({ params, searchParams }: { params: Promise<{ ws: string }>; searchParams: SP }) {
  const { ws: slug } = await params;
  const sp = await searchParams;
  const ws = await getWorkspace(slug);
  const base = `/w/${slug}`;
  const aba = ABAS.find((a) => a.id === sp.aba) ?? ABAS[0];
  const filtros = { leva: sp.leva, mes: sp.mes, status: sp.status };

  const daAba = ws.pecas.filter((p) => !guardada(p) && (aba.formatos as readonly string[]).includes(p.formato));
  const lista = daAba
    .filter((p) => (!filtros.leva || p.leva === filtros.leva) && (!filtros.mes || p.dataSugerida?.startsWith(filtros.mes)) && (!filtros.status || p.status === filtros.status))
    .sort((a, b) => porPrioridade(a, b) || (b.dataSugerida ?? "").localeCompare(a.dataSugerida ?? ""));

  // Foto de origem usada em mais de uma arte.
  const usoFoto = new Map<string, Peca[]>();
  for (const p of ws.pecas.filter((x) => !guardada(x))) for (const f of new Set(p.fotosBase ?? [])) usoFoto.set(f, [...(usoFoto.get(f) ?? []), p]);
  const repetidas = (p: Peca) => [...new Set((p.fotosBase ?? []).flatMap((f) => (usoFoto.get(f) ?? []).filter((x) => x.id !== p.id)))];

  const comTempo = lista.filter((p) => p.producao?.minutos !== undefined);
  const comTokens = lista.filter((p) => p.producao?.tokens !== undefined);
  const somaMin = comTempo.reduce((t, p) => t + (p.producao!.minutos ?? 0), 0);
  const somaTok = comTokens.reduce((t, p) => t + (p.producao!.tokens ?? 0), 0);

  const href = (mud: Record<string, string | undefined>) => {
    const q = new URLSearchParams(Object.entries({ aba: aba.id === "posts" ? undefined : aba.id, ...filtros, ...mud }).filter(([, v]) => v) as [string, string][]);
    const s = q.toString();
    return `${base}/mural${s ? `?${s}` : ""}`;
  };
  const chips = (k: keyof typeof filtros, opcoes: [string, string][]) => (
    <div className="filters" style={{ margin: 0 }}>
      <Link className="chip" href={href({ [k]: undefined })} aria-current={!filtros[k] ? "true" : undefined}>Todos</Link>
      {opcoes.map(([v, l]) => <Link key={v} className="chip" href={href({ [k]: v })} aria-current={filtros[k] === v ? "true" : undefined}>{l}</Link>)}
    </div>
  );
  const levas = ws.levas.filter((l) => daAba.some((p) => p.leva === l.id));
  const meses = [...new Set(daAba.map((p) => p.dataSugerida?.slice(0, 7)).filter(Boolean) as string[])].sort();
  const status = [...new Set(daAba.map((p) => p.status))];

  return (
    <>
      <Head eyebrow="Conteúdo" title="Mural" lead="Todas as artes produzidas, com o tempo e os tokens de cada uma. Só aparece o que foi medido; o resto fica “—”." />

      <div className="filters" role="tablist" aria-label="Tipo de arte">
        {ABAS.map((a) => {
          const n = ws.pecas.filter((p) => !guardada(p) && (a.formatos as readonly string[]).includes(p.formato)).length;
          return <Link key={a.id} role="tab" className="chip" aria-current={a.id === aba.id ? "true" : undefined}
            href={`${base}/mural${a.id === "posts" ? "" : `?aba=${a.id}`}`}>{a.rotulo} <span>{n}</span></Link>;
        })}
      </div>

      <div className="card" style={{ display: "grid", gap: 12, marginBottom: 18 }}>
        {levas.length > 1 ? <div><small className="note">Leva</small>{chips("leva", levas.map((l) => [l.id, l.nome]))}</div> : null}
        {meses.length > 1 ? <div><small className="note">Mês previsto</small>{chips("mes", meses.map((m) => [m, mesRotulo(m)]))}</div> : null}
        {status.length > 1 ? <div><small className="note">Status</small>{chips("status", status.map((x) => [x, STATUS_PECA[x]]))}</div> : null}
        <p className="note" style={{ margin: 0 }}>
          {lista.length} {lista.length === 1 ? "arte" : "artes"} ·
          tempo medido em {comTempo.length} de {lista.length}{comTempo.length ? ` (total ${tempo(somaMin)})` : ""} ·
          tokens medidos em {comTokens.length} de {lista.length}{comTokens.length ? ` (total ${num(somaTok)})` : ""}
        </p>
      </div>

      {lista.length === 0 ? (
        <div className="empty"><b>Nenhuma arte aqui</b>Quando houver {aba.rotulo.toLowerCase()} produzidos, eles aparecem neste mural.</div>
      ) : (
        <div className="mural">
          {lista.map((p) => {
            const capa = p.arquivos.find((a) => a.tipo === "imagem")?.src ?? p.arquivos.find((a) => a.poster)?.poster;
            const laminas = p.arquivos.filter((a) => a.tipo === "imagem").length;
            const rep = repetidas(p);
            const leva = ws.levas.find((l) => l.id === p.leva)?.nome;
            return (
              <article key={p.id} className="tile mural-arte">
                <Link href={`${base}/biblioteca/${p.id}`} className="thumb" aria-label={`Abrir ${p.titulo}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {capa ? <img src={capa} alt="" loading="lazy" /> : <span className="sem-capa">{p.formato === "documento" ? "PDF" : "Sem imagem"}</span>}
                  <span className="fmt">{FORMATO[p.formato] ?? p.formato}</span>
                  {laminas > 1 ? <span className="count">{laminas} lâminas</span> : null}
                </Link>
                <div className="body">
                  <b>{p.titulo}</b>
                  <div className="meta" style={{ marginTop: 0 }}>
                    <span className={`pill ${p.status}`}>{STATUS_PECA[p.status]}</span>
                    {p.dataSugerida ? <span>{data(p.dataSugerida, true)}</span> : null}
                    {leva ? <span>· {leva}</span> : null}
                  </div>
                  <dl className="custo">
                    <div><dt>Tokens</dt><dd>{p.producao?.tokens !== undefined ? num(p.producao.tokens) : "—"}</dd></div>
                    <div><dt>Tempo</dt><dd>{tempo(p.producao?.minutos)}</dd></div>
                    <div><dt>Ferramenta</dt><dd>{p.producao?.ferramenta ?? "—"}</dd></div>
                  </dl>
                  {rep.length ? (
                    <p className="aviso-rep">Foto repetida em: {rep.map((x, i) => <span key={x.id}>{i ? ", " : ""}<Link href={`${base}/biblioteca/${x.id}`}>{x.titulo}</Link></span>)}</p>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      )}
      <p className="note" style={{ marginTop: 18 }}>As artes até a leva de dez–jan foram feitas antes de existir a medição, por isso aparecem com “—”. Daqui para frente, cada arte nova é registrada com o tempo e os tokens no momento em que é gerada.</p>
    </>
  );
}
