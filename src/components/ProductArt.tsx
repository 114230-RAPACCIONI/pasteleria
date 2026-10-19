import { illustrations } from './art';
import type { Product } from '@/data/products';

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

/**
 * Producto de la escena: pieza principal atrás, pieza chica adelante.
 * - Con `product.image`: una sola foto recortada ocupa la capa principal.
 * - Sin imagen: ilustración SVG propia del producto (src/components/art), entera + porción.
 *
 * Contrato con el movimiento (src/components/sceneTimelines.ts):
 * `[data-piece]` lo anima la entrada; `[data-body]` (dentro) lo anima el scroll; los grupos
 * internos de galletitas (`[data-enter]` entrada, `[data-half]` scroll) y budines (`[data-muffin]`
 * entrada, `[data-bob]` scroll) son los gestos propios.
 * Así dos timelines nunca escriben la misma propiedad del mismo elemento.
 */
export default function ProductArt({ product }: { product: Product }) {
  const src = resolveImage(product.image);
  const own = illustrations[product.id];

  return (
    <div className="art" data-art aria-hidden={src ? undefined : true}>
      <div className="art__piece art__piece--whole" data-piece="whole">
        <div className="art__body" data-body>
          {src ? (
            <img src={src} alt={product.name} width={800} height={600} decoding="async" />
          ) : own ? (
            <own.Whole />
          ) : null}
        </div>
      </div>
      {src || !own ? null : (
        <div className="art__piece art__piece--slice" data-piece="slice">
          <div className="art__body" data-body>
            <own.Slice />
          </div>
        </div>
      )}
    </div>
  );
}
