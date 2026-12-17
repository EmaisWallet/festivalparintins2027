import Head from "@/components/Head";
import LineChart from "@/components/LineChart";
import { getWorkspace, currentUser, podeEditar } from "@/lib/store";
import { registrarMedicao } from "@/app/actions";
import { compacto, data, num, REDE } from "@/lib/format";
import Enviar from "@/components/Enviar";

export const metadata = { title: "Seguidores" };
const STATUS = { ativo: "Ativo", proposto: "Proposto", "a-criar": "A criar" } as const;

// Curva só para mostrar como o painel vai ficar. Não é dado de nenhum perfil.
const ILUSTRATIVO = Array.from({ length: 12 }, (_, i) => ({ x: `2027-${String(i + 1).padStart(2, "0")}-01`, y: Math.round(1000 * Math.pow(1.32, i)) }));

export default async function Seguidores({ params }: { params: Promise<{ ws: string }> }) {
  const { ws: slug } = await params;
  const ws = await getWorkspace(slug);
  const u = await currentUser(ws);
  const hoje = new Date().toISOString().slice(0, 10);

  return (
    <>
      <Head eyebrow="Inteligência" title="Seguidores" lead="Evolução de cada perfil ao longo do tempo. Só entra número medido, sempre com data e fonte." />

      <div className="banner">
        <span style={{ fontSize: 20 }}>⚡</span>
        {ws.integracoes?.instagram?.length ? (
          <div><b>Instagram conectado.</b> Os seguidores de {ws.integracoes.instagram.map((c) => `@${c.username}`).join(" e ")} entram sozinhos uma vez por dia, pela API oficial (fonte “API do Instagram”). O LinkedIn continua à mão.</div>
        ) : (
          <div><b>Fonte automática pendente.</b> Hoje os números entram à mão. Quando as contas do Instagram forem conectadas em Configurações, o painel passa a se atualizar sozinho todo dia, com alcance, salvos e envios por post.</div>
        )}
      </div>

      <div className="grid g2">
        {ws.perfis.map((p) => {
          const ult = p.medicoes.at(-1);
          const prim = p.medicoes[0];
          const delta = ult && prim && ult !== prim ? ult.seguidores - prim.seguidores : null;
          return (
            <div key={p.id} className="card">
              <div className="card-head" style={{ alignItems: "center" }}>
                <div>
                  <span className={`tag ${p.rede}`}>{REDE[p.rede]}</span> <span className="tag">{p.tipo === "pessoal" ? "Pessoal" : "Marca"}</span>
                  <h2 style={{ marginTop: 8 }}>{p.handle}</h2>
                </div>
                <span className={`pill ${p.status}`}>{STATUS[p.status]}</span>
              </div>
              <div style={{ display: "flex", gap: 28, alignItems: "baseline", marginBottom: 6 }}>
                <div className="kpi"><div className="lbl">Seguidores</div><div className={`val ${ult ? "" : "vazio"}`}>{ult ? compacto(ult.seguidores) : "—"}</div></div>
                {ult?.posts ? <div className="kpi"><div className="lbl">Posts</div><div className="val">{num(ult.posts)}</div></div> : null}
                {delta !== null ? <div className="kpi"><div className="lbl">Desde {data(prim.data)}</div><div className="val">{delta >= 0 ? "+" : ""}{compacto(delta)}</div></div> : null}
              </div>
              {ult ? <p className="note">Última medição: {data(ult.data, true)} · {ult.fonte}</p> : <p className="note">{p.observacao}</p>}
              {p.medicoes.length ? (
                <div style={{ marginTop: 10 }}>
                  <LineChart pontos={p.medicoes.map((m) => ({ x: m.data, y: m.seguidores }))} h={170} />
                  {p.medicoes.length === 1 ? <p className="note">Um ponto só por enquanto: a linha aparece a partir da segunda medição.</p> : null}
                </div>
              ) : null}
              {p.status !== "a-criar" && p.status !== "proposto" && podeEditar(u) ? (
                <details style={{ marginTop: 12 }}>
                  <summary className="btn sm">Registrar medição</summary>
                  <form action={registrarMedicao} className="form-row" style={{ marginTop: 10 }}>
                    <input type="hidden" name="ws" value={slug} /><input type="hidden" name="perfil" value={p.id} />
                    <div><label className="f">Data</label><input type="date" name="data" defaultValue={hoje} required /></div>
                    <div><label className="f">Seguidores</label><input type="number" name="seguidores" min={1} required /></div>
                    <div><label className="f">Fonte</label><input type="text" name="fonte" placeholder="Ex.: print do perfil" /></div>
                    <Enviar className="btn pri">Salvar</Enviar>
                  </form>
                </details>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="grid g3 section">
        <div className="card span2">
          <div className="card-head"><h2>Como o painel vai ficar</h2><span className="ilustr">Ilustrativo</span></div>
          <p className="sub">Curva inventada só para mostrar o desenho do gráfico com histórico. Não representa nenhum perfil nem meta.</p>
          <LineChart pontos={ILUSTRATIVO} cor="#b5afa3" tracejado />
        </div>
        <div className="card">
          <h2>O que vamos medir</h2>
          <p className="sub">Metas do piloto, a calibrar depois da medição do benchmark.</p>
          <ul className="list">
            <li>Conversas de empresas no WhatsApp vindas das redes (métrica principal)</li>
            <li>Envios e salvamentos por post no Instagram</li>
            <li>Engajamento dos documentos no LinkedIn</li>
            <li>Crescimento de seguidores qualificados (decisores) no LinkedIn</li>
          </ul>
        </div>
      </div>
    </>
  );
}
