import type { SceneTheme } from '@/data/products';

export const TBD_PRICE = '[A DEFINIR]';

/** Variables CSS de tema que se inyectan en el contenedor del escenario (ver tokens.css). */
export function themeVars(theme: SceneTheme): Record<`--${string}`, string> {
  const [from, mid, to] = theme.gradient;
  return {
    '--scene-from': from,
    '--scene-mid': mid,
    '--scene-to': to,
    '--scene-fg': theme.foreground,
    '--scene-accent': theme.accent,
    '--scene-accent-fg': theme.accentForeground,
  };
}

/** Precio en pesos argentinos, o el marcador visible si todavía no está definido. */
/** Precio del formato elegido; si el producto no tiene precio por formato, el base. */
export function priceFor(
  product: { price: number | null; formatPrices?: Readonly<Record<string, number>> },
  format: string | undefined,
): number | null {
  return (format ? product.formatPrices?.[format] : undefined) ?? product.price;
}

export function formatPrice(price: number | null): string {
  if (price === null) return TBD_PRICE;
  return `$ ${price.toLocaleString('es-AR')}`;
}

/** Etiqueta de posición: «01 / 04 — TORTAS». `index` es base 0. */
export function sceneLabel(index: number, total: number, label: string): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(index + 1)} / ${pad(total)} — ${label.toUpperCase()}`;
}

/** Índice de escena (base 0) para un progreso 0..1 del escenario. Cambia a mitad de cada transición. */
export function sceneIndexAt(progress: number, count: number): number {
  if (count <= 0) return 0;
  const clamped = Math.min(1, Math.max(0, progress));
  return Math.min(count - 1, Math.floor(clamped * count));
}

/** Cuánto se llenó el segmento `index` de la barra de progreso (0..1, lineal). */
export function segmentFill(progress: number, count: number, index: number): number {
  return Math.min(1, Math.max(0, progress * count - index));
}

/**
 * Posición de scroll donde la escena `index` está «asentada»: el centro de su tramo, lejos de las
 * ventanas de transición que ocurren en los límites entre tramos.
 */
export function scrollPositionForScene(
  index: number,
  count: number,
  start: number,
  end: number,
): number {
  if (count <= 0) return start;
  const target = Math.min(count - 1, Math.max(0, index));
  return start + ((end - start) * (target + 0.5)) / count;
}

/** Etiquetas largas se parten en dos líneas por el espacio más cercano al medio. */
export function nameLines(label: string, maxSingleLine = 12): string[] {
  if (label.length <= maxSingleLine || !label.includes(' ')) return [label];
  const mid = label.length / 2;
  let best = -1;
  for (let i = 0; i < label.length; i += 1) {
    if (label[i] === ' ' && (best === -1 || Math.abs(i - mid) < Math.abs(best - mid))) best = i;
  }
  return [label.slice(0, best), label.slice(best + 1)];
}

/** Cantidad de caracteres de la línea más larga: el CSS dimensiona el nombre gigante con esto. */
export function nameChars(lines: readonly string[]): number {
  return Math.max(1, ...lines.map((line) => line.length));
}

/** Degradé de una escena como valor CSS `background` (para miniaturas; el escenario usa variables). */
export function gradientCss(theme: SceneTheme): string {
  const [from, mid, to] = theme.gradient;
  return `linear-gradient(160deg, ${from}, ${mid}, ${to})`;
}
