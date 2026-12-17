import Link from "next/link";
import Head from "@/components/Head";
import { getWorkspace, currentUser, podeEditar, podeAprovar } from "@/lib/store";
import { novaPauta, aprovarPauta } from "@/app/actions";
import { data, REDE } from "@/lib/format";
import Enviar from "@/components/Enviar";

export const metadata = { title: "Criação" };

const FLUXO = [
  { t: "Radar", d: "Todo dia, 7h: notícias de Carnaval, Parintins, incentivo e hospitality; 3 ganchos do dia.", st: "Desenhado" },
  { t: "Pauta", d: "Toda sexta: semana seguinte no calendário, com roteiro de cada Reel.", st: "Rodando à mão" },
  { t: "Produção", d: "Legendas PT/EN, lâminas no modelo da marca, motion com narração, PDFs.", st: "Ativo" },
  { t: "Aprovação", d: "Cada peça passa por aprovar ou pedir ajuste, com histórico.", st: "Ativo" },
  { t: "Publicação", d: "Agenda no melhor horário de cada rede; Alexis aceita o collab.", st: "Falta conta" },
  { t: "Medição", d: "Toda segunda: alcance, salvamentos, envios, seguidores, conversas.", st: "Falta conta" },
];

const MODELOS = [
  { nome: "Foto e legenda", spec: "PNG 1080×1350 · curiosidade do evento", arq: "modelos-v3/calendario.js", img: "/midia/pecas/v3/m3-monaco-grampo.jpg" },
  { nome: "Bilhete do Alexis", spec: "PNG 1080×1350 · frase ou hospitalidade", arq: "modelos-v3/calendario.js", img: "/midia/pecas/v3/m3-kwati.jpg" },
  { nome: "Moldura com contato", spec: "PNG 1080×1350 · fecho do carrossel", arq: "modelos-v3/calendario.js", img: "/midia/pecas/v3/c3-sapucai-04.jpg" },
  { nome: "Documento do LinkedIn", spec: "PDF de 6 a 10 páginas", arq: "slides.js (saída PDF)", img: "/midia/pecas/rio-01.jpg" },
];

const FOTOS: { f: string; um?: boolean }[] = [
  { f: "p-boi-garantido" }, { f: "p-capa" }, { f: "p-caprichoso" }, { f: "p-garantido-arena" }, { f: "p-tribo" },
  { f: "p-rio-amazonas" }, { f: "p-levantador", um: true }, { f: "p-rosto", um: true },
  { f: "r-ala-musicos" }, { f: "r-avenida" }, { f: "r-bateria" }, { f: "r-bateria-amarela" }, { f: "r-bateria-laranja" },
  { f: "r-apoteose", um: true }, { f: "r-destaque", um: true },
];

