import Link from "next/link";
import { notFound } from "next/navigation";
import Carousel from "@/components/Carousel";
import { getWorkspace, currentUser, podeAprovar, podeEditar, ehAdmin } from "@/lib/store";
import { congelarPeca, decidirPeca, registrarProducao, agendarPeca, desagendarPeca, marcarPublicada, editarLegenda } from "@/app/actions";
import { FILA_EM_ESPERA } from "@/lib/agenda";
import CopiarLegenda from "./CopiarLegenda";
import { podePublicarPelaApi } from "@/lib/instagram";
import { contaPublicadora, COLLAB_PADRAO } from "@/lib/publicador";
import PublicarAgora from "./PublicarAgora";
import { loginLigado } from "@/lib/sessao";
import { STATUS_PECA, REDE, data, dataHora, diaSemana, collabDe, num } from "@/lib/format";
import Enviar from "@/components/Enviar";

export const maxDuration = 60; // "Publicar agora" espera o Instagram processar a mídia

// Valor para o campo datetime-local, no horário de Brasília.
const paraCampo = (iso?: string) => iso
  ? new Date(Date.parse(iso) - 3 * 3600000).toISOString().slice(0, 16)
  : undefined;

export default async function PecaPage({ params }: { params: Promise<{ ws: string; id: string }> }) {
  const { ws: slug, id } = await params;
  const ws = await getWorkspace(slug);
  const p = ws.pecas.find((x) => x.id === id);
  if (!p) notFound();
  const u = await currentUser(ws);
  const base = `/w/${slug}`;
  const imgs = p.arquivos.filter((a) => a.tipo === "imagem");
  const video = p.arquivos.find((a) => a.tipo === "video");
  const pdf = p.arquivos.find((a) => a.tipo === "pdf");
  const idx = ws.pecas.findIndex((x) => x.id === id);
  const prox = ws.pecas[(idx + 1) % ws.pecas.length];
  const conta = contaPublicadora(ws);
  const bloqueio = podePublicarPelaApi(p);
  const pub = p.publicacao;
  const sugestao = p.agendadaPara ? paraCampo(p.agendadaPara) : p.dataSugerida ? `${p.dataSugerida}T${p.horario && /^\d{2}:\d{2}$/.test(p.horario) ? p.horario : "12:00"}` : undefined;
  const m = p.metricas;
  // Último pedido de ajuste ainda em aberto (a peça está em "ajustes").
  const ajuste = p.status === "ajustes" ? [...p.historico].reverse().find((h) => h.acao === "Ajuste pedido") : undefined;
  // Quando quem pede o ajuste cola a legenda inteira reescrita, o texto vira ponto de partida da edição.
  const legendaDoAjuste = ajuste?.nota && ajuste.nota.length > 160
    ? (ajuste.nota.match(/\bLegenda\s+([\s\S]+)$/)?.[1] ?? ajuste.nota).trim()
    : undefined;
  const valor = (v?: number) => (typeof v === "number" ? num(v) : "—");

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, fontSize: 14 }}>
        <Link href={`${base}/biblioteca`} style={{ color: "var(--mudo)" }}>← Biblioteca</Link>
        <Link href={`${base}/biblioteca/${prox.id}`} style={{ color: "var(--mudo)" }}>Próxima peça →</Link>
      </div>
      <div className="peca">
        <div className="viewer">
          {video ? <video controls playsInline preload="metadata" poster={video.poster} src={video.src} /> : <Carousel imgs={imgs} />}
        </div>
        <div style={{ display: "grid", gap: 18 }}>
          <div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginBottom: 10 }}>
              <span className={`tag ${p.rede}`}>{REDE[p.rede]}</span>
              <span className="tag">{p.evento}</span>
              {p.leva ? <span className="tag">{ws.levas.find((l) => l.id === p.leva)?.nome}</span> : null}
              {p.pilar ? <span className="tag">{p.pilar}</span> : null}
              <span className={`pill ${p.status}`}>{STATUS_PECA[p.status]}</span>
            </div>
            <h1 style={{ fontSize: 36 }}>{p.titulo}</h1>
            <p className="lead">{p.formatoDetalhe}{p.dataSugerida ? ` · ${p.status === "aprovada" || p.status === "agendada" ? "vai ao ar" : "data"} ${diaSemana(p.dataSugerida)} ${data(p.dataSugerida, true)}${p.horario ? `, ${p.horario}` : ""}` : p.status === "aprovada" && FILA_EM_ESPERA.ativa ? " · em espera: sai quando o Alexis aprovar a versão com fotos dele" : p.status === "em-aprovacao" || p.status === "ajustes" ? " · entra na próxima data livre quando for aprovada" : ""}</p>
          </div>

          {p.status === "congelada" ? (
            <div className="card ajuste-card">
              <h3 style={{ margin: 0 }}>Congelada até depois do Carnaval</h3>
              <p className="note" style={{ margin: "6px 0 0" }}>{p.historico.findLast((h) => h.acao === "Congelada")?.nota ?? "Fora do foco do momento."} Não aparece na Aprovação nem no calendário.</p>
              {podeEditar(u) ? (
                <form action={congelarPeca} style={{ marginTop: 10 }}>
                  <input type="hidden" name="ws" value={slug} /><input type="hidden" name="id" value={p.id} /><input type="hidden" name="congelar" value="0" />
                  <Enviar className="btn sm">Descongelar e mandar para aprovação</Enviar>
                </form>
              ) : null}
            </div>
          ) : null}

          {ajuste ? (
            <div className="card ajuste-card" id="ajuste">
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap", alignItems: "baseline" }}>
                <h3 style={{ margin: 0 }}>Ajuste pedido por {ajuste.por}</h3>
                <time className="note">{dataHora(ajuste.em)}</time>
              </div>
              <div className="ajuste-texto">{ajuste.nota || "Sem descrição."}</div>
              {podeEditar(u) && legendaDoAjuste ? (
                <details style={{ marginTop: 12 }}>
                  <summary className="btn pri sm">Usar o texto de {ajuste.por.split(" ")[0]} como nova legenda</summary>
                  <form action={editarLegenda} style={{ display: "grid", gap: 8, marginTop: 10 }}>
                    <input type="hidden" name="ws" value={slug} /><input type="hidden" name="id" value={p.id} />
                    <textarea name="legenda" required defaultValue={legendaDoAjuste} rows={14} maxLength={2200} />
                    <p className="note" style={{ margin: 0 }}>Revise antes de salvar (ortografia, datas, fontes). A peça volta para aprovação.</p>
                    <Enviar className="btn pri sm" style={{ justifySelf: "start" }}>Salvar legenda e mandar para aprovação</Enviar>
                  </form>
                </details>
              ) : null}
            </div>
          ) : null}

          <div className="card">
            <h3>Legenda</h3>
            <p className="caption">{p.legenda}</p>
            {collabDe(p).length ? <p className="collab">Collab com {collabDe(p).join(", ")}</p> : null}
            {p.nota ? <p className="note" style={{ marginTop: 14 }}><b>Nota de publicação:</b> {p.nota}</p> : null}
            {p.creditos?.length ? (
              <div className="note" style={{ marginTop: 14 }}>
                <b>Créditos das fotos</b> (colocar no fim da legenda ou no 1º comentário):
                <ul style={{ margin: "6px 0 0 18px" }}>
                  {p.creditos.map((c) => <li key={c.foto}>{c.autor} · {c.licenca} · <a href={c.link} target="_blank" rel="noreferrer">Wikimedia Commons</a></li>)}
                </ul>
              </div>
            ) : null}
            {podeEditar(u) && p.status !== "publicada" ? (
              <details style={{ marginTop: 12 }}>
                <summary className="btn sm">Editar legenda</summary>
                <form action={editarLegenda} style={{ display: "grid", gap: 8, marginTop: 10 }}>
                  <input type="hidden" name="ws" value={slug} /><input type="hidden" name="id" value={p.id} />
                  <textarea name="legenda" required defaultValue={p.legenda} rows={10} maxLength={2200} />
                  <Enviar className="btn pri sm" style={{ justifySelf: "start" }}>{p.status === "rascunho" ? "Salvar legenda" : "Salvar e mandar para aprovação"}</Enviar>
                </form>
              </details>
            ) : null}
          </div>

          <div className="card">
            <h3>Decisão</h3>
            {p.status === "publicada" ? <p className="note">Já publicada: não há mais decisão a tomar.</p> : podeAprovar(u) ? (
              <div className="decide">
                <form action={decidirPeca}>
                  <input type="hidden" name="ws" value={slug} /><input type="hidden" name="id" value={p.id} /><input type="hidden" name="acao" value="aprovada" />
                  <Enviar className="btn ok" ok="Aprovado ✓" enviando="Aprovando…">Aprovar</Enviar>
                </form>
                <details className="adj" style={{ flex: "1 1 260px" }}>
                  <summary className="btn">Pedir ajuste</summary>
                  <form action={decidirPeca} style={{ marginTop: 10, display: "grid", gap: 8 }}>
                    <input type="hidden" name="ws" value={slug} /><input type="hidden" name="id" value={p.id} /><input type="hidden" name="acao" value="ajustes" />
                    <textarea name="nota" required rows={5} placeholder="Ex.: trocar a foto da lâmina 3, encurtar a legenda. Se preferir, cole aqui a legenda inteira já reescrita." />
                    <Enviar className="btn pri" style={{ justifySelf: "start" }} ok="Ajuste enviado ✓" enviando="Enviando…">Enviar ajuste</Enviar>
                  </form>
                </details>
              </div>
            ) : <p className="note">Seu papel ({u.papel}) pode ver e comentar, mas não aprovar.</p>}
            <p className="note" style={{ marginTop: 10 }}>Decidindo como <b>{u.nome}</b>.{loginLigado() ? "" : " Troque o usuário em Configurações."}</p>
          </div>

          {p.rede === "instagram" ? (
            <div className="card">
              <h3>Publicação</h3>
              {pub?.estado === "publicada" ? (
                <p>Publicada {pub.conta === "à mão" ? "à mão" : `em ${pub.conta}`} · {pub.em ? dataHora(pub.em) : ""}{pub.link ? <> · <a href={pub.link} target="_blank" rel="noreferrer" style={{ color: "var(--palha)" }}>ver no Instagram →</a></> : null}</p>
              ) : pub?.estado === "publicando" ? (
                <p>Publicando agora em {conta ? `@${conta.username}` : "Instagram"}…</p>
              ) : (
                <>
                  {p.status === "agendada" && p.agendadaPara ? <p>Agendada para <b>{dataHora(p.agendadaPara)}</b> (Brasília){conta ? ` em @${conta.username}` : ""}.</p> : null}
                  {pub?.estado === "erro" ? <p className="login-erro" role="alert">Não publicou: {pub.erro}{(pub.tentativas ?? 0) < 3 && p.status === "agendada" ? " O Bastidor tenta de novo em alguns minutos." : ""}</p> : null}
                  {bloqueio ? <p className="note">{bloqueio}</p> : !conta ? <p className="note">Para agendar e publicar sozinho, conecte o Instagram em <Link href={`${base}/configuracoes`} style={{ color: "var(--palha)" }}>Configurações</Link>.</p> : null}
                  {!bloqueio && conta && podeAprovar(u) && (p.status === "aprovada" || p.status === "agendada") ? (
                    <div style={{ display: "grid", gap: 10, marginTop: 8 }}>
                      <form action={agendarPeca} style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                        <input type="hidden" name="ws" value={slug} /><input type="hidden" name="id" value={p.id} />
                        <input type="datetime-local" name="quando" required defaultValue={sugestao} className="campo" style={{ width: "auto" }} aria-label="Data e hora (Brasília)" />
                        <Enviar className="btn pri sm">{p.status === "agendada" ? "Mudar horário" : "Agendar"}</Enviar>
                      </form>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        {p.status === "agendada" ? <form action={desagendarPeca}><input type="hidden" name="ws" value={slug} /><input type="hidden" name="id" value={p.id} /><Enviar className="btn sm">Cancelar agendamento</Enviar></form> : null}
                        {ehAdmin(u) ? <PublicarAgora ws={slug} id={p.id} conta={conta.username} /> : null}
                      </div>
                    </div>
                  ) : !bloqueio && conta && p.status !== "publicada" ? <p className="note">Agendar fica liberado depois da aprovação.</p> : null}
                  {podeAprovar(u) && (p.status === "aprovada" || p.status === "agendada") && (!conta || bloqueio) ? (
                    <div style={{ display: "grid", gap: 10, marginTop: 4 }}>
                      <p className="note"><b>Postar à mão:</b> baixe as lâminas na ordem, copie a legenda, poste em @experiencesdofrances pelo app e convide @alexisdevaulx como colaborador. Depois registre aqui.</p>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        {p.arquivos.filter((a) => a.tipo !== "pdf").map((a, k) => (
                          <a key={k} className="btn sm" href={a.src} download>{a.tipo === "video" ? "Baixar vídeo" : `Baixar lâmina ${k + 1}`}</a>
                        ))}
                        <CopiarLegenda texto={p.legenda} />
                      </div>
                      <form action={marcarPublicada} style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                        <input type="hidden" name="ws" value={slug} /><input type="hidden" name="id" value={p.id} />
                        <input type="url" name="link" placeholder="Link do post (opcional)" className="campo" style={{ flex: "1 1 220px" }} />
                        <Enviar className="btn pri sm">Marcar como publicada</Enviar>
                      </form>
                    </div>
                  ) : null}
                  {conta ? <p className="note" style={{ marginTop: 8 }}>Sai pela API oficial em {`@${conta.username}`}, com convite de collab para {(p.collab?.length ? p.collab : COLLAB_PADRAO.map((h) => `@${h}`)).join(", ")}. O convite chega no app do Alexis; ele aceita por lá.</p> : null}
                </>
              )}
            </div>
          ) : null}

          <div className="card">
            <h3>Arquivos</h3>
            <div className="files">
              {p.arquivos.map((a, k) => (
                <a key={k} className="file" href={a.src} target="_blank" rel="noreferrer">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <div className="fth">{a.tipo === "pdf" ? "PDF" : <img src={a.poster ?? a.src} alt="" loading="lazy" />}</div>
                  <div>{a.rotulo}</div>
                </a>
              ))}
            </div>
            {pdf ? <p className="note" style={{ marginTop: 10 }}>No LinkedIn, o PDF sobe como documento e vira carrossel.</p> : null}
          </div>

          <div className="card">
            <h3>Produção</h3>
            <dl className="custo" style={{ borderTop: 0, paddingTop: 0 }}>
              <div><dt>Tokens</dt><dd>{p.producao?.tokens !== undefined ? num(p.producao.tokens) : "—"}</dd></div>
              <div><dt>Tempo</dt><dd>{p.producao?.minutos !== undefined ? `${num(p.producao.minutos)} min` : "—"}</dd></div>
              <div><dt>Ferramenta</dt><dd>{p.producao?.ferramenta ?? "—"}</dd></div>
            </dl>
            {p.producao?.fonte ? <p className="note" style={{ marginTop: 8 }}>Medido por: {p.producao.fonte}</p> : null}
            {!p.producao ? <p className="note" style={{ marginTop: 8 }}>Sem medição: esta arte foi feita antes de o Bastidor registrar tempo e tokens.</p> : null}
            {ehAdmin(u) ? (
              <details style={{ marginTop: 10 }}>
                <summary className="btn sm">Registrar medição</summary>
                <form action={registrarProducao} style={{ display: "grid", gap: 8, marginTop: 10, gridTemplateColumns: "1fr 1fr" }}>
                  <input type="hidden" name="ws" value={slug} /><input type="hidden" name="id" value={p.id} />
                  <label className="note">Tokens<input type="number" name="tokens" min="0" step="1" /></label>
                  <label className="note">Tempo (min)<input type="number" name="minutos" min="0" step="0.5" /></label>
                  <label className="note">Ferramenta<input type="text" name="ferramenta" placeholder="ex.: gerador próprio" /></label>
                  <label className="note">Como foi medido<input type="text" name="fonte" placeholder="ex.: relógio do gerador" /></label>
                  <Enviar className="btn pri sm" style={{ justifySelf: "start" }}>Salvar</Enviar>
                </form>
                <p className="note" style={{ marginTop: 8 }}>Só números medidos. Campo em branco continua “—”.</p>
              </details>
            ) : null}
          </div>

          <div className="card">
            <h3>Desempenho</h3>
            {m ? (
              <>
                <dl className="custo" style={{ borderTop: 0, paddingTop: 0 }}>
                  <div><dt>Alcance</dt><dd>{valor(m.alcance)}</dd></div>
                  <div><dt>Visualizações</dt><dd>{valor(m.visualizacoes)}</dd></div>
                  <div><dt>Curtidas</dt><dd>{valor(m.curtidas)}</dd></div>
                  <div><dt>Comentários</dt><dd>{valor(m.comentarios)}</dd></div>
                  <div><dt>Salvos</dt><dd>{valor(m.salvamentos)}</dd></div>
                  <div><dt>Envios</dt><dd>{valor(m.envios)}</dd></div>
                </dl>
                <p className="note" style={{ marginTop: 8 }}>Fonte: {m.fonte}{m.em ? `, lido em ${dataHora(m.em)}` : ""}. O Instagram pode levar até 48 h para fechar os números.</p>
              </>
            ) : (
              <div className="empty" style={{ padding: 18 }}><b>{pub?.estado === "publicada" ? "A medir" : "Ainda não publicada"}</b>{pub?.estado === "publicada" ? "Os números chegam da API do Instagram nas próximas horas." : "Alcance, salvos e envios aparecem aqui depois que a peça sair pelo Bastidor."}</div>
            )}
          </div>

          <div className="card">
            <h3>Histórico</h3>
            <ul className="timeline" style={{ marginTop: 10 }}>
              {[...p.historico].reverse().map((h, k) => (
                <li key={k}><b>{h.acao}</b> · {h.por}<div><time>{dataHora(h.em)}</time></div>{h.nota ? <div className="note">{h.nota}</div> : null}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
