import Link from "next/link";
import type { Peca } from "@/lib/types";
import { STATUS_PECA, REDE, data } from "@/lib/format";

export function capa(p: Peca) {
  const v = p.arquivos.find((a) => a.tipo === "video");
  if (v?.poster) return v.poster;
  return p.arquivos.find((a) => a.tipo === "imagem")?.src ?? "";
}

export default function Tile({ p, base }: { p: Peca; base: string }) {
  const imgs = p.arquivos.filter((a) => a.tipo === "imagem").length;
  return (
    <Link className="tile" href={`${base}/biblioteca/${p.id}`}>
      <div className="thumb">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={capa(p)} alt="" loading="lazy" />
        <span className="fmt">{p.formato === "reel" ? "▶ Reel" : p.formato === "documento" ? "PDF" : p.formato === "story" ? "Story" : p.formato === "imagem" ? "Post" : "Carrossel"}</span>
        {imgs > 1 ? <span className="count">1/{imgs}</span> : null}
      </div>
      <div className="body">
        <b>{p.titulo}</b>
        <div className="meta">
          <span className={`tag ${p.rede}`}>{REDE[p.rede]}</span>
          <span>{p.evento}</span>
          {p.dataSugerida ? <span>· {data(p.dataSugerida)}</span> : null}
        </div>
        <div><span className={`pill ${p.status}`}>{STATUS_PECA[p.status]}</span></div>
      </div>
    </Link>
  );
}
