import { APP_NAME, APP_TAGLINE } from "@/config/app";
import Form from "./Form";

export const metadata = { title: "Entrar", robots: { index: false, follow: false } };

export default async function Login({ searchParams }: { searchParams: Promise<{ volta?: string; "sem-acesso"?: string }> }) {
  const sp = await searchParams;
  const volta = sp.volta;
  return (
    <main className="login">
      <div className="login-caixa">
        <div className="login-marca"><span className="login-logo">{APP_NAME.charAt(0)}</span><div><b>{APP_NAME}</b><small>{APP_TAGLINE}</small></div></div>
        <h1>Entrar</h1>
        <p className="sub">Acesso restrito à equipe.</p>
        {sp["sem-acesso"] ? <p className="login-erro" role="alert">Seu acesso não inclui essa área ou foi removido. Entre de novo ou fale com o administrador.</p> : null}
        <Form volta={volta ?? "/"} />
      </div>
    </main>
  );
}
