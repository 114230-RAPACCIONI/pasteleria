import type { ReactNode } from 'react';
import { Cyl, Defs, Shadow, SliceBlock, onEllipse, rng } from './shared';

const CX = 200;
const CY = 150;
const RX = 168;
const RY = 46;
const FILL_RX = 146;
const FILL_RY = 36;
const FILL_CY = 146;

interface BaseProps {
  crust: string;
  rim: string;
  fill: string;
  /** Va sobre el relleno. */
  children?: ReactNode;
  /** Va sobre todo el pastel (por ejemplo, el borde). */
  clipId?: string;
  /** Recorta lo que va sobre el relleno a su elipse (no para lo que sobresale: merengue, frutillas). */
  clip?: boolean;
}

/** Tarta en molde acanalado: lateral con pliegues, borde de masa y relleno elíptico. */
function TartBase({ crust, rim, fill, children, clipId = 'yx-tart-fill', clip = true }: BaseProps) {
  const flutes = Array.from({ length: 21 }, (_, i) => onEllipse(CX, CY, RX, RY, 8 + i * 8.2));
  return (
    <svg viewBox="0 0 400 300" focusable="false">
      <Defs />
      <defs>
        <clipPath id={clipId}>
          <ellipse cx={CX} cy={FILL_CY} rx={FILL_RX} ry={FILL_RY} />
        </clipPath>
      </defs>
      <Shadow cy={262} rx={176} ry={18} />
      <Cyl cy={CY} rx={RX} ry={RY} h={54} side={crust} top={rim}>
        {flutes.map((p, i) => (
          <path
            key={i}
            d={`M${p.x} ${p.y}V${p.y + 54 - (RY - (p.y - CY)) * 0.0}`}
            stroke="#000"
            strokeWidth="2.4"
            opacity="0.16"
          />
        ))}
        <ellipse
          cx={CX}
          cy={CY - 1}
          rx={RX - 6}
          ry={RY - 5}
          fill="none"
          stroke="#fff"
          strokeWidth="2"
          opacity="0.28"
        />
        <ellipse cx={CX} cy={FILL_CY} rx={FILL_RX} ry={FILL_RY} fill={fill} />
        <ellipse cx={CX} cy={FILL_CY} rx={FILL_RX} ry={FILL_RY} fill="url(#yx-top)" />
        <g clipPath={clip ? `url(#${clipId})` : undefined}>{children}</g>
      </Cyl>
    </svg>
  );
}

/* ---------------- lemon pie ---------------- */

function MeringuePeak({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d="M-15 0Q-14 -14 -6 -22Q-4 -34 2 -46Q8 -30 9 -22Q16 -14 15 0Q0 8 -15 0Z"
        fill="#FFF7E8"
      />
      <path d="M-3 -34Q2 -46 2 -46Q8 -30 9 -22Q4 -26 -3 -34Z" fill="#E0A458" />
      <path
        d="M-8 -14Q-6 -20 -4 -22"
        stroke="#fff"
        strokeWidth="2.4"
        fill="none"
        opacity="0.8"
        strokeLinecap="round"
      />
      <path d="M8 -12Q12 -16 10 -22Q14 -10 9 -2Z" fill="#E0B070" opacity="0.7" />
    </g>
  );
}

export function LemonPieWhole() {
  const rand = rng(2);
  const peaks = Array.from({ length: 22 }, () => {
    const a = rand() * Math.PI * 2;
    const d = Math.sqrt(rand());
    return {
      x: CX + Math.cos(a) * 126 * d,
      y: FILL_CY + 6 + Math.sin(a) * 28 * d,
      s: 0.8 + rand() * 0.55,
    };
  }).sort((a, b) => a.y - b.y);
  return (
    <TartBase crust="#E0A458" rim="#C98A3A" fill="#FFF3C8" clip={false}>
      <ellipse cx={CX} cy={FILL_CY} rx={FILL_RX} ry={FILL_RY} fill="#FFF7E8" />
      {peaks.map((p, i) => (
        <MeringuePeak key={i} x={p.x} y={p.y} s={p.s} />
      ))}
    </TartBase>
  );
}

