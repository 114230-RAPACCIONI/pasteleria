/**
 * Catálogo de Yins. Fuente única de verdad para escenas, nombres, precios y variantes.
 *
 * Reglas:
 * - Los nombres de producto son los que informó el negocio. Descripciones, precios, formatos y
 *   variantes todavía no se conocen: quedan en `[A DEFINIR]` / `null` / `[]` y se ven a propósito
 *   en pantalla hasta completarlos. No inventar datos comerciales.
 * - La AGRUPACIÓN en familias (= escenas del scroll) es una propuesta pendiente de aprobación
 *   (ver docs/design-brief.md). Los titulares son borradores (`copyStatus: 'draft'`).
 */

export type FamilyId = 'tortas' | 'tartas' | 'galletitas' | 'budines';

/** Variables CSS que cambian por escena (ver src/styles/tokens.css). */
export interface SceneTheme {
  gradient: readonly [string, string, string];
  /** Color de texto principal sobre la escena. */
  foreground: string;
  /** Color de fondo de las píldoras y botones activos. */
  accent: string;
  accentForeground: string;
}

export interface Variant {
  id: string;
  label: string;
  /** Color del puntito de variante. */
  swatch: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  /** Precio en ARS o `null` si todavía no está definido. */
  price: number | null;
  /** Formatos disponibles (entera, porción, caja…). Vacío = sin definir. */
  formats: readonly string[];
  /** Variantes (sabor, relleno…). Vacío = sin definir. */
  variants: readonly Variant[];
  /** Imagen recortada con transparencia, relativa a src/assets/products. `null` = placeholder. */
  image: string | null;
}

export interface Family {
  id: FamilyId;
  label: string;
  headline: string;
  copyStatus: 'draft' | 'approved';
  theme: SceneTheme;
  products: readonly Product[];
}

const TBD = '[A DEFINIR]';

const item = (id: string, name: string, formats: readonly string[] = []): Product => ({
  id,
  name,
  description: TBD,
  price: null,
  formats,
  variants: [],
  // Foto provisoria de stock (Pexels): ver docs/PENDING.md. Reemplazar por la foto real.
  image: `${id}.jpg`,
});

export const families: readonly Family[] = [
  {
    id: 'tortas',
    label: 'Tortas',
    headline: 'Mala influencia.',
    copyStatus: 'draft',
    theme: {
      gradient: ['#FFB8BE', '#F0304F', '#B30E2C'],
      foreground: '#FFFFFF',
      accent: '#FFFFFF',
      accentForeground: '#B30E2C',
    },
    products: [
      item('carrot-cake', 'Carrot cake', ['Entera', 'Porción']),
      item('matilda', 'Matilda', ['Entera', 'Porción']),
      item('red-velvet', 'Red velvet', ['Entera', 'Porción']),
      item('selva-negra', 'Selva negra', ['Entera', 'Porción']),
    ],
  },
  {
    id: 'tartas',
    label: 'Tartas',
    headline: '[TITULAR A DEFINIR]',
    copyStatus: 'draft',
    theme: {
      gradient: ['#F4FF9A', '#C6E23B', '#6A9A12'],
      foreground: '#1B2605',
      accent: '#1B2605',
      accentForeground: '#F4FF9A',
    },
    products: [
      item('lemon-pie', 'Lemon pie'),
      item('key-lime-pie', 'Key lime pie'),
      item('streusel-de-peras', 'Streusel de peras'),
      item('tarta-de-frutilla', 'Tarta de frutilla'),
      item('tarta-de-coco-y-ddl', 'Tarta de coco y DDL'),
      item('tarta-de-ricota', 'Tarta de ricota'),
    ],
  },
  {
    id: 'galletitas',
    label: 'Galletitas y alfajores',
    headline: 'Partido al medio.',
    copyStatus: 'draft',
    theme: {
      gradient: ['#FFD9A0', '#C77A1E', '#4A2517'],
      foreground: '#FFFFFF',
      accent: '#FFFFFF',
      accentForeground: '#4A2517',
    },
    products: [
      item('cookies', 'Cookies'),
      item('alfajores', 'Alfajores'),
      item('pepas', 'Pepas'),
      item('sablee-de-almendras', 'Sablée de almendras'),
    ],
  },
  {
    id: 'budines',
    label: 'Budines y muffins',
    headline: 'Una no alcanza.',
    copyStatus: 'draft',
    theme: {
      gradient: ['#FFE08A', '#FF7A2B', '#E0430E'],
      foreground: '#2B0E04',
      accent: '#2B0E04',
      accentForeground: '#FFE45C',
    },
    products: [
      item('budin-de-limon', 'Budín de limón'),
      item('budin-de-banana', 'Budín de banana'),
      item('muffins-de-arandanos', 'Muffins de arándanos'),
      item('brownie', 'Brownie'),
    ],
  },
];

/**
 * Pantalla de cierre. Titular y textos son borrador (`copyStatus: 'draft'`): pendientes de
 * aprobar (ver docs/PENDING.md). Las familias y productos que se ofrecen salen de `families`.
 */
export interface Closing {
  id: string;
  /** Texto de «Siguiente» en la última escena. */
  navLabel: string;
  headline: string;
  copyStatus: 'draft' | 'approved';
  intro: string;
  summaryEmpty: string;
  summaryPrefix: string;
  formatLegend: string;
  orderLabel: string;
}

export const closing: Closing = {
  id: 'cierre',
  navLabel: 'Cierre',
  headline: 'Bueno. ¿Pedimos?',
  copyStatus: 'draft',
  intro: 'Elegí qué querés y lo pedimos por WhatsApp.',
  summaryEmpty: 'Todavía no elegiste nada.',
  summaryPrefix: 'Tu pedido',
  formatLegend: 'Formato',
  orderLabel: 'Pedir por WhatsApp',
};
