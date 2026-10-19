import { Band, Cyl, Defs, Shadow, SliceBlock, frontY, onEllipse, rng } from './shared';

const CX = 200;
const CY = 104;
const RX = 164;
const RY = 44;
const H = 124;

/** Puntos al azar dentro de una elipse (migas, nueces, virutas). */
function scatter(seed: number, n: number, cx: number, cy: number, rx: number, ry: number) {
  const rand = rng(seed);
  return Array.from({ length: n }, () => {
    const a = rand() * Math.PI * 2;
    const d = Math.sqrt(rand());
    return { x: cx + Math.cos(a) * rx * d, y: cy + Math.sin(a) * ry * d, r: rand(), k: rand() };
  });
}

/** Puntos al azar sobre el lateral frontal (entre dos alturas relativas). */
function scatterSide(seed: number, n: number, y1: number, y2: number) {
  const rand = rng(seed);
  return Array.from({ length: n }, () => {
    const x = CX - RX + 8 + rand() * (RX * 2 - 16);
    const y = frontY(x, CX, CY, RX, RY) + y1 + rand() * (y2 - y1);
    return { x, y, r: rand(), k: rand() };
  });
}

/* ---------------- carrot cake ---------------- */

export function CarrotWhole() {
  const walnuts = scatter(11, 9, CX, CY - 2, 118, 28);
  const bits = scatterSide(5, 34, 6, H - 8);
  return (
    <svg viewBox="0 0 400 300" focusable="false">
      <Defs />
      <Shadow />
      <Cyl cy={CY} rx={RX} ry={RY} h={H} side="#B8662E" top="#FFF7E8">
        <Band rx={RX} ry={RY} y1={CY + 34} y2={CY + 48} fill="#FFF3DC" />
        <Band rx={RX} ry={RY} y1={CY + 78} y2={CY + 92} fill="#FFF3DC" />
        {bits.map((b, i) => (
          <ellipse
            key={i}
            cx={b.x}
            cy={b.y}
            rx={3 + b.r * 3}
            ry={1.8 + b.r}
            fill={b.k > 0.5 ? '#E0833A' : '#8A4A1F'}
            opacity="0.7"
          />
        ))}
        <Band rx={RX} ry={RY} y1={CY} y2={CY + 14} fill="#FFF7E8" />
        <ellipse cx={CX} cy={CY} rx={RX - 14} ry={RY - 10} fill="#FFFFFF" opacity="0.5" />
        {walnuts.map((w, i) => (
          <path
            key={i}
            d={`M${w.x - 9} ${w.y}q4 -8 11 -6q7 1 6 7q-4 6 -12 5q-6 -1 -5 -6z`}
            fill={w.k > 0.5 ? '#C9A27A' : '#A8794A'}
          />
        ))}
        {[-40, 0, 40].map((dx, i) => (
          <g
            key={dx}
            transform={`translate(${CX + dx} ${CY - 6 + (i === 1 ? -4 : 6)}) rotate(${dx / 2 - 10})`}
          >
            <path d="M-6 -18Q0 -26 6 -18L2 12Q0 17 -2 12Z" fill="#F28A2E" />
            <path
              d="M-5 -16Q-1 -24 0 -22"
              stroke="#FFC37A"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M-2 -18Q-8 -34 -14 -28Q-8 -22 -2 -18ZM2 -18Q8 -34 14 -28Q8 -22 2 -18Z"
              fill="#4C9A3A"
            />
          </g>
        ))}
      </Cyl>
    </svg>
  );
}

export function CarrotSlice() {
  const bits = scatter(3, 16, 100, 118, 66, 34);
  return (
    <svg viewBox="0 0 220 200" focusable="false">
      <Defs />
      <SliceBlock
        top="#FFF7E8"
        side="#B8662E"
        layers={[
          { size: 0.12, color: '#FFF3DC' },
          { size: 0.24, color: '#B8662E' },
          { size: 0.11, color: '#FFF3DC' },
          { size: 0.26, color: '#B8662E' },
          { size: 0.11, color: '#FFF3DC' },
          { size: 0.16, color: '#B8662E' },
        ]}
      >
        {bits.map((b, i) => (
          <ellipse
            key={i}
            cx={b.x}
            cy={b.y}
            rx={2.4 + b.r * 2}
            ry={1.6}
            fill={b.k > 0.5 ? '#E0833A' : '#8A4A1F'}
            opacity="0.75"
          />
        ))}
        <path d="M96 66q4 -8 11 -6q7 1 6 7q-4 6 -12 5q-6 -1 -5 -6z" fill="#C9A27A" />
        <g transform="translate(128 74) rotate(-18)">
          <path d="M-5 -13Q0 -20 5 -13L2 8Q0 12 -2 8Z" fill="#F28A2E" />
          <path
            d="M-1 -13Q-6 -26 -11 -21Q-6 -16 -1 -13ZM1 -13Q6 -26 11 -21Q6 -16 1 -13Z"
            fill="#4C9A3A"
          />
        </g>
      </SliceBlock>
    </svg>
  );
}

