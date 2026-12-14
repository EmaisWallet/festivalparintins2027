/**
 * Idiomas do site: português (padrão), inglês, francês e chinês simplificado. A página do Camarote Índia-Brasil também
 * tem hindi: cada página diz os seus idiomas em <html data-idiomas="pt,en,fr,hi"> (ver Base.astro).
 * Quem escolheu hindi e abre uma página sem hindi vê o site em inglês.
 *
 * O HTML é sempre gerado em português. Quando o visitante escolhe outro idioma, este script troca
 * os textos na própria página, sem recarregar (troca fluida), usando src/i18n/textos.json.
 *
 * Como os textos são achados: cada "bloco" (parágrafo, título, botão, item de lista...) é
 * identificado pelo seu texto em português, com os espaços normalizados. Se o bloco tem trechos
 * com marcação (ex.: "Parintins não se <em>assiste</em>. Se sente na pele."), a tradução é uma
 * lista com um trecho para cada pedaço de texto, na ordem: ["Parintins isn't", "watched", ". ..."].
 * Assim a marcação, os links e os botões continuam intactos.
 *
 * Texto novo no site: rode `npm run i18n:verificar` para listar o que ficou sem tradução.
 * Para um elemento não ser traduzido (ex.: nome próprio), use o atributo data-i18n-nao.
 */

export type Idioma = 'pt' | 'en' | 'fr' | 'zh' | 'hi';
export const IDIOMAS: Idioma[] = ['pt', 'en', 'fr', 'zh', 'hi'];
/** Atributo lang do <html> para cada idioma (chinês simplificado, da China continental). */
const LANG_HTML: Record<Idioma, string> = { pt: 'pt-BR', en: 'en', fr: 'fr', zh: 'zh-CN', hi: 'hi' };

/** Idiomas que a página atual oferece. */
function idiomasDaPagina(): Idioma[] {
  const lista = (document.documentElement.dataset.idiomas || 'pt,en,fr,zh').split(',') as Idioma[];
  return lista.filter((l) => IDIOMAS.includes(l));
}
export const CHAVE_IDIOMA = 'ef-idioma';

type Traducao = string | string[];
interface Entrada {
  pt: string;
  /** Só quando o mesmo texto aparece com marcações diferentes: número de trechos desta versão. */
  trechos?: number;
  en: Traducao;
  fr: Traducao;
  /** Chinês simplificado (zh-CN). */
  zh?: Traducao;
  /** Hindi: só nos textos da página do Camarote Índia-Brasil. */
  hi?: Traducao;
}

const INLINE = new Set([
  'A', 'ABBR', 'B', 'BR', 'CITE', 'CODE', 'EM', 'I', 'MARK', 'Q', 'S', 'SMALL', 'SPAN', 'STRONG',
  'SUB', 'SUP', 'TIME', 'U', 'WBR', 'svg',
]);
const IGNORAR = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'svg', 'VIDEO', 'AUDIO', 'IFRAME', 'CANVAS']);
const ATRIBUTOS = ['alt', 'aria-label', 'title', 'placeholder'] as const;

export const normalizar = (s: string) => s.replace(/\s+/g, ' ').trim();

/** Ideogramas e pontuação chinesa: em chinês não há espaço entre eles e o texto vizinho. */
const CJK = /[\u3000-\u303f\u3400-\u9fff\uf900-\ufaff\uff00-\uffef]/;
/** Junta os trechos de uma tradução quando ela vira um texto só (em chinês, sem espaços). */
const juntar = (v: Traducao, idioma: Idioma) => (Array.isArray(v) ? v.join(idioma === 'zh' ? '' : ' ') : v);

let atual: Idioma = 'pt';
let dicionario: Map<string, Entrada> | null = null;
let carregando: Promise<Map<string, Entrada>> | null = null;

/** Texto original (português) de cada nó de texto e atributo que já foi traduzido. */
const textoOriginal = new WeakMap<Text, string>();
const attrOriginal = new WeakMap<Element, Record<string, string>>();

function carregar() {
  carregando ??= import('../i18n/textos.json').then((m) => {
    const lista = (m.default ?? m) as unknown as Entrada[];
    dicionario = new Map(lista.map((e) => [normalizar(e.pt) + (e.trechos ? '§' + e.trechos : ''), e]));
    return dicionario;
  });
  return carregando;
}

/** Traduz uma frase solta (usada pelos scripts: mensagens do WhatsApp, quiz, botões). */
export function t(pt: string, idioma: Idioma = atual): string {
  if (idioma === 'pt' || !dicionario) return pt;
  const e = dicionario.get(normalizar(pt));
  const v = e?.[idioma];
  if (!v) return pt;
  return juntar(v, idioma);
}

export const idiomaAtual = () => atual;

function ignorado(el: Element) {
  return IGNORAR.has(el.tagName) || el.hasAttribute('data-i18n-nao');
}

/** Pedaços de texto de um bloco, na ordem, sem entrar em svg/script. */
function textosDoBloco(el: Element): Text[] {
  const out: Text[] = [];
  const walk = (n: Node) => {
    for (const c of Array.from(n.childNodes)) {
      if (c.nodeType === 3) out.push(c as Text);
      else if (c.nodeType === 1 && !ignorado(c as Element)) walk(c);
    }
  };
  walk(el);
  return out;
}