export function LemonPieSlice() {
  return (
    <svg viewBox="0 0 220 200" focusable="false">
      <Defs />
      <SliceBlock
        top="#FFF7E8"
        side="#E0A458"
        layers={[
          { size: 0.38, color: '#FFF7E8' },
          { size: 0.34, color: '#F5DC4A' },
          { size: 0.28, color: '#E0A458' },
        ]}
        h={74}
      >
        <path
          d="M30 90q12 -12 24 0q12 -12 24 0q12 -12 24 0q12 -12 24 0q12 -12 24 0V96H30Z"
          fill="#FFF7E8"
        />
        <MeringuePeak x={78} y={80} s={0.9} />
        <MeringuePeak x={124} y={76} s={1} />
        <MeringuePeak x={160} y={84} s={0.8} />
      </SliceBlock>
    </svg>
  );
}

/* ---------------- key lime pie ---------------- */

function LimeWheel({ x, y, r = 15 }: { x: number; y: number; r?: number }) {
  const segments = Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4);
  return (
    <g>
      <ellipse cx={x} cy={y} rx={r} ry={r * 0.72} fill="#5FA02A" />
      <ellipse cx={x} cy={y} rx={r - 3} ry={(r - 3) * 0.72} fill="#D6EC8E" />
      {segments.map((a) => (
        <path
          key={a}
          d={`M${x} ${y}L${x + Math.cos(a) * (r - 4)} ${y + Math.sin(a) * (r - 4) * 0.72}`}
          stroke="#fff"
          strokeWidth="1.6"
          opacity="0.9"
        />
      ))}
      <ellipse
        cx={x - r * 0.3}
        cy={y - r * 0.2}
        rx={r * 0.3}
        ry={r * 0.14}
        fill="#fff"
        opacity="0.5"
      />
    </g>
  );
}

function Rosette({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx="15" ry="9.5" fill="#FFFDF4" />
      <ellipse cx={x} cy={y} rx="15" ry="9.5" fill="url(#yx-top)" />
      <path
        d={`M${x - 9} ${y + 1}q4 -7 9 -3q5 -4 9 3`}
        stroke="#EADFC8"
        strokeWidth="1.8"
        fill="none"
      />
      <path d={`M${x - 4} ${y - 2}q4 -3 8 0`} stroke="#EADFC8" strokeWidth="1.6" fill="none" />
    </g>
  );
}

export function KeyLimeWhole() {
  const ring = Array.from({ length: 12 }, (_, i) =>
    onEllipse(CX, FILL_CY, FILL_RX - 18, FILL_RY - 9, 200 + i * 30),
  ).sort((a, b) => a.y - b.y);
  const zest = Array.from({ length: 30 }, (_, i) => {
    const r = rng(40 + i);
    return { x: CX + (r() - 0.5) * 190, y: FILL_CY + (r() - 0.5) * 44 };
  });
  return (
    <TartBase crust="#B8763C" rim="#9C5E28" fill="#C9DF72" clip={false}>
      <ellipse cx={CX} cy={FILL_CY} rx={FILL_RX - 4} ry={FILL_RY - 3} fill="#D4E67C" />
      {zest.map((z, i) => (
        <ellipse key={i} cx={z.x} cy={z.y} rx="3" ry="1.2" fill="#6FAE2A" opacity="0.8" />
      ))}
      {ring.map((p, i) => (
        <Rosette key={i} x={p.x} y={p.y} />
      ))}
      <LimeWheel x={CX - 46} y={FILL_CY - 4} />
      <LimeWheel x={CX + 44} y={FILL_CY + 6} r={14} />
    </TartBase>
  );
}

