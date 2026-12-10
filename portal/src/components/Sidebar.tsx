"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import { sair } from "@/app/login/actions";

type Item = { href: string; label: string; icon: string; badge?: number; soon?: boolean };

export default function Sidebar({
  base, app, tagline, wsNome, pendentes, user,
}: {
  base: string; app: string; tagline: string; wsNome: string; pendentes: number;
  user: { nome: string; funcao: string; papel: string };
}) {
  const path = usePathname();
  const grupos: { titulo: string; itens: Item[] }[] = [
    { titulo: "Conteúdo", itens: [
      { href: base, label: "Visão geral", icon: "home" },
      { href: `${base}/biblioteca`, label: "Biblioteca", icon: "lib", badge: pendentes || undefined },
      { href: `${base}/calendario`, label: "Calendário", icon: "cal" },
      { href: `${base}/criacao`, label: "Criação", icon: "create" },
    ]},
    { titulo: "Inteligência", itens: [
      { href: `${base}/seguidores`, label: "Seguidores", icon: "chart" },
      { href: `${base}/mercado`, label: "Mercado e pesquisas", icon: "map" },
    ]},
    { titulo: "Mídia paga", itens: [
      { href: `${base}/campanhas`, label: "Campanhas e ads", icon: "ads" },
    ]},
    { titulo: "Conta", itens: [
      { href: `${base}/configuracoes`, label: "Configurações", icon: "cog" },
    ]},
  ];
  const ativo = (h: string) => (h === base ? path === base : path.startsWith(h));
  return (
    <aside className="side">
      <div className="brand">
        <div className="brand-mark">{app.slice(0, 1)}</div>
        <div><b>{app}</b><small>{tagline}</small></div>
      </div>
      <div className="ws-pick"><small>Cliente</small><b>{wsNome}</b></div>
      <nav className="nav" aria-label="Seções">
        {grupos.map((g) => (
          <div key={g.titulo}>
            <div className="nav-sec">{g.titulo}</div>
            {g.itens.map((i) => (
              <Link key={i.href} href={i.href} aria-current={ativo(i.href) ? "page" : undefined}>
                <Icon n={i.icon} />{i.label}
                {i.badge ? <span className="badge" title="Peças aguardando aprovação">{i.badge}</span> : null}
              </Link>
            ))}
          </div>
        ))}
      </nav>
      <div className="side-foot">
        <div className="avatar">{user.nome.slice(0, 1)}</div>
        <div style={{ flex: 1, minWidth: 0 }}><b>{user.nome}</b><small>{user.funcao}</small></div>
        <form action={sair}><button className="side-sair" title="Sair">Sair</button></form>
      </div>
    </aside>
  );
}
