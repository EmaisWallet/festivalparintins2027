"use client";
import { useActionState } from "react";
import { criarAcesso, definirSenha, type EstadoAcesso } from "@/app/actions";

// Cria ou refaz o acesso de uma pessoa. A senha provisória aparece uma vez, só aqui.
export default function Acesso({ ws, id, login }: { ws: string; id: string; login?: string }) {
  const [estado, acao, enviando] = useActionState<EstadoAcesso, FormData>(criarAcesso, {});
  const [def, acaoDef, definindo] = useActionState<EstadoAcesso, FormData>(definirSenha, {});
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
      {login ? (
        <details>
          <summary className="btn sm">Definir senha escolhida</summary>
          <form action={acaoDef} style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginTop: 8 }}>
            <input type="hidden" name="ws" value={ws} /><input type="hidden" name="id" value={id} />
            <input type="password" name="senha" required minLength={8} placeholder="nova senha" autoComplete="new-password" className="campo" style={{ width: 170 }} />
            <input type="password" name="confirmacao" required minLength={8} placeholder="repita a senha" autoComplete="new-password" className="campo" style={{ width: 170 }} />
            <button className="btn sm" disabled={definindo}>Salvar senha</button>
          </form>
          {def.erro ? <p className="login-erro" role="alert">{def.erro}</p> : null}
          {def.login && !def.erro ? <p className="note" role="status">Senha de <b>{def.para}</b> (usuário <code>{def.login}</code>) atualizada. Quem estava logado com a senha antiga precisa entrar de novo.</p> : null}
        </details>
      ) : null}
    </div>
  );
}
