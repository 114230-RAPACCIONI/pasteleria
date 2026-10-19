import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { site } from '@/config/site';
import type { Closing as ClosingData, Family, Product } from '@/data/products';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { formatPrice, priceFor, themeVars } from '@/lib/stage';
import { buildWhatsAppUrl, genericOrderMessage, productOrderMessage } from '@/lib/whatsapp';
import ChoiceGroup from './ChoiceGroup';
import OrderLink from './OrderLink';
import ProductArt from './ProductArt';
import '@/styles/closing.css';

gsap.registerPlugin(ScrollTrigger);

interface ClosingProps {
  data: ClosingData;
  families: readonly Family[];
}

interface Selection {
  family: Family;
  product: Product;
}

/**
 * Cierre: las cuatro familias como franjas con su propio degradé; la elegida se ensancha y el
 * pedido (producto, formato, botón) toma su tema. Sigue al escenario en el flujo normal.
 */
export default function Closing({ data, families }: ClosingProps) {
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLElement>(null);
  const [productId, setProductId] = useState('');
  const [chosenFormat, setChosenFormat] = useState('');

  // Entrada corta, una sola vez. Con movimiento reducido no se crea nada.
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) return;
    const ctx = gsap.context(() => {
      gsap.from(root.querySelectorAll('[data-closing-in]'), {
        y: 40,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: { trigger: root, start: 'top 70%', once: true },
      });
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  let selection: Selection | null = null;
  for (const family of families) {
    const product = family.products.find((p) => p.id === productId);
    if (product) selection = { family, product };
  }
  const format = selection
    ? selection.product.formats.includes(chosenFormat)
      ? chosenFormat
      : (selection.product.formats[0] ?? '')
    : '';

  const message = selection
    ? productOrderMessage({
        productName: selection.product.name,
        familyLabel: selection.family.label,
        format: format || undefined,
        price: priceFor(selection.product, format),
      })
    : genericOrderMessage();
  // El fondo continúa el del escenario al terminar: sale del `to` de la última familia.
  const lastTheme = families[families.length - 1]?.theme;
  const canvas = lastTheme
    ? ({ '--closing-canvas': lastTheme.gradient[2] } as CSSProperties)
    : undefined;
  const href = buildWhatsAppUrl(site.whatsappNumber, message);
  const orderStyle = selection ? (themeVars(selection.family.theme) as CSSProperties) : undefined;

  return (
    <section
      ref={rootRef}
      id={data.id}
      className="closing"
      aria-labelledby="closing-title"
      style={canvas}
    >
      <div className="closing__head" data-closing-in>
        <h2 id="closing-title" className="closing__title">
          {data.headline}
        </h2>
        <p className="closing__lead">{data.intro}</p>
      </div>

      <div className="closing__stripes">
        {families.map((family) => {
          const selected = selection?.family.id === family.id;
          const shown = (selected ? selection?.product : undefined) ?? family.products[0] ?? null;
          return (
            <article
              key={family.id}
              className="stripe"
              data-selected={selected ? 'true' : undefined}
              style={themeVars(family.theme) as CSSProperties}
              data-closing-in
            >
              <h3 className="chip stripe__name">{family.label}</h3>
              {shown ? <ProductArt product={shown} kind={family.id} /> : null}
              <ChoiceGroup
                legend={`Productos de ${family.label}`}
                hideLegend
                className="stripe__list"
                name="closing-product"
                options={family.products.map((p) => ({ value: p.id, label: p.name }))}
                value={selected ? productId : ''}
                onChange={(value) => {
                  setProductId(value);
                  setChosenFormat('');
                }}
              />
            </article>
          );
        })}
      </div>

      <div className="closing__order" style={orderStyle} data-closing-in>
        <div className="closing__summary" aria-live="polite">
          {selection ? (
            <p>
              <span className="closing__kicker">{data.summaryPrefix}</span>
              <strong>{selection.product.name}</strong>
              <span className="closing__price">
                {formatPrice(priceFor(selection.product, format))}
              </span>
            </p>
          ) : (
            <p>{data.summaryEmpty}</p>
          )}
        </div>
        {selection && selection.product.formats.length > 0 ? (
          <ChoiceGroup
            legend={data.formatLegend}
            hideLegend
            name={`closing-format-${selection.product.id}`}
            options={selection.product.formats.map((f) => ({ value: f, label: f }))}
            value={format}
            onChange={setChosenFormat}
          />
        ) : null}
        <OrderLink
          href={href}
          fallbackLabel="Pedir (WhatsApp sin configurar)"
          className="order--main order--closing"
        >
          {data.orderLabel}
        </OrderLink>
      </div>
    </section>
  );
}
