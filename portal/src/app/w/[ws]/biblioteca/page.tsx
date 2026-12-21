import Link from "next/link";
import Head from "@/components/Head";
import { getWorkspace } from "@/lib/store";
import { guardada, porPrioridade, FILA_EM_ESPERA } from "@/lib/agenda";
import { repeteCom } from "@/lib/repetidas";
import { capa } from "@/components/Tile";
import { STATUS_PECA, data, diaSemana } from "@/lib/format";
import type { Peca } from "@/lib/types";

export const metadata = { title: "Biblioteca" };
type SP = Promise<Record<string, string | undefined>>;

// Biblioteca no formato dos planners de Instagram (Later, Planoly, Buffer): só duas abas,
// "Em aprovação" e "Aprovado", e o feed em grade 4:5 como vai aparecer no perfil.
// Na aba Aprovado, cada post mostra o dia em que vai ao ar; ao lado, a fila por semana.
// Arquivadas e congeladas não aparecem aqui (ficam no link discreto no pé da página).
const EM_APROVACAO = ["em-aprovacao", "ajustes", "rascunho"];
const APROVADO = ["aprovada", "agendada", "publicada"];

const fmt = (p: Peca) => (p.formato === "reel" ? "▶ Reel" : p.formato === "carrossel" ? `▦ ${p.arquivos.filter((a) => a.tipo === "imagem").length}` : p.formato === "documento" ? "PDF" : "");
const quando = (p: Peca) => p.publicacao?.em?.slice(0, 10) ?? p.agendadaPara?.slice(0, 10) ?? p.dataSugerida;

function inicioDaSemana(iso: string) {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
}

