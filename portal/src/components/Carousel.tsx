"use client";
import { useRef, useState } from "react";

export default function Carousel({ imgs }: { imgs: { src: string; rotulo?: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const go = (d: number) => ref.current?.scrollBy({ left: ref.current.clientWidth * d, behavior: "smooth" });
  return (
    <div>
      <div className="rail" ref={ref} onScroll={(e) => setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {imgs.map((m, k) => <img key={k} src={m.src} alt={m.rotulo ?? ""} loading={k ? "lazy" : "eager"} />)}
      </div>
      <div className="rail-ctl">
        <button aria-label="Anterior" onClick={() => go(-1)}>‹</button>
        <div className="dots">{imgs.map((_, k) => <i key={k} className={k === i ? "on" : ""} />)}</div>
        <span>{i + 1} / {imgs.length}</span>
        <button aria-label="Próxima" onClick={() => go(1)}>›</button>
      </div>
    </div>
  );
}
