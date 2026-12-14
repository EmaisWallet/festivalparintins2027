"use client";
import { useActionState } from "react";
import { publicarAgora, type EstadoPublicar } from "@/app/actions";

// Publica a peça na hora, pela conta conectada. Pede uma segunda confirmação (não dá para desfazer).
export default function PublicarAgora({ ws, id, conta }: { ws: string; id: string; conta: string }) {
  const [estado, acao, enviando] = useActionState<EstadoPublicar, FormData>(publicarAgora, {});
  if (estado.ok) return <p className="note" role="status">Publicada.{estado.link ? <> <a href={estado.link} target="_blank" rel="noreferrer" style={{ color: "var(--palha)" }}>Ver no Instagram →</a></> : null}</p>;
  return (
    <details>
      <summary className="btn sm">Publicar agora</summary>
      <form action={acao} style={{ display: "grid", gap: 8, marginTop: 10 }}>
        <input type="hidden" name="ws" value={ws} /><input type="hidden" name="id" value={id} />
        <p className="note">Sai agora em @{conta}, com o convite de collab. Não dá para desfazer pelo Bastidor.</p>
        <button className="btn pri sm" style={{ justifySelf: "start" }} disabled={enviando}>{enviando ? "Publicando…" : "Confirmar publicação"}</button>
      </form>
      {estado.erro ? <p className="login-erro" role="alert">{estado.erro}</p> : null}
    </details>
  );
}
