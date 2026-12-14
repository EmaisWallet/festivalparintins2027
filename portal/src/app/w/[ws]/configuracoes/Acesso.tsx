"use client";
import { useActionState } from "react";
import { criarAcesso, type EstadoAcesso } from "@/app/actions";

// Cria ou refaz o acesso de uma pessoa. A senha provisória aparece uma vez, só aqui.
export default function Acesso({ ws, id, login }: { ws: string; id: string; login?: string }) {
  const [estado, acao, enviando] = useActionState<EstadoAcesso, FormData>(criarAcesso, {});
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <form action={acao} style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
        <input type="hidden" name="ws" value={ws} /><input type="hidden" name="id" value={id} />
        {login ? null : <input name="login" required placeholder="usuário (ex.: alexis)" pattern="[a-z0-9._\-]{3,40}" autoComplete="off" className="campo" style={{ width: 190 }} />}
        <button className="btn sm" disabled={enviando}>{login ? "Gerar senha nova" : "Criar acesso"}</button>
      </form>
      {estado.erro ? <p className="login-erro" role="alert">{estado.erro}</p> : null}
      {estado.senha ? (
        <div className="senha-nova" role="status">
          <div>Acesso de <b>{estado.para}</b>: usuário <code>{estado.login}</code>, senha provisória</div>
          <code className="senha">{estado.senha}</code>
          <small>Aparece só agora. Passe por um canal privado; ela não fica guardada em lugar nenhum, só um código que confere a senha.</small>
        </div>
      ) : null}
    </div>
  );
}
