import { Defs, Shadow, rng } from './shared';

/* ---------------- budín (limón y banana) ---------------- */

/** Punto de la cúpula del budín (curva cuadrática de 50,142 a 350,142 con control en 200,16). */
function dome(t: number) {
  const u = 1 - t;
  return {
    x: u * u * 50 + 2 * u * t * 200 + t * t * 350,
    y: u * u * 142 + 2 * u * t * 16 + t * t * 142,
  };
}

function LoafBody({ crust, crustDark, top }: { crust: string; crustDark: string; top: string }) {
  return (
    <g>
      <path d="M62 140L338 140L322 242Q200 262 78 242Z" fill={crust} />
      <path d="M62 140L338 140L322 242Q200 262 78 242Z" fill="url(#yx-side)" />
      <path d="M78 242Q200 262 322 242L320 252Q200 274 80 252Z" fill={crustDark} />
      <path d="M52 144Q200 12 348 144Z" fill={top} />
      <path d="M52 144Q200 12 348 144Z" fill="url(#yx-top)" />
    </g>
  );
}

function Wheel({
  x,
  y,
  rx,
  color,
  rim,
}: {
  x: number;
  y: number;
  rx: number;
  color: string;
  rim: string;
}) {
  const ry = rx * 0.56;
  return (
    <g>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={rim} />
      <ellipse cx={x} cy={y} rx={rx - 3} ry={ry - 2} fill={color} />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return (
          <path
            key={i}
            d={`M${x} ${y}L${x + Math.cos(a) * (rx - 5)} ${y + Math.sin(a) * (ry - 3)}`}
            stroke="#fff"
            strokeWidth="1.5"
            opacity="0.85"
          />
        );
      })}
    </g>
  );
}

export function BudinLimonWhole() {
  const drips = [78, 106, 136, 170, 206, 240, 272, 304, 330].map((x, i) => ({
    x,
    len: [18, 30, 14, 36, 20, 28, 12, 32, 16][i] ?? 20,
  }));
  return (
    <svg viewBox="0 0 400 300" focusable="false">
      <Defs />
      <Shadow cy={274} rx={176} ry={16} />
      <LoafBody crust="#E5B63C" crustDark="#B98A22" top="#EFC853" />
      <path d="M62 142Q200 22 338 142L338 148Q200 128 62 148Z" fill="#FFFDF5" />
      <path d="M70 140Q200 36 330 140" fill="#FFFDF5" />
      {drips.map((d) => (
        <rect key={d.x} x={d.x - 8} y={142} width="16" height={d.len + 6} rx="8" fill="#FFFDF5" />
      ))}
      <path
        d="M120 100Q200 54 280 100"
        stroke="#EADFC4"
        strokeWidth="4"
        fill="none"
        opacity="0.7"
        strokeLinecap="round"
      />
      {[0.34, 0.5, 0.66].map((t, i) => {
        const p = dome(t);
        return (
          <Wheel
            key={t}
            x={p.x}
            y={p.y + 18 - (i === 1 ? 10 : 0)}
            rx={30 - (i === 1 ? -3 : 0)}
            color="#F6E27A"
            rim="#E8C22E"
          />
        );
      })}
      {Array.from({ length: 22 }, (_, i) => {
        const r = rng(200 + i);
        return (
          <ellipse
            key={i}
            cx={100 + r() * 200}
            cy={110 + r() * 28}
            rx="3.6"
            ry="1.4"
            fill="#C9D84A"
            opacity="0.9"
          />
        );
      })}
    </svg>
  );
}

function Rodaja({
  crust,
  crumb,
  cap,
  dots,
  glaze,
}: {
  crust: string;
  crumb: string;
  cap: string;
  dots: string;
  glaze?: boolean;
}) {
  const face = 'M44 168V100Q44 40 108 40Q172 40 172 100V168Z';
  const r = rng(5);
  return (
    <g>
      <ellipse cx="116" cy="182" rx="98" ry="11" fill="#000" opacity="0.22" />
      <g transform="translate(26 -18)">
        <path d={face} fill={crust} />
        <path d={face} fill="#000" opacity="0.3" />
      </g>
      <path d={face} fill={crumb} />
      <path d={face} fill="none" stroke={crust} strokeWidth="9" strokeLinejoin="round" />
      <path
        d="M52 100Q52 48 108 48"
        stroke="#fff"
        strokeWidth="3"
        fill="none"
        opacity="0.28"
        strokeLinecap="round"
      />
      {glaze ? (
        <g>
          <path
            d="M46 98Q46 40 108 40Q170 40 170 98Q158 108 148 98Q136 116 124 98Q112 112 100 98Q88 118 76 98Q62 108 46 98Z"
            fill={cap}
          />
        </g>
      ) : null}
      {Array.from({ length: 26 }, (_, i) => (
        <ellipse
          key={i}
          cx={58 + r() * 100}
          cy={86 + r() * 76}
          rx={2 + r() * 3}
          ry={1.8 + r() * 1.4}
          fill={dots}
          opacity="0.75"
        />
      ))}
    </g>
  );
}

