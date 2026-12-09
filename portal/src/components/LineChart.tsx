import { compacto, data } from "@/lib/format";

// Gráfico de linha simples em SVG. Só desenha os pontos que recebe.
export default function LineChart({ pontos, cor = "var(--tinta)", tracejado = false, h = 220 }: {
  pontos: { x: string; y: number }[]; cor?: string; tracejado?: boolean; h?: number;
}) {
  const W = 640, H = h, P = { l: 52, r: 16, t: 16, b: 28 };
  if (!pontos.length) return null;
  const ys = pontos.map((p) => p.y);
  let min = Math.min(...ys), max = Math.max(...ys);
  if (min === max) { min = min * 0.9; max = max * 1.1; }
  const pad = (max - min) * 0.1; min = Math.max(0, min - pad); max += pad;
  const sx = (i: number) => P.l + (pontos.length === 1 ? (W - P.l - P.r) / 2 : (i * (W - P.l - P.r)) / (pontos.length - 1));
  const sy = (v: number) => P.t + (1 - (v - min) / (max - min)) * (H - P.t - P.b);
  const ticks = [0, 0.5, 1].map((t) => min + t * (max - min));
  const d = pontos.map((p, i) => `${i ? "L" : "M"}${sx(i).toFixed(1)},${sy(p.y).toFixed(1)}`).join(" ");
  return (
    <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Evolução de seguidores">
      {ticks.map((t, i) => (
        <g key={i}>
          <line x1={P.l} x2={W - P.r} y1={sy(t)} y2={sy(t)} stroke="rgba(21,23,29,.08)" />
          <text x={P.l - 8} y={sy(t) + 4} textAnchor="end">{compacto(Math.round(t))}</text>
        </g>
      ))}
      {pontos.length > 1 ? <path d={d} fill="none" stroke={cor} strokeWidth={2} strokeDasharray={tracejado ? "5 5" : undefined} /> : null}
      {pontos.map((p, i) => (
        <g key={i}>
          <circle cx={sx(i)} cy={sy(p.y)} r={pontos.length === 1 ? 5 : 3} fill={cor} />
          {(i === 0 || i === pontos.length - 1 || pontos.length < 8) ? <text x={sx(i)} y={H - 8} textAnchor="middle">{data(p.x)}</text> : null}
        </g>
      ))}
    </svg>
  );
}
