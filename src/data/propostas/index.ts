/** Junta todas as propostas de src/data/propostas/clientes/. */
import type { Proposta } from './tipos';

const modulos = import.meta.glob<{ default: Proposta }>('./clientes/*.ts', { eager: true });

export const PROPOSTAS: Proposta[] = Object.values(modulos).map((m) => m.default);
