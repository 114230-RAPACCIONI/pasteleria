# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Clientes que llegan desde Instagram o WhatsApp, casi siempre en el celular. Miran los productos y quieren pedir por WhatsApp en pocos toques.

## Product Purpose

Landing comercial de Yins, pastelería argentina con 18 productos en 4 familias (tortas, tartas, galletitas y alfajores, budines y muffins). Busca ser una marca memorable y generar pedidos directos por WhatsApp. No es e-commerce.

## Positioning

Tono irreverente (titulares como «Mala influencia.») combinado con un escenario fijo que se transforma con el scroll, una escena por familia de producto.

## Capabilities and Constraints

- Pedido = enlace `wa.me`; sin backend.
- Stack existente: React 19, Vite, TypeScript estricto, GSAP + ScrollTrigger, CSS plano con variables.
- Catálogo en `src/data/products.ts`; datos del negocio en `src/config/site.ts`.
- Titulares son borradores sin aprobar; el de «Tartas» está por definir.
- Precios, variantes y descripciones reales pendientes (ver `docs/PENDING.md`).

## Brand Commitments

Nombre: Yins. Interfaz en español rioplatense. Rechaza el estilo pastelería típico (beige, serif elegante, tres tarjetas, «Nuestra historia»).

## Evidence on Hand

Catálogo tipado en `src/data/products.ts`. No hay logo, testimonios, premios ni precios reales: no inventarlos.

## Product Principles

1. El pedido por WhatsApp es la acción que todo sostiene.
2. Primero el celular.
3. Contenido separado de la presentación.
4. No inventar información comercial; lo desconocido se marca `[A DEFINIR]`.
5. Movimiento con propósito, con alternativa para `prefers-reduced-motion`.

## Accessibility & Inclusion

Contraste ≥ 4.5:1, foco visible, áreas táctiles ≥ 44 px, HTML semántico, soporte de `prefers-reduced-motion`.
