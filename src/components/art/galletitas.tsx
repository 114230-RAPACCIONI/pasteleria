import { Cyl, Defs, Shadow, onEllipse, rng } from './shared';

/* ---------------- cookies con chips ---------------- */

function Chip({ x, y, s = 1, seed = 1 }: { x: number; y: number; s?: number; seed?: number }) {
  const r = rng(seed);
  const a = (r() - 0.5) * 60;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <path d="M-8 -3Q-4 -8 3 -6Q9 -3 8 3Q3 8 -4 6Q-9 3 -8 -3Z" fill="#3A1A12" />
      <path
        d="M-5 -3Q-2 -6 2 -5"
        stroke="#fff"
        strokeWidth="1.6"
        fill="none"
        opacity="0.4"
        strokeLinecap="round"
      />
    </g>
  );
}

function CookieDisc({
  cx,
  cy,
  rx,
  ry,
  h,
  seed,
}: {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  h: number;
  seed: number;
}) {
  const rand = rng(seed);
  const chips = Array.from({ length: 15 }, () => {
    const a = rand() * Math.PI * 2;
    const d = Math.sqrt(rand()) * 0.8;
    return {
      x: cx + Math.cos(a) * rx * d,
      y: cy + Math.sin(a) * ry * d,
      s: 0.8 + rand() * 0.6,
      k: rand() * 100,
    };
  }).sort((p, q) => p.y - q.y);
  return (
    <g>
      <Cyl cx={cx} cy={cy} rx={rx} ry={ry} h={h} side="#C58B45" top="#E0AA62">
        <ellipse cx={cx} cy={cy} rx={rx * 0.82} ry={ry * 0.8} fill="#EDBC74" opacity="0.7" />
        <path
          d={`M${cx - rx * 0.5} ${cy - ry * 0.2}q${rx * 0.2} ${ry * 0.3} ${rx * 0.5} ${ry * 0.1}`}
          stroke="#B87430"
          strokeWidth="2"
          fill="none"
          opacity="0.6"
          strokeLinecap="round"
        />
        <path
          d={`M${cx + rx * 0.1} ${cy + ry * 0.35}q${rx * 0.25} -${ry * 0.2} ${rx * 0.5} ${ry * 0.05}`}
          stroke="#B87430"
          strokeWidth="2"
          fill="none"
          opacity="0.6"
          strokeLinecap="round"
        />
        {chips.map((c, i) => (
          <Chip key={i} x={c.x} y={c.y} s={(rx / 150) * 1.2 * c.s} seed={c.k} />
        ))}
      </Cyl>
    </g>
  );
}

export function CookiesWhole() {
  return (
    <svg viewBox="0 0 400 300" focusable="false">
      <Defs />
      <Shadow cy={268} rx={168} ry={17} />
      <CookieDisc cx={206} cy={202} rx={150} ry={38} h={20} seed={1} />
      <CookieDisc cx={192} cy={158} rx={142} ry={36} h={20} seed={2} />
      <CookieDisc cx={204} cy={112} rx={146} ry={37} h={20} seed={3} />
    </svg>
  );
}

export function CookiesSlice() {
  return (
    <svg viewBox="0 0 220 200" focusable="false">
      <Defs />
      <ellipse cx="110" cy="180" rx="96" ry="11" fill="#000" opacity="0.22" />
      <g transform="translate(-90 24) scale(1.0)">
        <CookieDisc cx={200} cy={110} rx={92} ry={28} h={16} seed={7} />
      </g>
      <g fill="#C58B45">
        <ellipse cx="190" cy="176" rx="4" ry="2.4" />
        <ellipse cx="30" cy="172" rx="3.4" ry="2" />
      </g>
    </svg>
  );
}

/* ---------------- alfajores ---------------- */

