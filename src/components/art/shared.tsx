import type { ReactNode } from 'react';

/**
 * Piezas comunes de las ilustraciones de producto (SVG plano, luz desde arriba a la izquierda).
 * Entero: viewBox 400×300. Porción: viewBox 220×200. Los ids de gradiente son iguales en todos los
 * SVG, así que da lo mismo cuál defina cada uno.
 */

export function Defs() {
  return (
    <defs>
      <linearGradient id="yx-side" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#fff" stopOpacity="0.24" />
        <stop offset="0.4" stopColor="#fff" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.32" />
      </linearGradient>
      <linearGradient id="yx-top" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0.32" />
        <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.12" />
      </linearGradient>
      <radialGradient id="yx-gloss" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

export function Shadow({ cx = 200, cy = 268, rx = 172, ry = 18 }: Partial<Record<string, number>>) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#000" opacity="0.22" />;
}

interface CylProps {
  cx?: number;
  cy: number;
  rx: number;
  ry: number;
  h: number;
  side: string;
  top: string;
  children?: ReactNode;
}

/** Cilindro en perspectiva: lateral con degradé de luz y tapa elíptica. `children` va sobre la tapa. */
export function Cyl({ cx = 200, cy, rx, ry, h, side, top, children }: CylProps) {
  const l = cx - rx;
  const r = cx + rx;
  const sidePath = `M${l} ${cy}V${cy + h}A${rx} ${ry} 0 0 0 ${r} ${cy + h}V${cy}Z`;
  return (
    <g>
      <path d={sidePath} fill={side} />
      <path d={sidePath} fill="url(#yx-side)" />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={top} />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="url(#yx-top)" />
      {children}
    </g>
  );
}

/** Franja horizontal que sigue la curvatura del lateral (capas de torta, relleno, etc.). */
export function Band({
  cx = 200,
  rx,
  ry,
  y1,
  y2,
  fill,
  opacity = 1,
}: {
  cx?: number;
  rx: number;
  ry: number;
  y1: number;
  y2: number;
  fill: string;
  opacity?: number;
}) {
  const l = cx - rx;
  const r = cx + rx;
  const d = `M${l} ${y1}V${y2}A${rx} ${ry} 0 0 0 ${r} ${y2}V${y1}A${rx} ${ry} 0 0 1 ${l} ${y1}Z`;
  return (
    <g>
      <path d={d} fill={fill} opacity={opacity} />
      <path d={d} fill="url(#yx-side)" />
    </g>
  );
}

export interface SliceLayer {
  /** Proporción de la altura de la cara cortada. */
  size: number;
  color: string;
}

interface BlockProps {
  /** De arriba hacia abajo. */
  layers: readonly SliceLayer[];
  top: string;
  /** Color de la cara lateral (corteza); por defecto, las capas oscurecidas. */
  side?: string;
  /** Alto total de la porción (máx. 100). */
  h?: number;
  children?: ReactNode;
}

/**
 * Porción como bloque en perspectiva: cara cortada al frente con sus capas, lateral oscuro y tapa.
 * Apoya en y = 160. `children` va sobre la tapa (decoración de la porción).
 */
export function SliceBlock({ layers, top, side, h = 86, children }: BlockProps) {
  const y0 = 160 - h;
  const rows = layers.map((layer, i) => ({
    y: y0 + layers.slice(0, i).reduce((sum, l) => sum + l.size * h, 0),
    height: layer.size * h,
    color: layer.color,
  }));
  return (
    <g>
      <ellipse cx="108" cy="180" rx="98" ry="11" fill="#000" opacity="0.22" />
      {rows.map((row) => (
        <rect key={row.y} x="30" y={row.y} width="140" height={row.height + 0.5} fill={row.color} />
      ))}
      <g>
        <path d={`M170 ${y0}L200 ${y0 - 26}V${134}L170 160Z`} fill={side ?? rows[0]?.color} />
        <path d={`M170 ${y0}L200 ${y0 - 26}V${134}L170 160Z`} fill="#000" opacity="0.28" />
      </g>
      <path d={`M30 ${y0}L60 ${y0 - 26}H200L170 ${y0}Z`} fill={top} />
      <path d={`M30 ${y0}L60 ${y0 - 26}H200L170 ${y0}Z`} fill="url(#yx-top)" />
      <rect x="30" y={y0} width="140" height={h} fill="url(#yx-side)" opacity="0.7" />
      {children}
    </g>
  );
}

/** Pseudoaleatorio determinista (mulberry32): las ilustraciones no cambian entre renders. */
export function rng(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Y del borde frontal de una elipse en la columna `x` (para apoyar cosas sobre el lateral). */
export function frontY(x: number, cx: number, cy: number, rx: number, ry: number): number {
  const k = Math.max(0, 1 - ((x - cx) / rx) ** 2);
  return cy + ry * Math.sqrt(k);
}

/** Punto sobre una elipse (ángulo en grados, 0 = derecha, 90 = frente). */
export function onEllipse(cx: number, cy: number, rx: number, ry: number, deg: number) {
  const t = (deg * Math.PI) / 180;
  return { x: cx + rx * Math.cos(t), y: cy + ry * Math.sin(t) };
}
