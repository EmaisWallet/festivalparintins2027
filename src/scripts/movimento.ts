/** Revelação no scroll, cabeçalho sólido e vídeos que só tocam quando visíveis. */
export function iniciarMovimento() {
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const revelar = document.querySelectorAll('.revela');
  if (!('IntersectionObserver' in window) || reduz) {
    revelar.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver(
      (entradas) => {
        for (const en of entradas) {
          if (en.isIntersecting) {
            en.target.classList.add('is-in');
            io.unobserve(en.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    revelar.forEach((el) => io.observe(el));
  }

  const topo = document.querySelector('.topo');
  const marcar = () => topo?.classList.toggle('is-solid', scrollY > 40);
  marcar();
  addEventListener('scroll', marcar, { passive: true });

  // Vídeos: carregam e tocam só na tela; pausam fora dela.
  const videos = document.querySelectorAll<HTMLVideoElement>('video[data-src]');
  if ('IntersectionObserver' in window) {
    const vio = new IntersectionObserver(
      (entradas) => {
        for (const en of entradas) {
          const v = en.target as HTMLVideoElement;
          if (en.isIntersecting) {
            if (!v.src) v.src = v.dataset.src!;
            if (!reduz) v.play().catch(() => {});
          } else {
            v.pause();
          }
        }
      },
      { threshold: 0.25 },
    );
    videos.forEach((v) => vio.observe(v));
  }
}