export function KeyLimeSlice() {
  return (
    <svg viewBox="0 0 220 200" focusable="false">
      <Defs />
      <SliceBlock
        top="#FFFDF4"
        side="#A8672C"
        layers={[
          { size: 0.2, color: '#FFFDF4' },
          { size: 0.46, color: '#C9DF72' },
          { size: 0.34, color: '#A8672C' },
        ]}
        h={70}
      >
        <Rosette x={78} y={78} />
        <Rosette x={150} y={80} />
        <LimeWheel x={116} y={76} r={14} />
        <g fill="#6FAE2A" opacity="0.8">
          <ellipse cx="60" cy="112" rx="3" ry="1.2" />
          <ellipse cx="102" cy="120" rx="3" ry="1.2" />
          <ellipse cx="140" cy="108" rx="3" ry="1.2" />
        </g>
      </SliceBlock>
    </svg>
  );
}

/* ---------------- streusel de peras ---------------- */

export function StreuselWhole() {
  const rand = rng(9);
  const crumbs = Array.from({ length: 120 }, () => {
    const a = rand() * Math.PI * 2;
    const d = Math.sqrt(rand());
    return {
      x: CX + Math.cos(a) * 144 * d,
      y: FILL_CY + Math.sin(a) * 35 * d,
      r: 2.6 + rand() * 4.4,
      k: rand(),
    };
  }).sort((a, b) => a.y - b.y);
  return (
    <TartBase crust="#D99A4E" rim="#B87430" fill="#E9D391">
      {[-84, -30, 30, 84].map((dx, i) => (
        <path
          key={dx}
          d={`M${CX + dx - 26} ${FILL_CY + (i % 2 ? 8 : -4)}q18 -22 52 0q-20 12 -52 0z`}
          fill="#F0E0A0"
          stroke="#C9A860"
          strokeWidth="1.5"
        />
      ))}
      {crumbs.map((c, i) => (
        <g key={i}>
          <ellipse cx={c.x} cy={c.y + 1.4} rx={c.r} ry={c.r * 0.6} fill="#8A5A2B" opacity="0.5" />
          <ellipse
            cx={c.x}
            cy={c.y}
            rx={c.r}
            ry={c.r * 0.62}
            fill={c.k > 0.55 ? '#E0AC62' : c.k > 0.25 ? '#C98A3A' : '#F0C98A'}
          />
        </g>
      ))}
    </TartBase>
  );
}

export function StreuselSlice() {
  const rand = rng(14);
  const crumbs = Array.from({ length: 30 }, () => ({
    x: 40 + rand() * 150,
    y: 50 + rand() * 40,
    r: 2.4 + rand() * 3.2,
    k: rand(),
  }));
  return (
    <svg viewBox="0 0 220 200" focusable="false">
      <Defs />
      <SliceBlock
        top="#D9A25A"
        side="#B87430"
        layers={[
          { size: 0.3, color: '#D9A25A' },
          { size: 0.36, color: '#E9D391' },
          { size: 0.34, color: '#D99A4E' },
        ]}
        h={74}
      >
        <path
          d="M44 106q20 -12 44 0q-18 10 -44 0z"
          fill="#F0E0A0"
          stroke="#C9A860"
          strokeWidth="1.4"
        />
        <path
          d="M110 112q22 -12 46 0q-20 10 -46 0z"
          fill="#F0E0A0"
          stroke="#C9A860"
          strokeWidth="1.4"
        />
        {crumbs.map((c, i) => (
          <ellipse
            key={i}
            cx={c.x}
            cy={c.y}
            rx={c.r}
            ry={c.r * 0.62}
            fill={c.k > 0.5 ? '#E0AC62' : '#B87430'}
          />
        ))}
      </SliceBlock>
    </svg>
  );
}

/* ---------------- tarta de frutilla ---------------- */