function Alfajor({
  cx,
  rx,
  ry,
  top,
  mid,
  bottom,
  unit,
}: {
  cx: number;
  rx: number;
  ry: number;
  top: number;
  mid: number;
  bottom: number;
  unit: number;
}) {
  const rand = rng(17);
  const edge = Array.from({ length: 46 }, () => {
    const t = 8 + rand() * 164;
    const p = onEllipse(cx, mid, rx + 2, ry + 1, t);
    return { x: p.x, y: p.y + (rand() - 0.2) * 22 * unit, r: 2 + rand() * 2.4 * unit, k: rand() };
  });
  const dust = Array.from({ length: 28 }, () => {
    const a = rand() * Math.PI * 2;
    const d = Math.sqrt(rand());
    return { x: cx + Math.cos(a) * rx * 0.8 * d, y: top + Math.sin(a) * ry * 0.78 * d };
  });
  return (
    <g>
      <g data-enter="bottom">
        <g data-half="bottom">
          <Cyl cx={cx} cy={bottom} rx={rx} ry={ry} h={26 * unit} side="#DDBF8E" top="#E8CFA3" />
        </g>
      </g>
      <Cyl cx={cx} cy={mid} rx={rx - 4} ry={ry - 1} h={34 * unit} side="#B8651F" top="#C97A2B" />
      {edge.map((e, i) => (
        <ellipse
          key={i}
          cx={e.x}
          cy={e.y + 6 * unit}
          rx={e.r}
          ry={e.r * 0.7}
          fill={e.k > 0.4 ? '#FFFDF6' : '#F2E6CC'}
        />
      ))}
      <g data-enter="top">
        <g data-half="top">
          <Cyl cx={cx} cy={top} rx={rx} ry={ry} h={26 * unit} side="#DDBF8E" top="#F2DDB8">
            <ellipse cx={cx} cy={top} rx={rx * 0.8} ry={ry * 0.78} fill="#F8E8C8" opacity="0.8" />
            {dust.map((d, i) => (
              <circle key={i} cx={d.x} cy={d.y} r={1.6 * unit + 0.4} fill="#fff" opacity="0.85" />
            ))}
          </Cyl>
        </g>
      </g>
    </g>
  );
}

export function AlfajoresWhole() {
  return (
    <svg viewBox="0 0 400 300" focusable="false">
      <Defs />
      <Shadow cy={270} rx={168} ry={17} />
      <Alfajor cx={200} rx={154} ry={40} top={104} mid={146} bottom={186} unit={1} />
    </svg>
  );
}

export function AlfajoresSlice() {
  return (
    <svg viewBox="0 0 220 200" focusable="false">
      <Defs />
      <ellipse cx="110" cy="182" rx="96" ry="11" fill="#000" opacity="0.22" />
      <Alfajor cx={110} rx={86} ry={24} top={86} mid={112} bottom={136} unit={0.62} />
    </svg>
  );
}

/* ---------------- pepas de membrillo ---------------- */

function Pepa({ cx, cy, rx, ry }: { cx: number; cy: number; rx: number; ry: number }) {
  return (
    <g>
      <Cyl cx={cx} cy={cy} rx={rx} ry={ry} h={ry * 0.85} side="#D89E54" top="#EDC27E">
        <ellipse cx={cx} cy={cy} rx={rx * 0.84} ry={ry * 0.8} fill="#F4D090" opacity="0.7" />
        <ellipse cx={cx} cy={cy + 1} rx={rx * 0.42} ry={ry * 0.46} fill="#C98A3A" />
        <ellipse cx={cx} cy={cy + 2} rx={rx * 0.36} ry={ry * 0.38} fill="#B72E22" />
        <ellipse cx={cx} cy={cy + 2} rx={rx * 0.28} ry={ry * 0.28} fill="#D9482F" />
        <ellipse
          cx={cx - rx * 0.1}
          cy={cy - ry * 0.06}
          rx={rx * 0.12}
          ry={ry * 0.1}
          fill="#fff"
          opacity="0.55"
        />
        <g fill="#C98A3A" opacity="0.6">
          <circle cx={cx - rx * 0.62} cy={cy - ry * 0.1} r="2" />
          <circle cx={cx + rx * 0.62} cy={cy + ry * 0.12} r="2" />
          <circle cx={cx + rx * 0.2} cy={cy - ry * 0.62} r="2" />
          <circle cx={cx - rx * 0.24} cy={cy + ry * 0.62} r="2" />
        </g>
      </Cyl>
    </g>
  );
}

