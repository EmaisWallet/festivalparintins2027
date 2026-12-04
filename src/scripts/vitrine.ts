/**
 * Vitrine do hub: o painel em foco se expande e ganha movimento.
 * - Com mouse (telas largas): abre no hover ou no foco do teclado.
 * - Em toque ou telas estreitas: os painéis ficam empilhados e o que está no centro da tela toca.
 * O movimento é um vídeo mudo (quando o evento tem) ou uma sequência de fotos em fusão.
 */
export function iniciarVitrine() {
  const grupo = document.querySelector<HTMLElement>('[data-paineis]');
  if (!grupo) return;
  const paineis = Array.from(grupo.querySelectorAll<HTMLElement>('[data-painel]'));
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const comMouse = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 900px)');
  const timers = new WeakMap<HTMLElement, number>();

  function tocar(p: HTMLElement) {
    if (reduz) return;
    const v = p.querySelector<HTMLVideoElement>('video[data-src]');
    if (v) {
      if (!v.src) v.src = v.dataset.src!;
      v.play()
        .then(() => p.classList.add('is-tocando'))
        .catch(() => {});
      return;
    }
    const fotos = Array.from(p.querySelectorAll<HTMLImageElement>('.painel__seq img'));
    if (fotos.length < 2 || timers.has(p)) return;
    let i = 0;
    fotos[0].classList.add('is-on');
    p.classList.add('is-tocando');
    timers.set(
      p,
      window.setInterval(() => {
        fotos[i].classList.remove('is-on');
        i = (i + 1) % fotos.length;
        fotos[i].classList.add('is-on');
      }, 2600),
    );
  }

  function parar(p: HTMLElement) {
    p.classList.remove('is-tocando');
    p.querySelector<HTMLVideoElement>('video')?.pause();
    const t = timers.get(p);
    if (t) {
      clearInterval(t);
      timers.delete(p);
      p.querySelectorAll('.painel__seq img').forEach((f) => f.classList.remove('is-on'));
    }
  }

  function ativar(alvo: HTMLElement | null) {
    grupo!.classList.toggle('tem-ativo', !!alvo);
    for (const p of paineis) {
      const on = p === alvo;
      p.classList.toggle('is-ativo', on);
      on ? tocar(p) : parar(p);
    }
  }

  // Modo mouse
  for (const p of paineis) {
    p.addEventListener('mouseenter', () => comMouse.matches && ativar(p));
    p.addEventListener('focus', () => comMouse.matches && ativar(p));
  }
  grupo.addEventListener('mouseleave', () => comMouse.matches && ativar(null));
  grupo.addEventListener('focusout', (e) => {
    if (comMouse.matches && !grupo.contains(e.relatedTarget as Node)) ativar(null);
  });

  // Modo toque: o painel mais visível toca
  let io: IntersectionObserver | null = null;
  function modoToque() {
    if (!('IntersectionObserver' in window)) return;
    io = new IntersectionObserver(
      (entradas) => {
        for (const en of entradas) {
          const p = en.target as HTMLElement;
          if (en.isIntersecting) {
            p.classList.add('is-ativo');
            tocar(p);
          } else {
            p.classList.remove('is-ativo');
            parar(p);
          }
        }
      },
      { threshold: 0.6 },
    );
    paineis.forEach((p) => io!.observe(p));
  }
  function aplicarModo() {
    io?.disconnect();
    io = null;
    ativar(null);
    if (!comMouse.matches) modoToque();
  }
  aplicarModo();
  comMouse.addEventListener('change', aplicarModo);

  // Portfólio: "ver todas"
  const botao = document.querySelector<HTMLButtonElement>('[data-portfolio-todos]');
  botao?.addEventListener('click', () => {
    document.querySelector('[data-portfolio]')?.classList.add('is-aberto');
    botao.remove();
  });
}