function Strawberry({
  x,
  y,
  s = 1,
  flip = false,
}: {
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M0 -16C-17 -16 -19 6 0 20C19 6 17 -16 0 -16Z" fill="#D9173F" />
      <path d="M0 -10C-9 -10 -10 4 0 13C10 4 9 -10 0 -10Z" fill="#F46A7E" />
      <path d="M0 -6C-4 -6 -4 2 0 6C4 2 4 -6 0 -6Z" fill="#FFD7DC" />
      <g fill="#FFE9A8">
        <ellipse cx="-9" cy="-4" rx="1.3" ry="2" />
        <ellipse cx="9" cy="-4" rx="1.3" ry="2" />
        <ellipse cx="-6" cy="6" rx="1.3" ry="2" />
        <ellipse cx="6" cy="6" rx="1.3" ry="2" />
      </g>
      <path d="M-10 -15Q0 -26 10 -15Q4 -14 0 -18Q-4 -14 -10 -15Z" fill="#3F8F32" />
      <path
        d="M-9 -8Q-6 -14 -3 -13"
        stroke="#fff"
        strokeWidth="2.2"
        fill="none"
        opacity="0.5"
        strokeLinecap="round"
      />
    </g>
  );
}

export function FrutillaWhole() {
  const outer = Array.from({ length: 12 }, (_, i) => ({
    ...onEllipse(CX, FILL_CY, 118, 27, 190 + i * 30),
    i,
  }));
  const inner = Array.from({ length: 6 }, (_, i) => ({
    ...onEllipse(CX, FILL_CY - 1, 56, 14, 10 + i * 60),
    i,
  }));
  const all = [...outer, ...inner.map((p) => ({ ...p, i: p.i + 20 }))].sort((a, b) => a.y - b.y);
  return (
    <TartBase crust="#E0A458" rim="#C98A3A" fill="#FFF1C2" clip={false}>
      <ellipse cx={CX} cy={FILL_CY} rx={FILL_RX - 8} ry={FILL_RY - 6} fill="#FFF6D6" />
      {all.map((p) => (
        <Strawberry key={p.i} x={p.x} y={p.y} s={p.i >= 20 ? 0.9 : 1.05} flip={p.i % 2 === 0} />
      ))}
      <Strawberry x={CX} y={FILL_CY - 2} s={1.1} />
    </TartBase>
  );
}

export function FrutillaSlice() {
  return (
    <svg viewBox="0 0 220 200" focusable="false">
      <Defs />
      <SliceBlock
        top="#FFF6D6"
        side="#E0A458"
        layers={[
          { size: 0.1, color: '#F46A7E' },
          { size: 0.5, color: '#FFF1C2' },
          { size: 0.4, color: '#E0A458' },
        ]}
        h={64}
      >
        <Strawberry x={88} y={90} s={0.95} />
        <Strawberry x={134} y={86} s={0.9} flip />
      </SliceBlock>
    </svg>
  );
}

/* ---------------- tarta de coco y dulce de leche ---------------- */

export function CocoDdlWhole() {
  const rand = rng(31);
  const flakes = Array.from({ length: 110 }, () => {
    const a = rand() * Math.PI * 2;
    const d = Math.sqrt(rand());
    return {
      x: CX + Math.cos(a) * 146 * d,
      y: FILL_CY + Math.sin(a) * 36 * d,
      a: rand() * 180,
      k: rand(),
    };
  }).sort((a, b) => a.y - b.y);
  return (
    <TartBase crust="#D99A4E" rim="#B87430" fill="#B8702A">
      <ellipse cx={CX} cy={FILL_CY} rx={FILL_RX} ry={FILL_RY} fill="#B8702A" />
      <path
        d="M70 140Q110 128 150 146T250 140T330 150"
        stroke="#7A3F14"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M80 158Q130 146 190 160T310 158"
        stroke="#7A3F14"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        opacity="0.7"
      />
      {flakes.map((f, i) => (
        <path
          key={i}
          d={`M${f.x - 5} ${f.y}q5 -4 10 0q-5 3 -10 0z`}
          fill={f.k > 0.6 ? '#FFF4DE' : f.k > 0.25 ? '#F0D9A8' : '#D9A862'}
          transform={`rotate(${f.a} ${f.x} ${f.y})`}
        />
      ))}
    </TartBase>
  );
}

