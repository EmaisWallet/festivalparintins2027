"use client";

// Erro ao carregar uma tela (ex.: banco fora do ar ou senha do banco errada).
export default function Erro({ reset }: { error: Error; reset: () => void }) {
  return (
    <main style={{ maxWidth: 520, margin: "12vh auto", padding: 24, fontFamily: "inherit" }}>
      <h1 style={{ fontSize: 28 }}>Não foi possível carregar esta tela</h1>
      <p className="note">O Bastidor não conseguiu ler os dados agora. Tente de novo em instantes; se continuar, avise o administrador (pode ser a conexão com o banco).</p>
      <button className="btn" onClick={() => reset()} style={{ marginTop: 12 }}>Tentar de novo</button>
    </main>
  );
}
