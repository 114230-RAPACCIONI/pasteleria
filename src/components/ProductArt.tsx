import type { CSSProperties } from 'react';
import type { ArtShape, FamilyId, Product } from '@/data/products';

/** Fotos recortadas: se resuelven por nombre de archivo dentro de src/assets/products. */
const images = import.meta.glob<string>('/src/assets/products/*.{webp,avif,png,jpg}', {
  eager: true,
  query: '?url',
  import: 'default',
});

function resolveImage(file: string | null): string | null {
  if (!file) return null;
  return images[`/src/assets/products/${file}`] ?? null;
}

/* ---------- ilustraciones provisorias por familia; el color sale de `product.art` ---------- */

function CakeWhole() {
  return (
    <svg viewBox="0 0 400 300" focusable="false">
      <ellipse cx="200" cy="268" rx="175" ry="20" fill="var(--art-shadow)" />
      <path d="M30 110V230A170 45 0 0 0 370 230V110Z" fill="var(--art-sponge)" />
      <path d="M30 165V188A170 45 0 0 0 370 188V165A170 45 0 0 1 30 165Z" fill="var(--art-cream)" />
      <ellipse cx="200" cy="110" rx="170" ry="45" fill="var(--art-top)" />
      <ellipse cx="200" cy="108" rx="140" ry="33" fill="var(--art-cream)" />
    </svg>
  );
}

function CakeSlice() {
  return (
    <svg viewBox="0 0 220 200" focusable="false">
      <ellipse cx="108" cy="186" rx="98" ry="12" fill="var(--art-shadow)" />
      <path d="M30 70H170V160H30Z" fill="var(--art-sponge)" />
      <path d="M30 108H170V124H30Z" fill="var(--art-cream)" />
      <path d="M170 70L200 45V135L170 160Z" fill="var(--art-shade)" />
      <path d="M30 70L60 45H200L170 70Z" fill="var(--art-top)" />
    </svg>
  );
}

function TartWhole() {
  return (
    <svg viewBox="0 0 400 300" focusable="false">
      <ellipse cx="200" cy="262" rx="175" ry="20" fill="var(--art-shadow)" />
      <path d="M30 150V212A170 45 0 0 0 370 212V150Z" fill="var(--art-crust)" />
      <ellipse cx="200" cy="150" rx="170" ry="45" fill="var(--art-crust-dark)" />
      <ellipse cx="200" cy="146" rx="146" ry="35" fill="var(--art-fill)" />
      <g fill="var(--art-topping)">
        <ellipse cx="120" cy="146" rx="22" ry="8" />
        <ellipse cx="200" cy="134" rx="22" ry="8" />
        <ellipse cx="280" cy="146" rx="22" ry="8" />
        <ellipse cx="200" cy="158" rx="22" ry="8" />
      </g>
    </svg>
  );
}

function TartSlice() {
  return (
    <svg viewBox="0 0 220 200" focusable="false">
      <ellipse cx="108" cy="182" rx="98" ry="12" fill="var(--art-shadow)" />
      <path d="M20 90L200 90L170 160H50Z" fill="var(--art-crust)" />
      <path d="M26 90L194 90L184 76H36Z" fill="var(--art-fill)" />
      <path d="M36 76L112 36L184 76Z" fill="var(--art-crust-dark)" />
      <path d="M52 76L112 46L172 76Z" fill="var(--art-fill)" />
    </svg>
  );
}

function CookieWhole() {
  return (
    <svg viewBox="0 0 400 300" focusable="false">
      <ellipse cx="200" cy="270" rx="165" ry="18" fill="var(--art-shadow)" />
      <g data-enter="bottom">
        <g data-half="bottom">
          <path d="M40 188V222A160 40 0 0 0 360 222V188Z" fill="var(--art-cookie)" />
          <ellipse cx="200" cy="188" rx="160" ry="40" fill="var(--art-cookie-dark)" />
        </g>
      </g>
      <path d="M48 138V190A152 36 0 0 0 352 190V138Z" fill="var(--art-ddl)" />
      <g data-enter="top">
        <g data-half="top">
          <path d="M40 104V138A160 40 0 0 0 360 138V104Z" fill="var(--art-cookie)" />
          <ellipse cx="200" cy="104" rx="160" ry="40" fill="var(--art-cookie-dark)" />
          <ellipse cx="200" cy="102" rx="134" ry="30" fill="var(--art-cookie)" />
          <g fill="var(--art-coco)">
            <circle cx="140" cy="100" r="5" />
            <circle cx="200" cy="90" r="5" />
            <circle cx="262" cy="104" r="5" />
            <circle cx="205" cy="112" r="5" />
          </g>
        </g>
      </g>
    </svg>
  );
}

