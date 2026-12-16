import {
  WHATSAPP_NUMBER,
  WHATSAPP_TEMPLATE,
  WHATSAPP_ORIGENS,
  WHATSAPP_EVENTOS,
  VENDEDOR_PARAM,
  isWhatsAppConfigured,
  type OrigemWhatsApp,
} from '../config/site';
import { t as traduzir, idiomaAtual } from './idioma';

const CHAVE_VENDEDOR = 'cf-vendedor';

/** Guarda o vendedor que compartilhou o link (?v=nome) durante a navegação. */
function lerVendedor(): string | null {
  try {
    const p = new URLSearchParams(location.search).get(VENDEDOR_PARAM);
    if (p) {
      const limpo = p.replace(/[^\p{L}\p{N} ._-]/gu, '').slice(0, 40);
      if (limpo) sessionStorage.setItem(CHAVE_VENDEDOR, limpo);
    }
    return sessionStorage.getItem(CHAVE_VENDEDOR);
  } catch {
    return null;
  }
}

export function montarMensagem(origem: OrigemWhatsApp, vendedor: string | null): string {
  const [evento, interesse] = WHATSAPP_ORIGENS[origem] ?? WHATSAPP_ORIGENS['hub-flutuante'];
  // A mensagem sai no idioma em que a pessoa está lendo o site (em hindi e chinês, sai em inglês para o Francês ler).
  const idioma = idiomaAtual() === 'hi' || idiomaAtual() === 'zh' ? 'en' : idiomaAtual();
  const t = (s: string) => traduzir(s, idioma);
  let msg = t(WHATSAPP_TEMPLATE).replace('{evento}', t(WHATSAPP_EVENTOS[evento])).replace('{interesse}', t(interesse));
  if (vendedor) msg += `\n${t('Indicação:')} ${vendedor}`;
  msg += `\n(ref: ${origem})`;
  return msg;
}

/** Link oficial: abre o app no celular e o WhatsApp Web/Desktop no computador. */
export function montarLink(origem: OrigemWhatsApp, vendedor: string | null): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(montarMensagem(origem, vendedor))}`;
}

function avisar() {
  let el = document.querySelector<HTMLDivElement>('.wa-aviso');
  if (!el) {
    el = document.createElement('div');
    el.className = 'wa-aviso';
    el.setAttribute('role', 'status');
    el.textContent =
      'Número de WhatsApp ainda não configurado. Edite WHATSAPP_NUMBER em src/config/site.ts para ativar os botões.';
    document.body.appendChild(el);
  }
  el.classList.add('is-on');
  window.clearTimeout(Number(el.dataset.t));
  el.dataset.t = String(window.setTimeout(() => el!.classList.remove('is-on'), 4200));
}

function registrar(origem: string) {
  // Evento para ferramentas de análise (GTM/GA4/Plausible), se forem instaladas.
  const w = window as unknown as { dataLayer?: unknown[]; plausible?: (e: string, o?: object) => void };
  w.dataLayer?.push({ event: 'whatsapp_click', origem });
  w.plausible?.('WhatsApp', { props: { origem } });
}

export function iniciarWhatsApp() {
  const vendedor = lerVendedor();
  const configurado = isWhatsAppConfigured();

  const links = document.querySelectorAll<HTMLAnchorElement>('[data-wa]');
  const atualizar = () =>
    links.forEach((a) => (a.href = montarLink((a.dataset.wa || 'hub-flutuante') as OrigemWhatsApp, vendedor)));
  document.addEventListener('idioma', atualizar);

  links.forEach((a) => {
    const origem = (a.dataset.wa || 'hub-flutuante') as OrigemWhatsApp;
    a.href = montarLink(origem, vendedor);
    a.target = '_blank';
    a.rel = 'noopener';
    a.addEventListener('click', (e) => {
      registrar(origem);
      if (!configurado) {
        e.preventDefault();
        avisar();
      }
    });
  });

  // Botões com mensagem própria (ex.: propostas comerciais): data-wa-msg traz o texto pronto.
  document.querySelectorAll<HTMLAnchorElement>('[data-wa-msg]').forEach((a) => {
    let msg = a.dataset.waMsg || '';
    if (vendedor) msg += `\nIndicação: ${vendedor}`;
    a.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    a.target = '_blank';
    a.rel = 'noopener';
    a.addEventListener('click', (e) => {
      registrar(a.dataset.waRef || 'proposta');
      if (!configurado) {
        e.preventDefault();
        avisar();
      }
    });
  });

  // Botão flutuante aparece depois da abertura.
  const flut = document.querySelector('.wa-flutuante');
  const abertura = document.querySelector('[data-abertura]');
  if (flut && abertura && 'IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => flut.classList.toggle('is-on', !en.isIntersecting), {
      threshold: 0.15,
    }).observe(abertura);
  } else {
    flut?.classList.add('is-on');
  }
}
