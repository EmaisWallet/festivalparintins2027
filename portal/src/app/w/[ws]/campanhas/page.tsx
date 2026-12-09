import Link from "next/link";
import Head from "@/components/Head";
import { capa } from "@/components/Tile";
import { getWorkspace } from "@/lib/store";
import { REDE, STATUS_PECA } from "@/lib/format";

export const metadata = { title: "Campanhas e ads" };
const ST = { rascunho: "Rascunho", pronta: "Pronta", "no-ar": "No ar", encerrada: "Encerrada" } as const;

const PRONTIDAO = [
  { item: "@experiencesdofrances como conta profissional, ligado a uma Página do Facebook", ok: false },
  { item: "Gerenciador de Anúncios da Meta com forma de pagamento", ok: false },
  { item: "Página da empresa no LinkedIn + Campaign Manager", ok: false },
  { item: "Pixel da Meta e Insight Tag do LinkedIn no site", ok: false },
  { item: "Verba mensal definida", ok: false },
  { item: "Autorização por escrito para imagem de convidados e nomes de empresas", ok: false },
];

// Janelas do ano (meses 0 = dez/2026 ... 7 = jul/2027)
const MESES = ["dez", "jan", "fev", "mar", "abr", "mai", "jun", "jul"];
const JANELAS = [
  { nome: "Carnaval · Sapucaí", de: 0, ate: 1.9, cor: "#8b2f6b", pico: [1, 1.9] },
  { nome: "Parintins", de: 3, ate: 6.9, cor: "#1f5a9a", pico: [4, 5.9] },
];

export default async function Campanhas({ params }: { params: Promise<{ ws: string }> }) {
  const { ws: slug } = await params;
  const ws = await getWorkspace(slug);
  const base = `/w/${slug}`;
  const comChamada = ws.pecas.filter((p) => /whatsapp|fale com o francês/i.test(p.legenda));

  return (
    <>
      <Head eyebrow="Mídia paga" title="Campanhas e ads" lead="Posts turbinados e campanhas pagas no Instagram e no LinkedIn. Impulsionar só o que já provou valor no orgânico." />

      <div className="grid g4">
        <div className="card kpi"><div className="lbl">Campanhas planejadas</div><div className="val">{ws.campanhas.length}</div><div className="det">Todas em rascunho</div></div>
        <div className="card kpi"><div className="lbl">Verba</div><div className="val vazio">—</div><div className="det">A definir pelo Leonardo</div></div>
        <div className="card kpi"><div className="lbl">Custo por conversa no WhatsApp</div><div className="val vazio">—</div><div className="det">Métrica principal · sem campanha no ar</div></div>
        <div className="card kpi"><div className="lbl">Contas de anúncio</div><div className="val vazio">0 de 2</div><div className="det">Meta e LinkedIn não conectadas</div></div>
      </div>

      <div className="card section">
        <div className="card-head"><h2>Janelas de impulsionamento</h2><span className="note">dez 2026 a jul 2027</span></div>
        <div style={{ display: "grid", gridTemplateColumns: `140px repeat(${MESES.length}, 1fr)`, gap: "8px 0", alignItems: "center", fontSize: 13 }}>
          <div />{MESES.map((m) => <div key={m} className="note" style={{ textAlign: "center" }}>{m}</div>)}
          {JANELAS.map((j) => (
            <div key={j.nome} style={{ display: "contents" }}>
              <div style={{ fontWeight: 600 }}>{j.nome}</div>
              <div style={{ gridColumn: `2 / span ${MESES.length}`, position: "relative", height: 26, background: "rgba(21,23,29,.04)", borderRadius: 6 }}>
                <div style={{ position: "absolute", left: `${(j.de / MESES.length) * 100}%`, width: `${((j.ate - j.de) / MESES.length) * 100}%`, top: 0, bottom: 0, background: j.cor, opacity: .25, borderRadius: 6 }} />
                <div title="Pico" style={{ position: "absolute", left: `${(j.pico[0] / MESES.length) * 100}%`, width: `${((j.pico[1] - j.pico[0]) / MESES.length) * 100}%`, top: 0, bottom: 0, background: j.cor, borderRadius: 6 }} />
              </div>
            </div>
          ))}
        </div>
        <p className="note" style={{ marginTop: 10 }}>Faixa clara: janela de venda. Faixa forte: pico. Carnaval de meados de dezembro ao fim de janeiro; Parintins de março a junho, com pico em abril e maio.</p>
      </div>

      <div className="section">
        <div className="card-head"><h2>Campanhas</h2></div>
        <div className="grid g2">
          {ws.campanhas.map((c) => (
            <div key={c.id} className="card">
              <div className="card-head" style={{ marginBottom: 8 }}>
                <div><span className="tag">{c.rede}</span><h2 style={{ marginTop: 8, fontSize: 22 }}>{c.objetivo}</h2></div>
                <span className={`pill ${c.status}`}>{ST[c.status]}</span>
              </div>
              <table className="t" style={{ fontSize: 13.5 }}>
                <tbody>
                  <tr><td className="muted" style={{ width: 90, paddingLeft: 0 }}>Formato</td><td>{c.formato}</td></tr>
                  <tr><td className="muted" style={{ paddingLeft: 0 }}>Público</td><td>{c.publico}</td></tr>
                  <tr><td className="muted" style={{ paddingLeft: 0 }}>Métrica</td><td>{c.metrica}</td></tr>
                  <tr><td className="muted" style={{ paddingLeft: 0 }}>Janela</td><td>{c.janela}</td></tr>
                  <tr><td className="muted" style={{ paddingLeft: 0 }}>Verba</td><td className="muted">{c.verba ? c.verba : "A definir"}</td></tr>
                </tbody>
              </table>
            </div>
          ))}
        </div>
      </div>

      <div className="grid g3 section">
        <div className="card span2">
          <div className="card-head"><h2>Posts candidatos a turbinar</h2></div>
          <p className="sub">Regra: nas primeiras 48 h de cada post, os que mais tiverem salvamentos e envios ganham verba. Enquanto nada foi publicado, aparecem aqui as peças com chamada comercial, elegíveis assim que forem ao ar.</p>
          <ul className="list">
            {comChamada.map((p) => (
              <li key={p.id} style={{ alignItems: "center" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={capa(p)} alt="" style={{ width: 44, height: 55, objectFit: "cover", borderRadius: 6 }} />
                <div style={{ flex: 1 }}>
                  <Link href={`${base}/biblioteca/${p.id}`} style={{ fontWeight: 600 }}>{p.titulo}</Link>
                  <div className="note"><span className={`tag ${p.rede}`}>{REDE[p.rede]}</span> {STATUS_PECA[p.status]} · salvamentos e envios: sem dados</div>
                </div>
                <button className="btn sm" disabled title="Disponível quando a conta de anúncios estiver conectada">Turbinar</button>
              </li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h2>Para ligar a mídia paga</h2>
          <ul className="list" style={{ marginTop: 8 }}>
            {PRONTIDAO.map((p) => (
              <li key={p.item}><span className={`pill ${p.ok ? "ok" : "pend"}`} style={{ flex: "none" }}>{p.ok ? "Ok" : "Falta"}</span><span style={{ fontSize: 14 }}>{p.item}</span></li>
            ))}
          </ul>
          <p className="note" style={{ marginTop: 12 }}>Teste inicial sugerido: 7 dias, dois criativos com verba igual, mantém o vencedor.</p>
        </div>
      </div>
    </>
  );
}
