import Link from "next/link";
import { notFound } from "next/navigation";
import Head from "@/components/Head";
import { getWorkspace, currentUser, ehAdmin } from "@/lib/store";
import { ajustesDe, SITUACAO, type SituacaoAjuste } from "@/lib/ajustes";
import { registrarAjusteAplicado, reabrirAjuste } from "@/app/actions";
import { STATUS_PECA, REDE, dataHora } from "@/lib/format";
import Enviar from "@/components/Enviar";

export const metadata = { title: "Ajustes pedidos" };
export const dynamic = "force-dynamic";
type SP = Promise<Record<string, string | undefined>>;

const PILL: Record<SituacaoAjuste, string> = { pendente: "ajustes", "a-conferir": "pend", aplicado: "ok" };

// Painel de ajustes (só admin): todo pedido de ajuste já feito e os que chegarem, com o texto
// exatamente como foi escrito, como foi lido e o que mudou na peça.
export default async function Ajustes({ params, searchParams }: { params: Promise<{ ws: string }>; searchParams: SP }) {
  const { ws: slug } = await params;
  const sp = await searchParams;
  const ws = await getWorkspace(slug);
  const u = await currentUser(ws);
  if (!ehAdmin(u)) notFound();
  const base = `/w/${slug}`;
  const todos = ajustesDe(ws);
  const filtro = (["pendente", "a-conferir", "aplicado"] as const).find((x) => x === sp.situacao);
  const lista = filtro ? todos.filter((a) => a.situacao === filtro) : todos;
  const conta = (x: SituacaoAjuste) => todos.filter((a) => a.situacao === x).length;

  return (
    <>
      <Head eyebrow="Conteúdo · só admin" title="Ajustes pedidos"
        lead="Todo pedido de ajuste do Alexis (e de quem aprova), do primeiro ao mais novo. Pedidos novos entram aqui sozinhos. A regra: aplicar o mais perto possível do que foi pedido, corrigindo só o português." />

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 18 }}>
        <Link className="chip" href={`${base}/ajustes`} aria-current={!filtro ? "true" : undefined}>Todos <span>{todos.length}</span></Link>
        {(["pendente", "a-conferir", "aplicado"] as const).map((x) => (
          <Link key={x} className="chip" href={`${base}/ajustes?situacao=${x}`} aria-current={filtro === x ? "true" : undefined}>{SITUACAO[x]} <span>{conta(x)}</span></Link>
        ))}
      </div>

      {!lista.length ? <div className="card"><p className="note">{todos.length ? "Nenhum ajuste nesta situação." : "Nenhum ajuste pedido até agora. Quando o Alexis pedir um, ele aparece aqui."}</p></div> : null}

      <div style={{ display: "grid", gap: 16 }}>
        {lista.map((a) => (
          <article key={a.id} className={`card${a.situacao === "pendente" ? " ajuste-card" : ""}`} id={a.id}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap", alignItems: "baseline" }}>
              <h3 style={{ margin: 0 }}><Link href={`${base}/biblioteca/${a.pecaId}`}>{a.peca}</Link></h3>
              <span className={`pill ${PILL[a.situacao]}`}>{SITUACAO[a.situacao]}</span>
            </div>
            <p className="note" style={{ margin: "4px 0 0" }}>
              {REDE[a.rede]} · {a.evento} · peça {STATUS_PECA[a.statusPeca].toLowerCase()} · pedido por <b>{a.pedidoPor}</b> em <time>{dataHora(a.pedidoEm)}</time>
            </p>
            <div className="ajuste-texto">{a.pedido || "Sem descrição."}</div>

            {a.situacao === "aplicado" ? (
              <div style={{ marginTop: 12 }}>
                {a.interpretacao ? <p style={{ margin: "0 0 6px" }}><b>Como foi lido:</b> {a.interpretacao}</p> : null}
                <p style={{ margin: 0, whiteSpace: "pre-wrap" }}><b>Versão aplicada:</b> {a.versao}</p>
                <p className="note" style={{ margin: "6px 0 0" }}>Aplicado por {a.aplicadoPor} em {a.aplicadoEm ? dataHora(a.aplicadoEm) : "—"}.</p>
              </div>
            ) : null}

            {a.mudancasDepois.length ? (
              <div style={{ marginTop: 12 }}>
                <p className="note" style={{ margin: 0 }}><b>O que mudou na peça depois do pedido:</b></p>
                <ul className="timeline" style={{ marginTop: 6 }}>
                  {a.mudancasDepois.map((m, k) => <li key={k}><b>{m.acao}</b> · {m.por} · <time>{dataHora(m.em)}</time>{m.nota ? <div className="note">{m.nota}</div> : null}</li>)}
                </ul>
              </div>
            ) : null}

            <details style={{ marginTop: 12 }}>
              <summary className={`btn sm${a.situacao === "aplicado" ? "" : " pri"}`}>{a.situacao === "aplicado" ? "Corrigir registro" : "Marcar como aplicado"}</summary>
              <form action={registrarAjusteAplicado} style={{ display: "grid", gap: 8, marginTop: 10 }}>
                <input type="hidden" name="ws" value={slug} /><input type="hidden" name="id" value={a.pecaId} /><input type="hidden" name="ref" value={a.pedidoEm} />
                <label className="note" style={{ margin: 0 }}>Como o pedido foi lido (opcional)</label>
                <textarea name="interpretacao" rows={2} maxLength={2000} defaultValue={a.interpretacao ?? ""} />
                <label className="note" style={{ margin: 0 }}>O que mudou na peça (versão aplicada)</label>
                <textarea name="versao" rows={4} maxLength={4000} required defaultValue={a.versao ?? a.mudancasDepois.map((m) => [m.acao, m.nota].filter(Boolean).join(": ")).join("\n")} />
                <Enviar className="btn pri sm" style={{ justifySelf: "start" }}>Salvar</Enviar>
              </form>
              {a.situacao === "aplicado" ? (
                <form action={reabrirAjuste} style={{ marginTop: 8 }}>
                  <input type="hidden" name="ws" value={slug} /><input type="hidden" name="id" value={a.pecaId} /><input type="hidden" name="ref" value={a.pedidoEm} />
                  <Enviar className="btn sm">Voltar para pendente</Enviar>
                </form>
              ) : null}
            </details>
          </article>
        ))}
      </div>

      <p className="note" style={{ marginTop: 22 }}>
        Leitura sem login (para os agentes do projeto): <code>GET /api/ajustes</code> com o cabeçalho <code>Authorization: Bearer &lt;AJUSTES_API_KEY&gt;</code>. Filtros: <code>?situacao=pendente</code>, <code>?ws={slug}</code>.
      </p>
    </>
  );
}