/* ---------------- matilda ---------------- */

export function MatildaWhole() {
  const drips = [-142, -108, -70, -30, 14, 52, 96, 132].map((x, i) => {
    const px = CX + x;
    return { x: px, y: frontY(px, CX, CY, RX, RY), len: [34, 20, 44, 26, 38, 18, 40, 28][i] ?? 24 };
  });
  return (
    <svg viewBox="0 0 400 300" focusable="false">
      <Defs />
      <Shadow />
      <Cyl cy={CY} rx={RX} ry={RY} h={H} side="#4A2417" top="#2B120C">
        <Band rx={RX} ry={RY} y1={CY + 52} y2={CY + 66} fill="#D9A05B" />
        <Band rx={RX} ry={RY} y1={CY + 96} y2={CY + 108} fill="#D9A05B" />
        <Band rx={RX} ry={RY} y1={CY} y2={CY + 20} fill="#2B120C" />
        {drips.map((d) => (
          <g key={d.x}>
            <rect x={d.x - 8} y={d.y - 2} width="16" height={d.len} rx="8" fill="#2B120C" />
            <rect
              x={d.x - 4}
              y={d.y + 2}
              width="3"
              height={d.len - 12}
              rx="1.5"
              fill="#fff"
              opacity="0.18"
            />
          </g>
        ))}
        <ellipse cx={CX} cy={CY} rx={RX - 12} ry={RY - 8} fill="#3A1A10" />
        <ellipse cx={CX - 40} cy={CY - 10} rx="70" ry="9" fill="#fff" opacity="0.14" />
        {[-60, -20, 22, 62].map((dx, i) => (
          <g key={dx}>
            <circle cx={CX + dx} cy={CY + (i % 2 ? 6 : -4)} r="13" fill="#6A3B22" />
            <circle
              cx={CX + dx - 4}
              cy={CY + (i % 2 ? 2 : -8)}
              r="4.5"
              fill="#fff"
              opacity="0.35"
            />
          </g>
        ))}
      </Cyl>
    </svg>
  );
}

export function MatildaSlice() {
  return (
    <svg viewBox="0 0 220 200" focusable="false">
      <Defs />
      <SliceBlock
        top="#2B120C"
        side="#4A2417"
        layers={[
          { size: 0.2, color: '#2B120C' },
          { size: 0.22, color: '#4A2417' },
          { size: 0.1, color: '#D9A05B' },
          { size: 0.22, color: '#4A2417' },
          { size: 0.1, color: '#D9A05B' },
          { size: 0.16, color: '#4A2417' },
        ]}
      >
        <path
          d="M30 74H170V84q-8 6 -14 0q-6 14 -14 0q-6 18 -14 0q-8 8 -16 0q-6 12 -14 0q-8 8 -14 0q-6 10 -14 0q-8 8 -16 0q-6 6 -8 0Z"
          fill="#2B120C"
        />
        <circle cx="116" cy="62" r="11" fill="#6A3B22" />
        <circle cx="112" cy="58" r="3.6" fill="#fff" opacity="0.35" />
      </SliceBlock>
    </svg>
  );
}

/* ---------------- red velvet ---------------- */

export function RedVelvetWhole() {
  const crumbs = scatter(21, 26, CX, CY, 96, 24);
  return (
    <svg viewBox="0 0 400 300" focusable="false">
      <Defs />
      <Shadow />
      <Cyl cy={CY} rx={RX} ry={RY} h={H} side="#B3122E" top="#FFF7EC">
        <Band rx={RX} ry={RY} y1={CY + 28} y2={CY + 40} fill="#FFF3E4" />
        <Band rx={RX} ry={RY} y1={CY + 64} y2={CY + 76} fill="#FFF3E4" />
        <Band rx={RX} ry={RY} y1={CY + 100} y2={CY + 112} fill="#FFF3E4" />
        <Band rx={RX} ry={RY} y1={CY} y2={CY + 10} fill="#FFF7EC" />
        <ellipse cx={CX} cy={CY} rx={RX - 16} ry={RY - 12} fill="#FFFFFF" opacity="0.55" />
        {crumbs.map((c, i) => (
          <circle
            key={i}
            cx={c.x}
            cy={c.y}
            r={2 + c.r * 3.2}
            fill={c.k > 0.4 ? '#C41434' : '#8E0D24'}
          />
        ))}
      </Cyl>
    </svg>
  );
}