export default async function Criacao({ params }: { params: Promise<{ ws: string }> }) {
  const { ws: slug } = await params;
  const ws = await getWorkspace(slug);
  const u = await currentUser(ws);
  const base = `/w/${slug}`;
  const backlog = ws.pautas.filter((p) => !p.pecaId).sort((a, b) => (a.data ?? "9").localeCompare(b.data ?? "9"));

  return (
    <>
      <Head eyebrow="Conteúdo" title="Criação" lead="Da pauta à peça pronta: o fluxo do agente de conteúdo, os modelos da marca, o banco de fotos e as pautas na fila." />

      <div className="flow">
        {FLUXO.map((s) => (
          <div key={s.t} className="step">
            <b>{s.t}</b><p>{s.d}</p>
            <span className={`pill ${s.st === "Ativo" ? "ok" : s.st === "Falta conta" ? "pend" : "planejada"}`}>{s.st}</span>
          </div>
        ))}
      </div>

      <div className="grid g3 section">
        <div className="card span2">
          <div className="card-head"><h2>Pautas na fila</h2><span className="note">{backlog.length} sem peça ainda</span></div>
          <p className="sub">Aprove a pauta e o agente de conteúdo produz a arte na rodada diária. A peça pronta aparece na Aprovação.</p>
          <table className="t">
            <tbody>
              {backlog.map((p) => (
                <tr key={p.id}>
                  <td style={{ width: 90 }} className="muted">{p.data ? data(p.data) : "sem data"}</td>
                  <td><b style={{ fontWeight: 600 }}>{p.titulo}</b>{p.pilar ? <div className="note">{p.pilar}</div> : null}</td>
                  <td style={{ width: 100 }}><span className={`tag ${p.rede}`}>{REDE[p.rede]}</span></td>
                  <td style={{ width: 190, textAlign: "right" }}>
                    {p.aprovadaEm ? (
                      <span className="pill ok" title={`Aprovada por ${p.aprovadaPor ?? "—"}. O agente de conteúdo produz a arte na próxima rodada diária e manda a peça para a Aprovação.`}>Pauta aprovada</span>
                    ) : podeAprovar(u) ? (
                      <form action={aprovarPauta}>
                        <input type="hidden" name="ws" value={slug} /><input type="hidden" name="id" value={p.id} />
                        <Enviar className="btn ok sm" ok="Aprovada ✓" enviando="Aprovando…">Aprovar pauta</Enviar>
                      </form>
                    ) : <span className="note">Aguardando aprovação</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card">
          <h2>Nova pauta</h2>
          <p className="sub">Entra no calendário e na fila do agente.</p>
          {podeEditar(u) ? (
            <form action={novaPauta} style={{ display: "grid", gap: 10 }}>
              <input type="hidden" name="ws" value={slug} />
              <div><label className="f">Título</label><input type="text" name="titulo" required placeholder="Ex.: Reel do Alexis na Kwati" /></div>
              <div className="form-row">
                <div><label className="f">Rede</label><select name="rede"><option value="instagram">Instagram</option><option value="linkedin">LinkedIn</option></select></div>
                <div><label className="f">Data</label><input type="date" name="data" /></div>
              </div>
              <div><label className="f">Pilar</label><select name="pilar" defaultValue="">
                <option value="">—</option>
                {["O olhar do Francês", "Por dentro da experiência", "Quem viveu", "Cultura dos eventos", "Chamada", "Experiência como resultado", "Casos e relatórios pós-evento", "Opinião do Alexis", "Mercado de eventos", "Bastidor profissional"].map((p) => <option key={p}>{p}</option>)}
              </select></div>
              <Enviar className="btn pri">Adicionar pauta</Enviar>
            </form>
          ) : <p className="note">Seu papel só permite leitura.</p>}
        </div>
      </div>

      <div className="section">
        <div className="card-head"><h2>Modelos da marca</h2><span className="note">Geradores guardados em social/modelos na pasta do projeto</span></div>
        <div className="grid g3">
          {MODELOS.map((m) => (
            <div key={m.nome} className="card flush">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.img} alt="" style={{ width: "100%", aspectRatio: "16/10", objectFit: "cover" }} />
              <div style={{ padding: "14px 18px 18px" }}><h3>{m.nome}</h3><div className="note">{m.spec}</div><div className="note">Gerador: <code>{m.arq}</code></div></div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid g3 section">
        <div className="card span2">
          <div className="card-head"><h2>Banco de fotos</h2><span className="note">Fotos livres (Agência Brasil / Caravana da Cultura, via Wikimedia Commons)</span></div>
          <div className="files" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))" }}>
            {FOTOS.map((x) => (
              <div key={x.f} className="file" style={{ position: "relative" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <div className="fth" style={{ aspectRatio: "1" }}><img src={`/midia/fotos/${x.f}.jpg`} alt="" loading="lazy" style={{ opacity: x.um ? .55 : 1 }} /></div>
                <div style={{ color: x.um ? "var(--aj)" : undefined }}>{x.um ? "1 pessoa só" : x.f.replace(/^[pr]-/, "").replace(/-/g, " ")}</div>
              </div>
            ))}
          </div>
          <p className="note" style={{ marginTop: 10 }}>Fotos com uma pessoa só ficam marcadas: não entram em peça de desfile nem em anúncio pago. Fotos originais do Alexis entram aqui quando ele liberar.</p>
        </div>
        <div className="card">
          <h2>Regras da marca</h2>
          <ul className="list" style={{ marginTop: 8 }}>
            {ws.regras.map((r) => <li key={r} style={{ fontSize: 14 }}>{r}</li>)}
          </ul>
          <p className="note" style={{ marginTop: 10 }}>Valem para toda peça gerada. <Link href={`${base}/configuracoes`} style={{ color: "var(--palha)" }}>Ver configurações</Link></p>
        </div>
      </div>
    </>
  );
}