/**
 * Um bloco é um elemento com texto próprio cujos descendentes são todos "de linha" (em, a, span...).
 * Um <nav> só com links não é bloco: cada link vira o seu próprio bloco.
 */
function ehBloco(el: Element): boolean {
  const temTextoProprio = Array.from(el.childNodes).some((c) => c.nodeType === 3 && normalizar((c as Text).data));
  if (!temTextoProprio) return false;
  for (const d of Array.from(el.querySelectorAll('*'))) {
    if (d.closest('svg') && d.tagName !== 'svg') continue;
    if (!INLINE.has(d.tagName)) return false;
  }
  return true;
}

function original(n: Text): string {
  if (!textoOriginal.has(n)) textoOriginal.set(n, n.data);
  return textoOriginal.get(n)!;
}

function trocarTexto(n: Text, novo: string, orig: string) {
  // Mantém os espaços nas pontas do original (espaçamento ao redor de <em>, <a>...).
  // Em chinês, a ponta que termina em ideograma ou pontuação chinesa fica sem espaço.
  let ini = orig.match(/^\s*/)![0];
  let fim = orig.match(/\s*$/)![0];
  if (atual === 'zh') {
    if (CJK.test(novo.charAt(0))) ini = '';
    if (CJK.test(novo.charAt(novo.length - 1))) fim = '';
  }
  const v = normalizar(orig) ? ini + novo + fim : orig;
  if (n.data !== v) n.data = v;
}

function aplicarBloco(el: Element, idioma: Idioma) {
  const nos = textosDoBloco(el);
  const origs = nos.map(original);
  const chave = normalizar(origs.join(''));
  const visiveis = nos.map((n, i) => i).filter((i) => normalizar(origs[i]));
  const entrada = idioma === 'pt' ? null : dicionario?.get(chave + '§' + visiveis.length) ?? dicionario?.get(chave);
  const trad = entrada?.[idioma];
  if (!trad) {
    nos.forEach((n, i) => n.data !== origs[i] && (n.data = origs[i]));
    return;
  }
  const partes = Array.isArray(trad) ? trad : [trad];
  if (partes.length === visiveis.length) {
    visiveis.forEach((i, k) => trocarTexto(nos[i], partes[k], origs[i]));
  } else {
    // Quantidade de trechos diferente: põe tudo no primeiro e esvazia os outros.
    visiveis.forEach((i, k) => trocarTexto(nos[i], k === 0 ? juntar(partes, idioma) : '', origs[i]));
  }
}

function aplicarAtributos(el: Element, idioma: Idioma) {
  for (const a of ATRIBUTOS) {
    if (!el.hasAttribute(a)) continue;
    let mem = attrOriginal.get(el);
    if (!mem) attrOriginal.set(el, (mem = {}));
    mem[a] ??= el.getAttribute(a)!;
    const orig = mem[a];
    const v = idioma === 'pt' ? orig : traduzirFrase(orig, idioma);
    if (el.getAttribute(a) !== v) el.setAttribute(a, v);
  }
}

function traduzirFrase(pt: string, idioma: Idioma): string {
  if (idioma === 'pt') return pt;
  const v = dicionario?.get(normalizar(pt))?.[idioma];
  if (!v) return pt;
  return juntar(v, idioma);
}

function percorrer(el: Element, idioma: Idioma) {
  if (el.hasAttribute('data-i18n-nao')) return;
  aplicarAtributos(el, idioma); // vídeos e mapas em svg também têm descrição (aria-label)
  if (el.tagName === 'svg') el.querySelectorAll('title, desc, text').forEach((d) => aplicarBloco(d, idioma));
  if (ignorado(el)) return;
  if (ehBloco(el)) {
    aplicarBloco(el, idioma);
    el.querySelectorAll('*').forEach((d) => aplicarAtributos(d, idioma));
    return;
  }
  for (const c of Array.from(el.childNodes)) {
    if (c.nodeType === 1) percorrer(c as Element, idioma);
    else if (c.nodeType === 3 && normalizar((c as Text).data)) {
      const n = c as Text;
      const orig = original(n);
      trocarTexto(n, traduzirFrase(normalizar(orig), idioma), orig);
    }
  }
}

let metaOriginal: { titulo: string; descricao: string } | null = null;

function aplicarMeta(idioma: Idioma) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  metaOriginal ??= { titulo: document.title, descricao: meta?.content ?? '' };
  document.title = traduzirFrase(metaOriginal.titulo, idioma);
  if (meta) meta.content = traduzirFrase(metaOriginal.descricao, idioma);
  document.documentElement.lang = LANG_HTML[idioma];
}

let observador: MutationObserver | null = null;

function aplicar(idioma: Idioma) {
  observador?.disconnect();
  atual = idioma;
  aplicarMeta(idioma);
  percorrer(document.body, idioma);
  document.querySelectorAll<HTMLElement>('[data-idioma-botao]').forEach((b) => {
    const on = b.dataset.idiomaBotao === idioma;
    b.setAttribute('aria-pressed', String(on));
    b.classList.toggle('is-on', on);
  });
  document.documentElement.dataset.idioma = idioma;
  document.dispatchEvent(new CustomEvent('idioma', { detail: idioma }));
  observar();
}