export function RedVelvetSlice() {
  const crumbs = scatter(8, 10, 128, 62, 48, 10);
  return (
    <svg viewBox="0 0 220 200" focusable="false">
      <Defs />
      <SliceBlock
        top="#FFF7EC"
        side="#B3122E"
        layers={[
          { size: 0.06, color: '#FFF7EC' },
          { size: 0.2, color: '#B3122E' },
          { size: 0.13, color: '#FFF3E4' },
          { size: 0.2, color: '#B3122E' },
          { size: 0.13, color: '#FFF3E4' },
          { size: 0.28, color: '#B3122E' },
        ]}
      >
        {crumbs.map((c, i) => (
          <circle
            key={i}
            cx={c.x}
            cy={c.y}
            r={1.8 + c.r * 2.4}
            fill={c.k > 0.4 ? '#C41434' : '#8E0D24'}
          />
        ))}
      </SliceBlock>
    </svg>
  );
}

/* ---------------- selva negra ---------------- */

export function SelvaNegraWhole() {
  const shavings = scatterSide(33, 90, 0, H - 4);
  const topShavings = scatter(4, 36, CX, CY, 100, 26);
  const rosettes = Array.from({ length: 12 }, (_, i) => ({
    ...onEllipse(CX, CY + 2, RX - 24, RY - 9, 200 + i * 30),
    i,
  }));
  return (
    <svg viewBox="0 0 400 300" focusable="false">
      <Defs />
      <Shadow />
      <Cyl cy={CY} rx={RX} ry={RY} h={H} side="#3A1A12" top="#FFF6EA">
        <Band rx={RX} ry={RY} y1={CY + 56} y2={CY + 64} fill="#FFF6EA" opacity={0.9} />
        {shavings.map((s, i) => (
          <rect
            key={i}
            x={s.x - 4}
            y={s.y - 1.4}
            width={4 + s.r * 6}
            height="2.8"
            rx="1.4"
            fill={s.k > 0.5 ? '#6A3B2C' : '#24100B'}
            transform={`rotate(${(s.k - 0.5) * 80} ${s.x} ${s.y})`}
          />
        ))}
        <ellipse cx={CX} cy={CY} rx={RX - 20} ry={RY - 10} fill="#FFFFFF" opacity="0.55" />
        {topShavings.map((s, i) => (
          <rect
            key={i}
            x={s.x - 4}
            y={s.y - 1.5}
            width={5 + s.r * 7}
            height="3"
            rx="1.5"
            fill={s.k > 0.45 ? '#3A1A12' : '#6A3B2C'}
            transform={`rotate(${(s.k - 0.5) * 120} ${s.x} ${s.y})`}
          />
        ))}
        {rosettes
          .filter((p) => p.y < CY + RY)
          .sort((a, b) => a.y - b.y)
          .map((p) => (
            <g key={p.i}>
              <ellipse cx={p.x} cy={p.y} rx="15" ry="9" fill="#FFFFFF" />
              <ellipse cx={p.x} cy={p.y} rx="15" ry="9" fill="url(#yx-top)" />
              <path
                d={`M${p.x - 8} ${p.y + 1}q4 -6 8 -2q4 -4 8 2`}
                stroke="#E9DCCB"
                strokeWidth="1.6"
                fill="none"
              />
              {p.i % 3 === 0 ? (
                <g>
                  <path
                    d={`M${p.x} ${p.y - 12}q4 -9 9 -10`}
                    stroke="#4C7A2A"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <circle cx={p.x} cy={p.y - 6} r="9" fill="#8C0E22" />
                  <circle cx={p.x - 3} cy={p.y - 9} r="3" fill="#fff" opacity="0.5" />
                </g>
              ) : null}
            </g>
          ))}
      </Cyl>
    </svg>
  );
}

export function SelvaNegraSlice() {
  const shavings = scatter(6, 10, 128, 62, 52, 10);
  return (
    <svg viewBox="0 0 220 200" focusable="false">
      <Defs />
      <SliceBlock
        top="#FFF6EA"
        side="#3A1A12"
        layers={[
          { size: 0.07, color: '#FFF6EA' },
          { size: 0.18, color: '#3A1A12' },
          { size: 0.12, color: '#FFF6EA' },
          { size: 0.07, color: '#8C0E22' },
          { size: 0.18, color: '#3A1A12' },
          { size: 0.12, color: '#FFF6EA' },
          { size: 0.26, color: '#3A1A12' },
        ]}
      >
        {shavings.map((s, i) => (
          <rect
            key={i}
            x={s.x - 3}
            y={s.y}
            width={4 + s.r * 5}
            height="2.4"
            rx="1.2"
            fill="#3A1A12"
            transform={`rotate(${(s.k - 0.5) * 100} ${s.x} ${s.y})`}
          />
        ))}
        <ellipse cx="112" cy="64" rx="15" ry="9" fill="#FFFFFF" />
        <circle cx="112" cy="55" r="9" fill="#8C0E22" />
        <circle cx="109" cy="52" r="3" fill="#fff" opacity="0.5" />
        <path
          d="M112 47q4 -9 9 -10"
          stroke="#4C7A2A"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      </SliceBlock>
    </svg>
  );
}