export function BudinLimonSlice() {
  return (
    <svg viewBox="0 0 220 200" focusable="false">
      <Defs />
      <Rodaja crust="#D9A93A" crumb="#F6DF7A" cap="#FFFDF5" dots="#C9A22A" glaze />
      <g transform="translate(120 58)">
        <Wheel x={0} y={0} rx={20} color="#F6E27A" rim="#E8C22E" />
      </g>
    </svg>
  );
}

export function BudinBananaWhole() {
  const slices = [0.26, 0.38, 0.5, 0.62, 0.74].map((t) => dome(t));
  return (
    <svg viewBox="0 0 400 300" focusable="false">
      <Defs />
      <Shadow cy={274} rx={176} ry={16} />
      <LoafBody crust="#C98A4B" crustDark="#8A5A2B" top="#D9A05B" />
      <path
        d="M92 132Q200 56 308 132"
        stroke="#7A4A1E"
        strokeWidth="9"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M100 128Q200 62 300 128"
        stroke="#E9C07A"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        opacity="0.8"
      />
      {slices.map((p, i) => (
        <g key={i}>
          <ellipse cx={p.x} cy={p.y + 20} rx="21" ry="13" fill="#E3C46C" />
          <ellipse cx={p.x} cy={p.y + 19} rx="18" ry="10.5" fill="#F7E7A6" />
          <ellipse cx={p.x} cy={p.y + 19} rx="6" ry="3.4" fill="#E0C26A" />
          <circle cx={p.x - 9} cy={p.y + 19} r="1.4" fill="#7A5A24" />
          <circle cx={p.x + 9} cy={p.y + 20} r="1.4" fill="#7A5A24" />
        </g>
      ))}
      {Array.from({ length: 16 }, (_, i) => {
        const r = rng(300 + i);
        return (
          <ellipse
            key={i}
            cx={90 + r() * 220}
            cy={150 + r() * 70}
            rx="3"
            ry="1.5"
            fill="#8A5A2B"
            opacity="0.55"
          />
        );
      })}
    </svg>
  );
}

export function BudinBananaSlice() {
  return (
    <svg viewBox="0 0 220 200" focusable="false">
      <Defs />
      <Rodaja crust="#A8702F" crumb="#EBC57E" cap="#D9A05B" dots="#9A6A30" />
      {(
        [
          [74, 112],
          [118, 134],
          [96, 150],
        ] as const
      ).map(([x, y]) => (
        <path
          key={`${x}-${y}`}
          d={`M${x - 8} ${y}q4 -7 11 -5q6 3 4 9q-5 5 -11 3q-5 -2 -4 -7z`}
          fill="#A8794A"
        />
      ))}
      <ellipse cx="132" cy="62" rx="16" ry="10" fill="#E3C46C" />
      <ellipse cx="132" cy="61" rx="13" ry="8" fill="#F7E7A6" />
    </svg>
  );
}

/* ---------------- muffins de arándanos ---------------- */

function Blueberry({ x, y, r = 5 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#34357F" />
      <circle cx={x} cy={y} r={r} fill="url(#yx-gloss)" />
      <circle cx={x} cy={y - r * 0.2} r={r * 0.28} fill="#1E1F52" />
    </g>
  );
}

function MuffinCup({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g data-muffin>
        <g data-bob>
          <path d="M0 62H80L70 120H10Z" fill="#F0DDB4" />
          {[14, 26, 38, 50, 62].map((cx) => (
            <path
              key={cx}
              d={`M${cx} 64L${cx - 2 + (cx - 40) * -0.06} 118`}
              stroke="#B98A4B"
              strokeWidth="1.6"
              opacity="0.45"
            />
          ))}
          <path d="M0 62H80L70 120H10Z" fill="url(#yx-side)" />
          <path d="M-8 70Q-12 40 6 24Q20 4 40 2Q62 4 76 24Q92 40 88 70Z" fill="#D69B4E" />
          <path d="M-8 70Q-12 40 6 24Q20 4 40 2Q62 4 76 24Q92 40 88 70Z" fill="url(#yx-top)" />
          <path d="M-8 70H88" stroke="#C98A3A" strokeWidth="5" strokeLinecap="round" />
          <path
            d="M20 22Q40 10 62 22"
            stroke="#B87430"
            strokeWidth="2.4"
            fill="none"
            opacity="0.6"
            strokeLinecap="round"
          />
          <Blueberry x={24} y={40} />
          <Blueberry x={50} y={26} />
          <Blueberry x={66} y={48} r={4.4} />
          <Blueberry x={34} y={58} r={4} />
          <g fill="#fff" opacity="0.85">
            <circle cx="14" cy="34" r="1.5" />
            <circle cx="40" cy="14" r="1.5" />
            <circle cx="74" cy="34" r="1.5" />
            <circle cx="56" cy="56" r="1.5" />
          </g>
        </g>
      </g>
    </g>
  );
}

