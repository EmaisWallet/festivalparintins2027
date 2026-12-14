/**
 * Abre e fecha a lista de idiomas do cabeçalho (src/components/SeletorIdioma.astro).
 * Clique ou toque na bandeira abre; Esc, clique fora ou a escolha de um idioma fecha.
 * Setas para cima/baixo navegam entre os idiomas.
 */
export function iniciarSeletorIdioma() {
  document.querySelectorAll<HTMLElement>('[data-idioma-seletor]').forEach((sel) => {
    const abrir = sel.querySelector<HTMLButtonElement>('[data-idioma-abrir]')!;
    const lista = sel.querySelector<HTMLElement>('[data-idioma-lista]')!;
    const opcoes = () => Array.from(lista.querySelectorAll<HTMLButtonElement>('[data-idioma-botao]:not(.is-on)'));

    const fechar = (devolverFoco = false) => {
      if (!sel.classList.contains('is-aberto')) return;
      sel.classList.remove('is-aberto');
      abrir.setAttribute('aria-expanded', 'false');
      window.setTimeout(() => !sel.classList.contains('is-aberto') && (lista.hidden = true), 220);
      if (devolverFoco) abrir.focus();
    };
    const mostrar = (focar = false) => {
      lista.hidden = false;
      // Um quadro depois, para a animação de entrada rodar.
      requestAnimationFrame(() => sel.classList.add('is-aberto'));
      abrir.setAttribute('aria-expanded', 'true');
      if (focar) requestAnimationFrame(() => opcoes()[0]?.focus());
    };

    abrir.addEventListener('click', (ev) => {
      ev.stopPropagation();
      if (sel.classList.contains('is-aberto')) fechar();
      else mostrar(ev.detail === 0); // pelo teclado, o foco vai para a primeira opção
    });
    lista.addEventListener('click', (ev) => {
      if ((ev.target as Element).closest('[data-idioma-botao]')) fechar(true);
    });
    document.addEventListener('click', (ev) => {
      if (!sel.contains(ev.target as Node)) fechar();
    });
    sel.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') {
        fechar(true);
        return;
      }
      if (ev.key !== 'ArrowDown' && ev.key !== 'ArrowUp') return;
      ev.preventDefault();
      if (!sel.classList.contains('is-aberto')) return mostrar(true);
      const ops = opcoes();
      const i = ops.indexOf(document.activeElement as HTMLButtonElement);
      const prox = ev.key === 'ArrowDown' ? (i + 1) % ops.length : (i - 1 + ops.length) % ops.length;
      ops[prox]?.focus();
    });
    sel.addEventListener('focusout', (ev) => {
      if (!sel.contains(ev.relatedTarget as Node | null) && ev.relatedTarget) fechar();
    });
    // Rolagem da página fecha a lista (o cabeçalho é fixo, mas o menu aberto atrapalha a leitura).
    window.addEventListener('scroll', () => fechar(), { passive: true });
  });
}