/** Textos que os scripts colocam na página depois (quiz, botão de som) também são traduzidos. */
function observar() {
  if (atual === 'pt' || !('MutationObserver' in window)) return;
  observador ??= new MutationObserver((registros) => {
    const alvos = new Set<Element>();
    for (const r of registros) {
      const el = r.target.nodeType === 1 ? (r.target as Element) : r.target.parentElement;
      if (el) alvos.add(el.closest('p,h1,h2,h3,h4,h5,h6,li,button,a,figcaption,label,div') ?? el);
    }
    observador!.disconnect();
    alvos.forEach((el) => percorrer(el, atual));
    observar();
  });
  observador.observe(document.body, { childList: true, subtree: true, characterData: true });
}

function lerPreferencia(): Idioma {
  const disponiveis = idiomasDaPagina();
  const valer = (l: string | null): Idioma | null => {
    if (!l || !IDIOMAS.includes(l as Idioma)) return null;
    if (disponiveis.includes(l as Idioma)) return l as Idioma;
    return l === 'hi' ? 'en' : null; // hindi só existe na página Índia-Brasil
  };
  const p = valer(new URLSearchParams(location.search).get('lang'));
  if (p) return p;
  try {
    const s = valer(localStorage.getItem(CHAVE_IDIOMA));
    if (s) return s;
  } catch {
    /* sem armazenamento */
  }
  return 'pt';
}

function guardar(idioma: Idioma, lembrar = true) {
  try {
    if (lembrar) localStorage.setItem(CHAVE_IDIOMA, idioma);
  } catch {
    /* sem armazenamento */
  }
  // O endereço leva o idioma, para o link compartilhado abrir no mesmo idioma.
  const url = new URL(location.href);
  if (idioma === 'pt') url.searchParams.delete('lang');
  else url.searchParams.set('lang', idioma);
  history.replaceState(history.state, '', url);
}

export async function trocarIdioma(idioma: Idioma, animar = true, lembrar = true) {
  if (idioma !== 'pt') await carregar();
  guardar(idioma, lembrar);
  if (idioma === atual && idioma !== 'pt') return;
  const raiz = document.documentElement;
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (animar && !reduz) {
    raiz.classList.add('idioma-trocando');
    await new Promise((r) => setTimeout(r, 160));
  }
  aplicar(idioma);
  requestAnimationFrame(() => raiz.classList.remove('idioma-trocando', 'idioma-carregando'));
}

export function iniciarIdioma() {
  document.querySelectorAll<HTMLButtonElement>('[data-idioma-botao]').forEach((b) =>
    b.addEventListener('click', () => trocarIdioma(b.dataset.idiomaBotao as Idioma)),
  );
  const pref = lerPreferencia();
  if (pref === 'pt') {
    aplicar('pt');
    document.documentElement.classList.remove('idioma-carregando');
  } else {
    // Hindi trocado por inglês numa página sem hindi: não apaga a escolha guardada.
    let guardado: string | null = null;
    try {
      guardado = localStorage.getItem(CHAVE_IDIOMA);
    } catch {
      /* sem armazenamento */
    }
    trocarIdioma(pref, false, !(guardado === 'hi' && pref === 'en')).catch(() => document.documentElement.classList.remove('idioma-carregando'));
  }
  // Usado por scripts/i18n-verificar.mjs para listar textos sem tradução.
  (window as unknown as { __i18n: object }).__i18n = { coletar };
}

/** Lista os blocos, textos soltos e atributos da página (em português), para conferir traduções. */
function coletar() {
  const blocos: { pt: string; partes: string[] }[] = [];
  const add = (pt: string, partes?: string[]) => {
    pt = normalizar(pt);
    if (pt && /\p{L}/u.test(pt)) blocos.push({ pt, partes: partes ?? [pt] });
  };
  const attrs = (e: Element) => ATRIBUTOS.forEach((a) => e.hasAttribute(a) && add(attrOriginal.get(e)?.[a] ?? e.getAttribute(a)!));
  const visitar = (el: Element) => {
    if (el.hasAttribute('data-i18n-nao')) return;
    attrs(el);
    if (el.tagName === 'svg') el.querySelectorAll('title, desc, text').forEach((d) => add(textosDoBloco(d).map(original).join('')));
    if (ignorado(el)) return;
    if (ehBloco(el)) {
      const origs = textosDoBloco(el).map(original);
      add(origs.join(''), origs.map(normalizar).filter(Boolean));
      el.querySelectorAll('*').forEach(attrs);
      return;
    }
    for (const c of Array.from(el.childNodes)) {
      if (c.nodeType === 1) visitar(c as Element);
      else if (c.nodeType === 3) add(original(c as Text));
    }
  };
  visitar(document.body);
  add(metaOriginal?.titulo ?? document.title);
  add(metaOriginal?.descricao ?? document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content ?? '');
  return blocos;
}
