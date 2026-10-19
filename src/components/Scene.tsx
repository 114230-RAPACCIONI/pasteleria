import { useState, type CSSProperties } from 'react';
import { site } from '@/config/site';
import type { Family } from '@/data/products';
import { buildWhatsAppUrl, productOrderMessage } from '@/lib/whatsapp';
import { formatPrice, nameChars, priceFor, nameLines, sceneLabel, themeVars } from '@/lib/stage';
import ChoiceGroup from './ChoiceGroup';
import OrderLink from './OrderLink';
import ProductArt from './ProductArt';

interface SceneProps {
  family: Family;
  index: number;
  /** Total de escenas del catálogo (no solo las montadas). */
  total: number;
  hasPrev: boolean;
  hasNext: boolean;
  onGo: (delta: -1 | 1) => void;
  /** Escena fuera de foco en el escenario fijo: se oculta a lector de pantalla, foco y clics. */
  inactive?: boolean;
  /** Versión apilada: cada escena lleva su propio tema (en el escenario fijo lo anima la timeline). */
  ownTheme?: boolean;
}

/** Una escena: misma estructura de interfaz para toda familia; cambian datos y tema. */
export default function Scene({
  family,
  index,
  total,
  hasPrev,
  hasNext,
  onGo,
  inactive = false,
  ownTheme = false,
}: SceneProps) {
  const [productId, setProductId] = useState(family.products[0]?.id ?? '');
  const [chosenFormat, setChosenFormat] = useState('');

  const product = family.products.find((p) => p.id === productId) ?? family.products[0];
  if (!product) return null;

  const format = product.formats.includes(chosenFormat) ? chosenFormat : product.formats[0];
  const href = buildWhatsAppUrl(
    site.whatsappNumber,
    productOrderMessage({
      productName: product.name,
      familyLabel: family.label,
      format,
      price: priceFor(product, format),
    }),
  );
  const headingId = `scene-${family.id}-title`;
  const noteId = `scene-${family.id}-note`;
  const lines = nameLines(family.label);
  const nameStyle = { '--name-chars': nameChars(lines) } as CSSProperties;

  return (
    <article
      className="scene"
      data-scene={family.id}
      aria-labelledby={headingId}
      aria-hidden={inactive ? true : undefined}
      inert={inactive}
      style={ownTheme ? (themeVars(family.theme) as CSSProperties) : undefined}
    >
      <div className="scene__name" data-name aria-hidden="true" style={nameStyle}>
        <span data-scene-name>
          {lines.map((line) => (
            <span key={line} className="scene__name-line">
              {line}
            </span>
          ))}
        </span>
      </div>

      <ProductArt product={product} kind={family.id} />

      <div className="scene__col scene__col--left">
        <div className="scene__nav" data-fade>
          <button
            type="button"
            className="round"
            onClick={() => onGo(-1)}
            data-nav="prev"
            disabled={!hasPrev}
            aria-label="Escena anterior"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            className="round"
            onClick={() => onGo(1)}
            data-nav="next"
            disabled={!hasNext}
            aria-label="Escena siguiente"
          >
            <span aria-hidden="true">→</span>
          </button>
          <p className="chip">{sceneLabel(index, total, family.label)}</p>
        </div>

        <h2 id={headingId} className="scene__headline">
          <span className="scene__mask">
            <span data-reveal>{family.headline}</span>
          </span>
        </h2>

        <div className="scene__buy">
          <p className="scene__desc" data-fade>
            <span key={product.id} className="swap">
              {product.description}
            </span>
          </p>
          <div data-fade>
            <ChoiceGroup
              legend="Elegí un producto"
              hideLegend
              name={`${family.id}-product`}
              options={family.products.map((p) => ({ value: p.id, label: p.name }))}
              value={product.id}
              onChange={setProductId}
            />
          </div>
          <div className="scene__cta" data-fade>
            <OrderLink
              href={href}
              fallbackLabel="Pedir (WhatsApp sin configurar)"
              className="order--main"
              noteId={noteId}
            >
              Pedir por WhatsApp
            </OrderLink>
            {href ? null : (
              <p id={noteId} className="scene__note">
                Falta definir el número de WhatsApp (VITE_WHATSAPP_NUMBER).
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="scene__col scene__col--right">
        <p className="scene__price" data-fade aria-live="polite">
          <span className="sr-only">Precio: </span>
          <span key={`${product.id}-${format}`} className="swap">
            {formatPrice(priceFor(product, format))}
          </span>
        </p>

        <div className="scene__variants" data-fade>
          {product.variants.length === 0 ? (
            <p className="scene__tbd">[VARIANTES A DEFINIR]</p>
          ) : (
            <ul className="dots" aria-label="Variantes">
              {product.variants.map((variant) => (
                <li key={variant.id}>
                  <span
                    className="dots__dot"
                    style={{ background: variant.swatch }}
                    role="img"
                    aria-label={variant.label}
                    title={variant.label}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>

        {product.formats.length > 0 && format ? (
          <div data-fade>
            <ChoiceGroup
              legend="Formato"
              name={`${family.id}-format`}
              options={product.formats.map((f) => ({ value: f, label: f }))}
              value={format}
              onChange={setChosenFormat}
            />
          </div>
        ) : null}
      </div>
    </article>
  );
}
