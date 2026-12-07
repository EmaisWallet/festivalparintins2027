import Link from "next/link";
import Head from "@/components/Head";
import { getWorkspace } from "@/lib/store";
import { data, num } from "@/lib/format";

export const metadata = { title: "Mercado e pesquisas" };

const SEG = { camarote: "Camarotes", rp: "RP e promoters", hospitality: "Hospitality global", incentivo: "Incentivo" } as const;
const PESQ = { concluida: "Concluída", parcial: "Parcial", planejada: "Planejada" } as const;
const TEMA = { comprador: "O comprador corporativo", instagram: "Instagram em 2026", linkedin: "LinkedIn em 2026", segmento: "Segmento" } as const;

// Traços de comunicação observados no benchmark (leitura qualitativa do doc de estratégia).
const TRACOS = ["Marca e patrocínio", "Celebridade", "Frase-conceito", "Jornada do convidado", "Pessoa como rosto", "Resultado e números", "Relatório pós-evento"];
const MAPA: Record<string, string[]> = {
  r1: ["Marca e patrocínio"],
  r2: ["Celebridade", "Marca e patrocínio"],
  r3: ["Frase-conceito", "Celebridade"],
  r4: ["Jornada do convidado"],
  r5: ["Pessoa como rosto"],
  r6: ["Pessoa como rosto", "Celebridade"],
  r7: ["Relatório pós-evento"],
  r8: ["Resultado e números"],
};

export default async function Mercado({ params, searchParams }: { params: Promise<{ ws: string }>; searchParams: Promise<{ seg?: string }> }) {
  const { ws: slug } = await params;
  const { seg } = await searchParams;
  const ws = await getWorkspace(slug);
  const base = `/w/${slug}/mercado`;
  const refs = ws.referencias.filter((r) => !seg || r.segmento === seg);

  return (
    <>
      <Head eyebrow="Inteligência" title="Mercado e pesquisas" lead="Quem disputa a atenção do comprador de experiências, como cada um se comunica, e o que os dados dizem sobre o que funciona em cada rede." />

      <div className="card" style={{ background: "var(--noite)", color: "#efe9dc", border: 0, marginBottom: 22 }}>
        <p className="eyebrow" style={{ color: "var(--palha-claro)" }}>Leitura do segmento</p>
        <p style={{ font: "400 26px/1.25 var(--serif)", margin: "0 0 8px", maxWidth: "48ch" }}>
          Os grandes camarotes vendem marca, line-up e celebridade. Quase ninguém vende o anfitrião.
        </p>
        <p style={{ margin: 0, color: "#bdb6a6", maxWidth: "70ch" }}>Esse é o espaço do Francês: uma pessoa reconhecível que cuida do convidado corporativo do convite ao pós-evento.</p>
      </div>

      <div className="card flush">
        <div style={{ padding: "18px 20px 4px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
          <div><h2>Referências mapeadas</h2><p className="sub">Seguidores e frequência ficam vazios até a medição pela ferramenta de métricas.</p></div>
          <div className="filters" style={{ margin: 0 }}>
            <Link className="chip" href={base} aria-current={!seg ? "true" : undefined}>Todas <span>{ws.referencias.length}</span></Link>
            {Object.entries(SEG).map(([k, l]) => (
              <Link key={k} className="chip" href={`${base}?seg=${k}`} aria-current={seg === k ? "true" : undefined}>{l} <span>{ws.referencias.filter((r) => r.segmento === k).length}</span></Link>
            ))}
          </div>
        </div>
        <div className="scroll-x">
          <table className="t">
            <thead><tr><th>Referência</th><th>Como se comunica</th><th>Lição para o Francês</th><th>Seguidores</th><th>Frequência</th></tr></thead>
            <tbody>
              {refs.map((r) => (
                <tr key={r.id}>
                  <td style={{ minWidth: 170 }}><b>{r.nome}</b><div className="note">{r.tipo}</div></td>
                  <td style={{ minWidth: 240 }}>{r.comunicacao}</td>
                  <td style={{ minWidth: 220 }}>{r.licao}</td>
                  <td className="muted">{r.seguidores ? num(r.seguidores) : "a medir"}</td>
                  <td className="muted">{r.frequencia ?? "a medir"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card flush section">
        <div style={{ padding: "18px 20px 4px" }}>
          <h2>Mapa de padrões de comunicação</h2>
          <p className="sub">Leitura qualitativa do benchmark de 4 dez 2026. Próximo passo: validar contando os últimos 30 posts de cada perfil.</p>
        </div>
        <div className="scroll-x">
          <table className="t">
            <thead><tr><th></th>{TRACOS.map((t) => <th key={t} style={{ textAlign: "center", minWidth: 96 }}>{t}</th>)}</tr></thead>
            <tbody>
              {ws.referencias.map((r) => (
                <tr key={r.id}>
                  <td style={{ fontWeight: 600, minWidth: 170 }}>{r.nome}</td>
                  {TRACOS.map((t) => <td key={t} style={{ textAlign: "center", color: "var(--palha)", fontSize: 18 }}>{MAPA[r.id]?.includes(t) ? "●" : <span style={{ color: "rgba(21,23,29,.15)" }}>·</span>}</td>)}
                </tr>
              ))}
              <tr style={{ background: "#fbf3df" }}>
                <td style={{ fontWeight: 700 }}>Experiências do Francês (proposta)</td>
                {TRACOS.map((t) => <td key={t} style={{ textAlign: "center", color: "var(--noite)", fontSize: 18 }}>{["Pessoa como rosto", "Jornada do convidado", "Resultado e números", "Relatório pós-evento", "Frase-conceito"].includes(t) ? "●" : <span style={{ color: "rgba(21,23,29,.15)" }}>·</span>}</td>)}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid g3 section">
        {(["comprador", "instagram", "linkedin"] as const).map((tema) => (
          <div key={tema} className="card">
            <h2>{TEMA[tema]}</h2>
            <ul className="list" style={{ marginTop: 8 }}>
              {ws.achados.filter((a) => a.tema === tema).map((a, i) => (
                <li key={i} style={{ display: "block" }}>{a.texto}<div className="note">Fonte: {a.fonte}</div></li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="card flush section">
        <div style={{ padding: "18px 20px 4px" }}><h2>Registro de pesquisas</h2><p className="sub">Cada pesquisa feita ou planejada para a vertical, com o que saiu dela.</p></div>
        <table className="t">
          <tbody>
            {ws.pesquisas.map((p) => (
              <tr key={p.id}>
                <td style={{ width: 110 }} className="muted">{data(p.data, true)}</td>
                <td><b>{p.titulo}</b><div className="note">{p.resumo}</div>{p.link ? <a href={p.link} target="_blank" rel="noreferrer" className="note" style={{ color: "var(--palha)", fontWeight: 600 }}>Abrir documento →</a> : null}</td>
                <td style={{ width: 120 }}><span className={`pill ${p.status}`}>{PESQ[p.status]}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