export default async function Biblioteca({ params, searchParams }: { params: Promise<{ ws: string }>; searchParams: SP }) {
  const { ws: slug } = await params;
  const sp = await searchParams;
  const ws = await getWorkspace(slug);
  const base = `/w/${slug}`;
  const guardadas = sp.ver === "guardadas";
  const aba = sp.aba === "aprovado" ? "aprovado" : "aprovacao";

  const emAprovacao = ws.pecas.filter((p) => EM_APROVACAO.includes(p.status)).sort((a, b) => (a.status === "ajustes" ? -1 : 0) - (b.status === "ajustes" ? -1 : 0) || porPrioridade(a, b));
  // Aprovado: do próximo a ir ao ar para o mais distante; publicadas no fim, da mais recente para a mais antiga.
  const aprovado = ws.pecas.filter((p) => APROVADO.includes(p.status)).sort((a, b) => {
    const pa = a.status === "publicada", pb = b.status === "publicada";
    if (pa !== pb) return pa ? 1 : -1;
    return pa ? (quando(b) ?? "").localeCompare(quando(a) ?? "") : (quando(a) ?? "9").localeCompare(quando(b) ?? "9");
  });
  const lista = guardadas ? ws.pecas.filter(guardada) : aba === "aprovado" ? aprovado : emAprovacao;
  const nGuardadas = ws.pecas.filter(guardada).length;

  // Fila por semana (aba Aprovado): o que vai ao ar e quando.
  const futuras = aprovado.filter((p) => p.status !== "publicada" && quando(p));
  const semanas = new Map<string, Peca[]>();
  for (const p of futuras) { const k = inicioDaSemana(quando(p)!); semanas.set(k, [...(semanas.get(k) ?? []), p]); }

  const Post = ({ p }: { p: Peca }) => {
    const d = quando(p);
    const rep = repeteCom(p, ws.pecas);
    return (
      <Link className={`post ${p.status === "publicada" ? "publicada" : ""} ${p.status === "ajustes" ? "aj" : ""}`} href={`${base}/biblioteca/${p.id}`} title={p.titulo}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={capa(p)} alt="" loading="lazy" />
        {p.status === "ajustes" ? <span className="quando">Ajuste pedido</span>
          : p.status === "aprovada" && !d && FILA_EM_ESPERA.ativa ? <span className="quando">Em espera</span>
          : APROVADO.includes(p.status) && d ? <span className="quando">{diaSemana(d)} {data(d)}<small>{p.status === "publicada" ? "Publicada" : `${p.horario ?? "19:00"}${p.status === "agendada" ? " · agendada" : ""}`}</small></span>
          : guardadas ? <span className="quando">{STATUS_PECA[p.status]}</span> : null}
        {fmt(p) ? <span className="tipo">{fmt(p)}</span> : null}
        {rep.length ? <span className="rep" title={`Foto repetida em: ${rep.map((id) => ws.pecas.find((x) => x.id === id)?.titulo).join(", ")}`}>Foto repetida</span> : null}
        <span className="titulo">{p.titulo}</span>
      </Link>
    );
  };

  return (
    <>
      <Head eyebrow="Conteúdo" title="Biblioteca"
        lead={guardadas ? "Peças guardadas: levas antigas (arquivadas) e temas fora do foco do Carnaval (congeladas). Nada foi apagado."
          : aba === "aprovado" ? "O feed como vai ficar no perfil, na ordem em que vai ao ar. Ritmo: 2 a 3 posts por semana (terça, quinta e sábado, 19h)."
          : "Peças esperando a decisão do Alexis. Para aprovar uma de cada vez, use a página Aprovação."} />

      {guardadas ? <p style={{ marginTop: -8 }}><Link href={`${base}/biblioteca`} style={{ color: "var(--palha)", fontWeight: 600 }}>← Voltar para a Biblioteca</Link></p> : (
        <nav className="abas" aria-label="Situação">
          <Link href={`${base}/biblioteca`} aria-current={aba === "aprovacao" ? "true" : undefined}>Em aprovação <span>{emAprovacao.length}</span></Link>
          <Link href={`${base}/biblioteca?aba=aprovado`} aria-current={aba === "aprovado" ? "true" : undefined}>Aprovado <span>{aprovado.length}</span></Link>
        </nav>
      )}

      {!lista.length ? (
        <div className="empty"><b>{aba === "aprovado" ? "Nenhum post aprovado ainda" : "Nada esperando aprovação"}</b>{aba === "aprovado" ? "Quando o Alexis aprovar, o post aparece aqui com o dia em que vai ao ar." : "Peças novas aparecem aqui assim que ficam prontas."}</div>
      ) : aba === "aprovado" && !guardadas ? (
        <div className="bib">
          <div className="feed">{lista.map((p) => <Post key={p.id} p={p} />)}</div>
          <aside className="card">
            <h3 style={{ margin: 0 }}>Próximos posts</h3>
            {semanas.size ? [...semanas].map(([seg, ps]) => (
              <div key={seg}>
                <div className="semana-rot">Semana de {data(seg)} · {ps.length} {ps.length === 1 ? "post" : "posts"}</div>
                <div className="fila-lista">
                  {ps.map((p) => (
                    <Link key={p.id} href={`${base}/biblioteca/${p.id}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={capa(p)} alt="" loading="lazy" />
                      <div><b>{p.titulo}</b><small>{diaSemana(quando(p)!)} {data(quando(p)!)}, {p.horario ?? "19:00"}</small></div>
                    </Link>
                  ))}
                </div>
              </div>
            )) : FILA_EM_ESPERA.ativa ? <p className="note"><b>Fila em espera.</b> {FILA_EM_ESPERA.motivo} Os aprovados ganham data quando a fila voltar a andar.</p> : <p className="note">Nenhum post com data marcada.</p>}
            <p className="note" style={{ marginTop: 14 }}>As datas são revistas todo dia: se um dia passa sem o post sair, ele vai para a próxima data livre.</p>
          </aside>
        </div>
      ) : (
        <div className="feed" style={{ maxWidth: 980, gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))" }}>{lista.map((p) => <Post key={p.id} p={p} />)}</div>
      )}

      {!guardadas && nGuardadas ? <p className="note" style={{ marginTop: 22 }}><Link href={`${base}/biblioteca?ver=guardadas`} style={{ color: "var(--mudo)" }}>Ver peças guardadas ({nGuardadas})</Link></p> : null}
    </>
  );
}