export function MuffinsWhole() {
  return (
    <svg viewBox="0 0 400 300" focusable="false">
      <Defs />
      <Shadow cy={270} rx={176} ry={16} />
      <MuffinCup x={24} y={96} scale={1.52} />
      <MuffinCup x={252} y={104} scale={1.52} />
      <MuffinCup x={138} y={66} scale={1.7} />
    </svg>
  );
}

export function MuffinsSlice() {
  return (
    <svg viewBox="0 0 220 200" focusable="false">
      <Defs />
      <ellipse cx="110" cy="182" rx="80" ry="11" fill="#000" opacity="0.22" />
      <g transform="translate(46 46) scale(1.0)">
        <path d="M0 62H80L70 120H10Z" fill="#F0DDB4" />
        <path d="M0 62H80L70 120H10Z" fill="url(#yx-side)" />
        <path d="M-8 70Q-12 40 6 24Q20 4 40 2Q62 4 76 24Q92 40 88 70Z" fill="#D69B4E" />
        <path d="M-2 68Q-4 42 10 28Q22 10 40 8Q58 10 70 28Q84 42 82 68Z" fill="#F4DC94" />
        <g fill="#EAC770" opacity="0.8">
          <circle cx="22" cy="52" r="2" />
          <circle cx="54" cy="46" r="2" />
          <circle cx="40" cy="30" r="2" />
        </g>
        <Blueberry x={22} y={40} r={6} />
        <Blueberry x={54} y={34} r={6.4} />
        <Blueberry x={44} y={56} r={5.4} />
        <path d="M-8 70H88" stroke="#C98A3A" strokeWidth="5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/* ---------------- brownie ---------------- */

function BrownieBox({
  x,
  y,
  w,
  h,
  dx,
  dy,
  seed,
  rot = 0,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  dx: number;
  dy: number;
  seed: number;
  rot?: number;
}) {
  const r = rng(seed);
  const top = `M${x} ${y}L${x + dx} ${y - dy}L${x + w + dx} ${y - dy}L${x + w} ${y}Z`;
  const cracks = Array.from({ length: 6 }, () => {
    const px = x + dx * 0.3 + r() * (w - 10);
    const py = y - dy + 8 + r() * (dy - 12);
    return `M${px} ${py}l${6 + r() * 14} ${(r() - 0.5) * 6}l${4 + r() * 8} ${r() * 4}`;
  });
  const sugar = Array.from({ length: 26 }, () => ({
    x: x + dx * 0.2 + r() * (w + dx * 0.4),
    y: y - dy + 4 + r() * (dy - 6),
  }));
  return (
    <g transform={`rotate(${rot} ${x + w / 2} ${y})`}>
      <rect x={x} y={y} width={w} height={h} fill="#3A1A10" />
      <rect x={x} y={y} width={w} height={h} fill="url(#yx-side)" />
      <path
        d={`M${x + w} ${y}L${x + w + dx} ${y - dy}V${y - dy + h}L${x + w} ${y + h}Z`}
        fill="#2A120A"
      />
      {Array.from({ length: 9 }, (_, i) => (
        <rect
          key={i}
          x={x + 6 + r() * (w - 18)}
          y={y + 6 + r() * (h - 14)}
          width={5 + r() * 6}
          height={4 + r() * 3}
          rx="1.6"
          fill={i % 3 === 0 ? '#6A3B22' : '#1E0C06'}
          opacity="0.8"
        />
      ))}
      <path d={top} fill="#5A2E1E" />
      <path d={top} fill="url(#yx-top)" />
      {cracks.map((c, i) => (
        <path
          key={i}
          d={c}
          stroke="#8A5236"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          opacity="0.8"
        />
      ))}
      {sugar.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r="1.3" fill="#fff" opacity="0.7" />
      ))}
      <path
        d={`M${x + 6} ${y - 4}H${x + w - 8}`}
        stroke="#fff"
        strokeWidth="2.4"
        opacity="0.18"
        strokeLinecap="round"
      />
    </g>
  );
}

export function BrownieWhole() {
  return (
    <svg viewBox="0 0 400 300" focusable="false">
      <Defs />
      <Shadow cy={268} rx={176} ry={16} />
      <BrownieBox x={20} y={226} w={140} h={44} dx={40} dy={30} seed={1} />
      <BrownieBox x={198} y={230} w={136} h={44} dx={40} dy={30} seed={2} />
      <BrownieBox x={104} y={170} w={140} h={44} dx={40} dy={30} seed={3} rot={-3} />
    </svg>
  );
}

export function BrownieSlice() {
  return (
    <svg viewBox="0 0 220 200" focusable="false">
      <Defs />
      <ellipse cx="108" cy="182" rx="94" ry="11" fill="#000" opacity="0.22" />
      <BrownieBox x={28} y={142} w={124} h={44} dx={38} dy={28} seed={9} />
    </svg>
  );
}
