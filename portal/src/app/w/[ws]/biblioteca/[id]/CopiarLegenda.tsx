"use client";
import { useState } from "react";

// Copia a legenda pronta (com o @ do collab no fim, para não esquecer de marcar).
export default function CopiarLegenda({ texto }: { texto: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button type="button" className="btn sm" onClick={async () => { await navigator.clipboard.writeText(texto); setOk(true); setTimeout(() => setOk(false), 2000); }}>
      {ok ? "Legenda copiada" : "Copiar legenda"}
    </button>
  );
}
