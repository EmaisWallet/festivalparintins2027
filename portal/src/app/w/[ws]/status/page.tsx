import Link from "next/link";
import { guardada } from "@/lib/agenda";
import Head from "@/components/Head";
import { getWorkspace } from "@/lib/store";
import { data, dataHora } from "@/lib/format";

export const metadata = { title: "Status semanal" };
type SP = Promise<Record<string, string | undefined>>;

const DIA = 86400000;
const iso = (d: Date) => d.toISOString().slice(0, 10);
// Segunda-feira da semana de uma data (fuso de Brasília).
function segunda(ref: Date) {
  const br = new Date(ref.getTime() - 3 * 3600000);
  const d = new Date(Date.UTC(br.getUTCFullYear(), br.getUTCMonth(), br.getUTCDate()));
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d;
}

// Status da semana, montado só com o que está registrado no Bastidor.
// O que não andou conta como "aguardando aprovação do Francês" (regra do Leonardo).
export default async function Status({ params, searchParams }: { params: Promise<{ ws: string }>; searchParams: SP }) {
  const { ws: slug } = await params;
  const sp = await searchParams;
  const ws = await getWorkspace(slug);
  const base = `/w/${slug}`;
  const ini = /^\d{4}-\d{2}-\d{2}$/.test(sp.semana ?? "") ? segunda(new Date(`${sp.semana}T12:00:00Z`)) : segunda(new Date());
  const fim = new Date(ini.getTime() + 7 * DIA);
  // Meia-noite em Brasília = 03:00 UTC.
  const dentro = (em: string) => { const t = Date.parse(em); return t >= ini.getTime() + 3 * 3600000 && t < fim.getTime() + 3 * 3600000; };

  const feitos = ws.pecas
    .flatMap((p) => p.historico.filter((h) => dentro(h.em)).map((h) => ({ ...h, peca: p })))
    .sort((a, b) => a.em.localeCompare(b.em));
  const aguardando = ws.pecas.filter((p) => p.status === "em-aprovacao").sort((a, b) => (a.dataSugerida ?? "9").localeCompare(b.dataSugerida ?? "9"));
  const ajustes = ws.pecas.filter((p) => p.status === "ajustes");
  const proximas = ws.pecas
    .filter((p) => !guardada(p) && p.dataSugerida && p.dataSugerida >= iso(fim) && p.dataSugerida < iso(new Date(fim.getTime() + 7 * DIA)))
    .sort((a, b) => a.dataSugerida!.localeCompare(b.dataSugerida!));
  const pend = ws.pendencias.filter((x) => !x.feito);
  const ant = iso(new Date(ini.getTime() - 7 * DIA)), prox = iso(fim);
  const ultimo = iso(new Date(fim.getTime() - DIA));

  return (
    <>
      <Head eyebrow="Conteúdo" title="Status semanal" lead={`Semana de ${data(iso(ini), true)} a ${data(ultimo, true)}, só com o que está registrado aqui.`}>
        <Link className="btn sm" href={`${base}/status?semana=${ant}`}>← Semana anterior</Link>
        <Link className="btn sm" href={`${base}/status?semana=${prox}`}>Próxima →</Link>
      </Head>

      <div className="grid g2 status-sem">
        <div className="card">
          <h2>Feito na semana</h2>
          {feitos.length ? (
            <ul className="timeline" style={{ marginTop: 10 }}>{feitos.map((f, k) => (
              <li key={k}><b>{f.acao}</b> · <Link href={`${base}/biblioteca/${f.peca.id}`}>{f.peca.titulo}</Link> · {f.por}<div><time>{dataHora(f.em)}</time></div>{f.nota ? <div className="note">{f.nota}</div> : null}</li>
            ))}</ul>
          ) : <p className="note">Nada registrado nesta semana.</p>}
        </div>

        <div className="card">
          <h2>Aguardando aprovação do Francês</h2>
          <p className="sub">{aguardando.length} {aguardando.length === 1 ? "peça" : "peças"}. O que não andou fica aqui até haver decisão.</p>
          {aguardando.length ? <ul className="list">{aguardando.map((p) => (
            <li key={p.id}><Link href={`${base}/biblioteca/${p.id}`} style={{ flex: 1, fontWeight: 600 }}>{p.titulo}</Link><span className="note">{p.dataSugerida ? data(p.dataSugerida, true) : "sem data"}</span></li>
          ))}</ul> : null}
          {aguardando.length ? <Link className="btn sm" href={`${base}/aprovacao`} style={{ marginTop: 12 }}>Abrir a caixa de aprovação</Link> : null}
        </div>

        <div className="card">
          <h2>Ajustes em aberto</h2>
          {ajustes.length ? <ul className="list">{ajustes.map((p) => <li key={p.id}><Link href={`${base}/biblioteca/${p.id}`} style={{ fontWeight: 600 }}>{p.titulo}</Link></li>)}</ul> : <p className="note">Nenhum.</p>}
          <h2 style={{ marginTop: 20 }}>Previstas para a semana seguinte</h2>
          {proximas.length ? <ul className="list">{proximas.map((p) => (
            <li key={p.id}><Link href={`${base}/biblioteca/${p.id}`} style={{ flex: 1, fontWeight: 600 }}>{p.titulo}</Link><span className="note">{data(p.dataSugerida!, true)}</span></li>
          ))}</ul> : <p className="note">Nenhuma peça com data na semana seguinte.</p>}
        </div>

        <div className="card">
          <h2>Pendências do projeto</h2>
          {pend.length ? <ul className="list">{pend.map((x, k) => <li key={k}><span style={{ flex: 1 }}>{x.texto}</span><span className="note">{x.dono}</span></li>)}</ul> : <p className="note">Nenhuma pendência aberta.</p>}
        </div>
      </div>
    </>
  );
}
