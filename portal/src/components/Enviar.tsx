"use client";
import { useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";

// Botão de enviar com resposta na hora: "Salvando…" enquanto o servidor grava e "Salvo ✓" quando termina.
// Pedido do Leonardo (17/12/2026): ao salvar, o Bastidor tem de reagir, sem precisar dar F5.
export default function Enviar({ children, className = "btn", ok = "Salvo ✓", enviando = "Salvando…", style, title, disabled }: {
  children: React.ReactNode; className?: string; ok?: string; enviando?: string; style?: React.CSSProperties; title?: string; disabled?: boolean;
}) {
  const { pending } = useFormStatus();
  const [feito, setFeito] = useState(false);
  const antes = useRef(false);
  useEffect(() => {
    if (antes.current && !pending) {
      setFeito(true);
      const t = setTimeout(() => setFeito(false), 2600);
      antes.current = pending;
      return () => clearTimeout(t);
    }
    antes.current = pending;
  }, [pending]);
  return (
    <>
      <button className={`${className}${pending ? " enviando" : ""}${feito ? " feito" : ""}`} style={style} title={title} disabled={disabled || pending} aria-busy={pending || undefined}>
        {pending ? <><span className="giro" aria-hidden="true" />{enviando}</> : feito ? ok : children}
      </button>
      <span className="sr-only" role="status" aria-live="polite">{feito ? ok : ""}</span>
    </>
  );
}