export function CocoDdlSlice() {
  const rand = rng(77);
  const flakes = Array.from({ length: 22 }, () => ({
    x: 40 + rand() * 150,
    y: 50 + rand() * 22,
    a: rand() * 180,
    k: rand(),
  }));
  return (
    <svg viewBox="0 0 220 200" focusable="false">
      <Defs />
      <SliceBlock
        top="#B8702A"
        side="#D99A4E"
        layers={[
          { size: 0.2, color: '#FFF4DE' },
          { size: 0.42, color: '#B8702A' },
          { size: 0.38, color: '#D99A4E' },
        ]}
        h={72}
      >
        <path
          d="M54 62Q80 54 108 64T170 60"
          stroke="#7A3F14"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          opacity="0.8"
        />
        {flakes.map((f, i) => (
          <path
            key={i}
            d={`M${f.x - 4} ${f.y}q4 -3 8 0q-4 2.5 -8 0z`}
            fill={f.k > 0.5 ? '#FFF4DE' : '#D9A862'}
            transform={`rotate(${f.a} ${f.x} ${f.y})`}
          />
        ))}
      </SliceBlock>
    </svg>
  );
}

/* ---------------- tarta de ricota ---------------- */

export function RicotaWhole() {
  const rand = rng(61);
  const spots = Array.from({ length: 16 }, () => ({
    x: CX + (rand() - 0.5) * 270,
    y: FILL_CY + (rand() - 0.5) * 60,
    r: 3 + rand() * 5,
  }));
  const lines = Array.from({ length: 15 }, (_, i) => -210 + i * 30);
  return (
    <TartBase crust="#E0A458" rim="#C98A3A" fill="#FFF4D6">
      <ellipse cx={CX} cy={FILL_CY} rx={FILL_RX} ry={FILL_RY} fill="#FFF4D6" />
      {spots.map((s, i) => (
        <ellipse key={i} cx={s.x} cy={s.y} rx={s.r} ry={s.r * 0.6} fill="#EBCB86" opacity="0.65" />
      ))}
      {lines.map((o) => (
        <g key={o}>
          <path
            d={`M${CX + o} ${FILL_CY + 44}L${CX + o + 90} ${FILL_CY - 44}`}
            stroke="#C98A3A"
            strokeWidth="13"
            strokeLinecap="butt"
          />
          <path
            d={`M${CX + o} ${FILL_CY + 44}L${CX + o + 90} ${FILL_CY - 44}`}
            stroke="#E8B467"
            strokeWidth="9"
            strokeLinecap="butt"
          />
          <path
            d={`M${CX + o + 90} ${FILL_CY + 44}L${CX + o} ${FILL_CY - 44}`}
            stroke="#C98A3A"
            strokeWidth="13"
            strokeLinecap="butt"
          />
          <path
            d={`M${CX + o + 90} ${FILL_CY + 44}L${CX + o} ${FILL_CY - 44}`}
            stroke="#E8B467"
            strokeWidth="9"
            strokeLinecap="butt"
          />
        </g>
      ))}
    </TartBase>
  );
}

export function RicotaSlice() {
  return (
    <svg viewBox="0 0 220 200" focusable="false">
      <Defs />
      <SliceBlock
        top="#E8B467"
        side="#E0A458"
        layers={[
          { size: 0.18, color: '#E8B467' },
          { size: 0.46, color: '#FFF4D6' },
          { size: 0.36, color: '#E0A458' },
        ]}
        h={72}
      >
        <g stroke="#C98A3A" strokeWidth="5" opacity="0.8">
          <path d="M60 62L84 88" />
          <path d="M100 62L124 88" />
          <path d="M140 62L164 88" />
          <path d="M96 62L72 88" />
          <path d="M136 62L112 88" />
          <path d="M176 62L152 88" />
        </g>
        <g fill="#EBCB86" opacity="0.8">
          <ellipse cx="60" cy="116" rx="4" ry="2.4" />
          <ellipse cx="104" cy="124" rx="5" ry="2.4" />
          <ellipse cx="144" cy="112" rx="4" ry="2.4" />
        </g>
      </SliceBlock>
    </svg>
  );
}
