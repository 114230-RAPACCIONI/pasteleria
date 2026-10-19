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

/** Forma de la ilustración dentro de la familia (solo «budines» tiene más de una). */
export type ArtShape = 'loaf' | 'muffins' | 'brownie';

/** Variables CSS `--art-*` de la ilustración: el color de cada producto. */
export interface ProductArtSpec {
  shape?: ArtShape;
  palette: Readonly<Record<`--art-${string}`, string>>;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  /** Precio en ARS o `null` si todavía no está definido. */
  price: number | null;
  /** Precio por formato cuando difiere del precio base (que corresponde al primer formato). */
  formatPrices?: Readonly<Record<string, number>>;
  /** Formatos disponibles (entera, porción, caja…). Vacío = sin definir. */
  formats: readonly string[];
  /** Variantes (sabor, relleno…). Vacío = sin definir. */
  variants: readonly Variant[];
  /** Imagen recortada con transparencia, relativa a src/assets/products. `null` = ilustración. */
  image: string | null;
  /** Forma y colores de la ilustración provisoria (se usa mientras `image` sea `null`). */
  art?: ProductArtSpec;
}

export interface Family {
  id: FamilyId;
  label: string;
  headline: string;
  copyStatus: 'draft' | 'approved';
  theme: SceneTheme;
  products: readonly Product[];
}

const cake = (sponge: string, cream: string, top: string, shade: string): ProductArtSpec => ({
  palette: { '--art-sponge': sponge, '--art-cream': cream, '--art-top': top, '--art-shade': shade },
});
const tart = (crust: string, dark: string, fill: string, topping: string): ProductArtSpec => ({
  palette: {
    '--art-crust': crust,
    '--art-crust-dark': dark,
    '--art-fill': fill,
    '--art-topping': topping,
  },
});
const cookie = (base: string, dark: string, filling: string, dots: string): ProductArtSpec => ({
  palette: {
    '--art-cookie': base,
    '--art-cookie-dark': dark,
    '--art-ddl': filling,
    '--art-coco': dots,
  },
});
const loaf = (body: string, top: string, line: string): ProductArtSpec => ({
  shape: 'loaf',
  palette: { '--art-loaf': body, '--art-loaf-top': top, '--art-loaf-line': line },
});

/** Color de la ilustración de cada producto (ver `ProductArt`). */
const ART: Readonly<Record<string, ProductArtSpec>> = {
  'carrot-cake': cake('#B8662E', '#FFF7E8', '#FFF7E8', '#7A3F18'),
  matilda: cake('#4A2417', '#D9A05B', '#3A1A12', '#2A120C'),
  'red-velvet': cake('#B3122E', '#FFF7EC', '#FFF7EC', '#7A0A1E'),
  'selva-negra': cake('#3A1A12', '#FFF4E6', '#FFF4E6', '#24100B'),
  'lemon-pie': tart('#E0A458', '#B87430', '#F6E66A', '#FFF7E0'),
  'key-lime-pie': tart('#C98A4B', '#A86A33', '#C6DE6A', '#F4FFD0'),
  'streusel-de-peras': tart('#D99A4E', '#B87430', '#E9C98A', '#8A5A2B'),
  'tarta-de-frutilla': tart('#E0A458', '#B87430', '#FFF1C2', '#E0304F'),
  'tarta-de-coco-y-ddl': tart('#D99A4E', '#B87430', '#C98A4B', '#FFF4DE'),
  'tarta-de-ricota': tart('#E0A458', '#B87430', '#FFF7E0', '#F6E66A'),
  cookies: cookie('#D9A05B', '#A86A33', '#3A1A12', '#3A1A12'),
  alfajores: cookie('#E6C9A0', '#C9A27A', '#A8601F', '#FFF4DE'),
  pepas: cookie('#E6B36A', '#C98A4B', '#C03A2B', '#C03A2B'),
  'sablee-de-almendras': cookie('#EAD2A8', '#C9A27A', '#C9A27A', '#FFF4DE'),
  'budin-de-limon': loaf('#E8C84A', '#FFF1B0', '#C9A22A'),
  'budin-de-banana': loaf('#C98A4B', '#E3B26A', '#8A5A2B'),
  'muffins-de-arandanos': {
    shape: 'muffins',
    palette: { '--art-muffin': '#D9A05B', '--art-cup': '#F5E6C8', '--art-berry': '#3B3A8C' },
  },
  brownie: {
    shape: 'brownie',
    palette: {
      '--art-brownie': '#4A2417',
      '--art-brownie-top': '#6A3B2C',
      '--art-brownie-shade': '#2E140C',
    },
  },
};

