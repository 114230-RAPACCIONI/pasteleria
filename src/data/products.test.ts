import { describe, expect, it } from 'vitest';
import { closing, families } from './products';

const products = families.flatMap((family) => family.products);

describe('catálogo', () => {
  it('incluye los 18 productos informados por el negocio', () => {
    expect(products).toHaveLength(18);
  });

  it('no repite ids de familias ni de productos', () => {
    const familyIds = families.map((family) => family.id);
    const productIds = products.map((product) => product.id);
    expect(new Set(familyIds).size).toBe(familyIds.length);
    expect(new Set(productIds).size).toBe(productIds.length);
  });

  it('no inventa precios: todos son null hasta que el negocio los informe', () => {
    expect(products.every((product) => product.price === null)).toBe(true);
  });

  it('cada familia tiene tema de tres colores y al menos un producto', () => {
    for (const family of families) {
      expect(family.theme.gradient).toHaveLength(3);
      expect(family.products.length).toBeGreaterThan(0);
    }
  });
});

describe('cierre', () => {
  it('tiene titular y copy en borrador hasta que se apruebe', () => {
    expect(closing.headline.length).toBeGreaterThan(0);
    expect(closing.copyStatus).toBe('draft');
  });
});