function CookieSlice() {
  return (
    <svg viewBox="0 0 220 200" focusable="false">
      <ellipse cx="110" cy="182" rx="96" ry="12" fill="var(--art-shadow)" />
      <path d="M18 112V132A92 28 0 0 0 202 132V112Z" fill="var(--art-cookie-dark)" />
      <ellipse cx="110" cy="112" rx="92" ry="28" fill="var(--art-cookie)" />
      <g fill="var(--art-ddl)">
        <circle cx="76" cy="108" r="7" />
        <circle cx="128" cy="100" r="7" />
        <circle cx="150" cy="120" r="6" />
        <circle cx="96" cy="124" r="6" />
      </g>
    </svg>
  );
}

function LoafWhole() {
  return (
    <svg viewBox="0 0 400 300" focusable="false">
      <ellipse cx="200" cy="268" rx="175" ry="20" fill="var(--art-shadow)" />
      <path d="M50 150H350L334 248Q200 274 66 248Z" fill="var(--art-loaf)" />
      <path d="M44 150Q200 24 356 150Z" fill="var(--art-loaf-top)" />
      <path
        d="M118 118Q200 62 282 118"
        fill="none"
        stroke="var(--art-loaf-line)"
        strokeWidth="9"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LoafSlice() {
  return (
    <svg viewBox="0 0 220 200" focusable="false">
      <ellipse cx="108" cy="186" rx="98" ry="12" fill="var(--art-shadow)" />
      <path d="M46 90H170V168H46Z" fill="var(--art-loaf)" />
      <path d="M170 90L196 70V148L170 168Z" fill="var(--art-loaf-line)" />
      <path d="M46 90Q58 40 108 40Q158 40 170 90Z" fill="var(--art-loaf-top)" />
      <path
        d="M170 90Q158 40 108 40L134 22Q184 22 196 70Z"
        fill="var(--art-loaf-top)"
        opacity="0.7"
      />
      <g fill="var(--art-loaf-line)" opacity="0.55">
        <circle cx="78" cy="116" r="4" />
        <circle cx="116" cy="132" r="4" />
        <circle cx="140" cy="108" r="4" />
        <circle cx="92" cy="146" r="3" />
      </g>
    </svg>
  );
}

function MuffinCup({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g data-muffin>
        <g data-bob>
          <path d="M0 60H80L70 118H10Z" fill="var(--art-cup)" />
          <path d="M-6 66Q40 -14 86 66Z" fill="var(--art-muffin)" />
          <g fill="var(--art-berry)">
            <circle cx="26" cy="46" r="5" />
            <circle cx="52" cy="34" r="5" />
            <circle cx="62" cy="54" r="4" />
          </g>
        </g>
      </g>
    </g>
  );
}

function MuffinsWhole() {
  return (
    <svg viewBox="0 0 400 300" focusable="false">
      <ellipse cx="200" cy="268" rx="175" ry="20" fill="var(--art-shadow)" />
      <MuffinCup x={30} y={90} scale={1.5} />
      <MuffinCup x={250} y={100} scale={1.5} />
      <MuffinCup x={140} y={60} scale={1.6} />
    </svg>
  );
}

function MuffinSingle() {
  return (
    <svg viewBox="0 0 220 200" focusable="false">
      <ellipse cx="110" cy="182" rx="80" ry="12" fill="var(--art-shadow)" />
      <MuffinCup x={70} y={52} scale={1.1} />
    </svg>
  );
}

function BrownieWhole() {
  return (
    <svg viewBox="0 0 400 300" focusable="false">
      <ellipse cx="200" cy="268" rx="175" ry="20" fill="var(--art-shadow)" />
      <path d="M40 150L120 100H360L280 150Z" fill="var(--art-brownie-top)" />
      <path d="M40 150H280V236H40Z" fill="var(--art-brownie)" />
      <path d="M280 150L360 100V186L280 236Z" fill="var(--art-brownie-shade)" />
      <g stroke="var(--art-brownie-shade)" strokeWidth="5" opacity="0.6">
        <path d="M120 150V236" />
        <path d="M200 150V236" />
      </g>
      <g fill="var(--art-brownie-shade)" opacity="0.5">
        <ellipse cx="170" cy="128" rx="18" ry="5" />
        <ellipse cx="256" cy="122" rx="16" ry="5" />
        <ellipse cx="110" cy="138" rx="14" ry="4" />
      </g>
    </svg>
  );
}

function BrownieSlice() {
  return (
    <svg viewBox="0 0 220 200" focusable="false">
      <ellipse cx="108" cy="186" rx="98" ry="12" fill="var(--art-shadow)" />
      <path d="M30 100L60 76H190L160 100Z" fill="var(--art-brownie-top)" />
      <path d="M30 100H160V166H30Z" fill="var(--art-brownie)" />
      <path d="M160 100L190 76V142L160 166Z" fill="var(--art-brownie-shade)" />
      <path d="M44 124H146" stroke="var(--art-brownie-shade)" strokeWidth="5" opacity="0.5" />
    </svg>
  );
}

function Illustration({
  kind,
  shape,
  piece,
}: {
  kind: FamilyId;
  shape: ArtShape | undefined;
  piece: 'whole' | 'slice';
}) {
  if (kind === 'budines') {
    if (shape === 'muffins') return piece === 'whole' ? <MuffinsWhole /> : <MuffinSingle />;
    if (shape === 'brownie') return piece === 'whole' ? <BrownieWhole /> : <BrownieSlice />;
    return piece === 'whole' ? <LoafWhole /> : <LoafSlice />;
  }
  switch (kind) {
    case 'tartas':
      return piece === 'whole' ? <TartWhole /> : <TartSlice />;
    case 'galletitas':
      return piece === 'whole' ? <CookieWhole /> : <CookieSlice />;
    case 'tortas':
      return piece === 'whole' ? <CakeWhole /> : <CakeSlice />;
  }
}

/**
 * Producto de la escena: pieza principal atrás, pieza chica adelante.
 * - Con `product.image`: una sola foto recortada ocupa la capa principal.
 * - Sin imagen: ilustración provisoria en SVG propia de cada familia, con la misma estructura.
 *
 * Contrato con el movimiento (src/components/sceneTimelines.ts):
 * `[data-piece]` lo anima la entrada; `[data-body]` (dentro) lo anima el scroll; los grupos
 * internos de galletitas (`[data-enter]` entrada, `[data-half]` scroll) y budines (`[data-muffin]`
 * entrada, `[data-bob]` scroll) son los gestos propios.
 * Así dos timelines nunca escriben la misma propiedad del mismo elemento.
 */
export default function ProductArt({ product, kind }: { product: Product; kind: FamilyId }) {
  const src = resolveImage(product.image);

  return (
    <div
      className="art"
      data-art
      aria-hidden={src ? undefined : true}
      style={product.art?.palette as CSSProperties | undefined}
    >
      <div className="art__piece art__piece--whole" data-piece="whole">
        <div className="art__body" data-body>
          {src ? (
            <img src={src} alt={product.name} width={800} height={600} decoding="async" />
          ) : (
            <Illustration kind={kind} shape={product.art?.shape} piece="whole" />
          )}
        </div>
      </div>
      {src ? null : (
        <div className="art__piece art__piece--slice" data-piece="slice">
          <div className="art__body" data-body>
            <Illustration kind={kind} shape={product.art?.shape} piece="slice" />
          </div>
        </div>
      )}
    </div>
  );
}
