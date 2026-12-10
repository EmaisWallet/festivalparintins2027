"use client";
import { useActionState } from "react";
import { entrar, type Estado } from "./actions";

export default function Form({ volta }: { volta: string }) {
  const [estado, acao, enviando] = useActionState<Estado, FormData>(entrar, {});
  return (
    <form action={acao} className="login-form">
      <input type="hidden" name="volta" value={volta} />
      <label>Usuário<input name="usuario" autoComplete="username" required autoFocus /></label>
      <label>Senha<input name="senha" type="password" autoComplete="current-password" required /></label>
      {estado.erro ? <p className="login-erro" role="alert">{estado.erro}</p> : null}
      <button className="btn pri" disabled={enviando}>{enviando ? "Entrando…" : "Entrar"}</button>
    </form>
  );
}