/**
 * Contenido de BORRADOR: descripciones, formatos, variantes y precios son propuestas coherentes
 * con el nombre de cada producto, no datos confirmados por el negocio (ver docs/PENDING.md).
 */
const item = (
  id: string,
  name: string,
  description: string,
  formats: readonly (readonly [label: string, price: number])[],
  variants: readonly (readonly [label: string, swatch: string])[],
): Product => ({
  id,
  name,
  description,
  price: formats[0]?.[1] ?? null,
  formatPrices: Object.fromEntries(formats),
  formats: formats.map(([label]) => label),
  variants: variants.map(([label, swatch]) => ({
    id: label.toLowerCase().replace(/\s+/g, '-'),
    label,
    swatch,
  })),
  image: null,
  art: ART[id],
});

const WHOLE_SLICE = (whole: number, slice: number) =>
  [
    ['Entera', whole],
    ['Porción', slice],
  ] as const;

export const families: readonly Family[] = [
  {
    id: 'tortas',
    label: 'Tortas',
    headline: 'Cortá y no preguntes.',
    copyStatus: 'approved',
    theme: {
      gradient: ['#FFB8BE', '#F0304F', '#B30E2C'],
      foreground: '#FFFFFF',
      accent: '#FFFFFF',
      accentForeground: '#B30E2C',
    },
    products: [
      item(
        'carrot-cake',
        'Carrot cake',
        'Bizcochuelo húmedo de zanahoria y nueces, con frosting de queso crema.',
        WHOLE_SLICE(32000, 5200),
        [
          ['Nueces', '#C9A27A'],
          ['Pasas', '#6B3A2A'],
        ],
      ),
      item(
        'matilda',
        'Matilda',
        'Torta de chocolate bien húmeda, rellena y cubierta con ganache.',
        WHOLE_SLICE(34000, 5500),
        [
          ['Dulce de leche', '#C98A4B'],
          ['Crema', '#FFF1DC'],
        ],
      ),
      item(
        'red-velvet',
        'Red velvet',
        'Bizcochuelo rojo suave con capas de crema de queso.',
        WHOLE_SLICE(36000, 5800),
        [
          ['Queso crema', '#FFF7E0'],
          ['Frutos rojos', '#B30E2C'],
        ],
      ),
      item(
        'selva-negra',
        'Selva negra',
        'Chocolate, crema chantilly y cerezas sobre bizcochuelo embebido.',
        WHOLE_SLICE(35000, 5600),
        [
          ['Cerezas', '#7A0F1F'],
          ['Chocolate', '#3A1A12'],
        ],
      ),
    ],
  },
  {
    id: 'tartas',
    label: 'Tartas',
    headline: 'Crocante por abajo.',
    copyStatus: 'approved',
    theme: {
      gradient: ['#F4FF9A', '#C6E23B', '#6A9A12'],
      foreground: '#1B2605',
      accent: '#1B2605',
      accentForeground: '#F4FF9A',
    },
    products: [
      item(
        'lemon-pie',
        'Lemon pie',
        'Base crocante, crema de limón y merengue tostado.',
        WHOLE_SLICE(24000, 4200),
        [['Merengue', '#FFF7E0']],
      ),
      item(
        'key-lime-pie',
        'Key lime pie',
        'Crema fresca de lima sobre base de galletitas, bien cítrica.',
        WHOLE_SLICE(25000, 4300),
        [['Lima', '#9ACD32']],
      ),
      item(
        'streusel-de-peras',
        'Streusel de peras',
        'Peras tiernas con canela bajo una cobertura crocante de manteca.',
        WHOLE_SLICE(23000, 4000),
        [['Canela', '#B87430']],
      ),
      item(
        'tarta-de-frutilla',
        'Tarta de frutilla',
        'Masa sablée, crema pastelera y frutillas frescas.',
        WHOLE_SLICE(26000, 4500),
        [['Frutilla', '#E0304F']],
      ),
      item(
        'tarta-de-coco-y-ddl',
        'Tarta de coco y DDL',
        'Dulce de leche, coco rallado y masa quebradiza.',
        WHOLE_SLICE(24000, 4200),
        [
          ['Dulce de leche', '#C98A4B'],
          ['Coco', '#FFF4DE'],
        ],
      ),
      item(
        'tarta-de-ricota',
        'Tarta de ricota',
        'Relleno cremoso de ricota con aroma a limón sobre masa dorada.',
        WHOLE_SLICE(22000, 3900),
        [['Limón', '#F6E66A']],
      ),
    ],
  },
  {
    id: 'galletitas',
    label: 'Galletitas y alfajores',
    headline: 'Solo uno, dijiste.',
    copyStatus: 'approved',
    theme: {
      gradient: ['#FFD9A0', '#C77A1E', '#4A2517'],
      foreground: '#FFFFFF',
      accent: '#FFFFFF',
      accentForeground: '#4A2517',
    },
    products: [
      item(
        'cookies',
        'Cookies',
        'Crocantes por fuera, blandas por dentro, con chips de chocolate.',
        [
          ['Unidad', 1800],
          ['Caja x6', 9500],
        ],
        [
          ['Chocolate', '#3A1A12'],
          ['Nuez', '#C98A4B'],
        ],
      ),
      item(
        'alfajores',
        'Alfajores',
        'Tapas de manteca rellenas de dulce de leche.',
        [
          ['Unidad', 2200],
          ['Caja x6', 12000],
        ],
        [
          ['Coco', '#FFF4DE'],
          ['Chocolate', '#4A2517'],
          ['Maicena', '#F6D9B6'],
        ],
      ),
      item(
        'pepas',
        'Pepas',
        'Galletitas de manteca con un centro de dulce de membrillo.',
        [
          ['Bolsa 250 g', 6500],
          ['Bolsa 500 g', 11500],
        ],
        [
          ['Membrillo', '#C03A2B'],
          ['Dulce de leche', '#C98A4B'],
        ],
      ),
      item(
        'sablee-de-almendras',
        'Sablée de almendras',
        'Galletita de manteca, arenosa y con almendras.',
        [
          ['Bolsa 200 g', 7000],
          ['Bolsa 400 g', 12500],
        ],
        [['Almendras', '#E6C9A0']],
      ),
    ],
  },
  {
    id: 'budines',
    label: 'Budines y muffins',
    headline: 'Para el café de las cinco.',
    copyStatus: 'approved',
    theme: {
      gradient: ['#FFE08A', '#FF7A2B', '#E0430E'],
      foreground: '#2B0E04',
      accent: '#2B0E04',
      accentForeground: '#FFE45C',
    },
    products: [
      item(
        'budin-de-limon',
        'Budín de limón',
        'Miga húmeda y glasé de limón.',
        [
          ['Entero', 9500],
          ['Rodaja', 2200],
        ],
        [['Glasé', '#FFF7E0']],
      ),
      item(
        'budin-de-banana',
        'Budín de banana',
        'Banana bien madura y nueces, con miga tierna.',
        [
          ['Entero', 9500],
          ['Rodaja', 2200],
        ],
        [
          ['Nueces', '#C9A27A'],
          ['Chocolate', '#3A1A12'],
        ],
      ),
      item(
        'muffins-de-arandanos',
        'Muffins de arándanos',
        'Muffins esponjosos con arándanos y tope azucarado.',
        [
          ['Unidad', 2800],
          ['Caja x4', 10000],
        ],
        [['Arándanos', '#3B3A8C']],
      ),
      item(
        'brownie',
        'Brownie',
        'Denso, con borde crocante y centro húmedo de chocolate.',
        [
          ['Porción', 3200],
          ['Caja x6', 17000],
        ],
        [
          ['Nuez', '#C98A4B'],
          ['Dulce de leche', '#C98A4B'],
        ],
      ),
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