export function PepasWhole() {
  return (
    <svg viewBox="0 0 400 300" focusable="false">
      <Defs />
      <Shadow cy={268} rx={172} ry={17} />
      <Pepa cx={118} cy={128} rx={68} ry={22} />
      <Pepa cx={284} cy={124} rx={68} ry={22} />
      <Pepa cx={200} cy={156} rx={76} ry={25} />
      <Pepa cx={112} cy={208} rx={72} ry={24} />
      <Pepa cx={290} cy={212} rx={72} ry={24} />
    </svg>
  );
}

export function PepasSlice() {
  return (
    <svg viewBox="0 0 220 200" focusable="false">
      <Defs />
      <ellipse cx="110" cy="180" rx="90" ry="11" fill="#000" opacity="0.22" />
      <Pepa cx={110} cy={122} rx={84} ry={28} />
    </svg>
  );
}

/* ---------------- sablée de almendras ---------------- */

function Almond({ x, y, a, s = 1 }: { x: number; y: number; a: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <path
        d="M-14 0Q-6 -9 10 -7Q16 -2 14 0Q16 2 10 7Q-6 9 -14 0Z"
        fill="#F4E2BE"
        stroke="#BC8F58"
        strokeWidth="1.5"
      />
      <path
        d="M-9 -1Q0 -5 9 -2"
        stroke="#fff"
        strokeWidth="1.8"
        fill="none"
        opacity="0.7"
        strokeLinecap="round"
      />
    </g>
  );
}

function Sablee({
  cx,
  cy,
  rx,
  ry,
  h,
  almonds,
}: {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  h: number;
  almonds: boolean;
}) {
  const flutes = Array.from({ length: 24 }, (_, i) => onEllipse(cx, cy, rx, ry, 6 + i * 7.6));
  const dust = Array.from({ length: 22 }, (_, i) => {
    const r = rng(90 + i);
    return { x: cx + (r() - 0.5) * rx * 1.4, y: cy + (r() - 0.5) * ry * 1.3 };
  });
  const ring = Array.from({ length: 7 }, (_, i) => ({
    ...onEllipse(cx, cy, rx * 0.5, ry * 0.5, i * (360 / 7)),
    a: i * (360 / 7),
  }));
  return (
    <Cyl cx={cx} cy={cy} rx={rx} ry={ry} h={h} side="#D9B77E" top="#EAD2A8">
      {flutes.map((p, i) => (
        <path
          key={i}
          d={`M${p.x} ${p.y}V${p.y + h}`}
          stroke="#A8783A"
          strokeWidth="2"
          opacity="0.22"
        />
      ))}
      <ellipse cx={cx} cy={cy} rx={rx * 0.86} ry={ry * 0.84} fill="#F2E0BA" opacity="0.8" />
      {dust.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r="1.4" fill="#fff" opacity="0.7" />
      ))}
      {almonds
        ? ring
            .sort((p, q) => p.y - q.y)
            .map((p, i) => <Almond key={i} x={p.x} y={p.y} a={p.a + 90} s={rx / 140} />)
        : null}
      {almonds ? <Almond x={cx} y={cy} a={-20} s={rx / 140} /> : null}
    </Cyl>
  );
}

export function SableeWhole() {
  return (
    <svg viewBox="0 0 400 300" focusable="false">
      <Defs />
      <Shadow cy={268} rx={170} ry={17} />
      <Sablee cx={204} cy={206} rx={148} ry={38} h={20} almonds={false} />
      <Sablee cx={194} cy={158} rx={140} ry={36} h={20} almonds={false} />
      <Sablee cx={202} cy={110} rx={146} ry={38} h={20} almonds />
    </svg>
  );
}

export function SableeSlice() {
  return (
    <svg viewBox="0 0 220 200" focusable="false">
      <Defs />
      <ellipse cx="110" cy="180" rx="92" ry="11" fill="#000" opacity="0.22" />
      <Sablee cx={110} cy={122} rx={88} ry={27} h={16} almonds />
    </svg>
  );
}
