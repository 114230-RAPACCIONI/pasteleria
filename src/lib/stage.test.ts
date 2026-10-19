import { describe, expect, it } from 'vitest';
import {
  formatPrice,
  gradientCss,
  nameChars,
  nameLines,
  priceFor,
  sceneIndexAt,
  sceneLabel,
  scrollPositionForScene,
  segmentFill,
  themeVars,
} from './stage';

describe('themeVars', () => {
  it('expone el tema como variables CSS', () => {
    const vars = themeVars({
      gradient: ['#111111', '#222222', '#333333'],
      foreground: '#fff',
      accent: '#eee',
      accentForeground: '#000',
    });
    expect(vars).toEqual({
      '--scene-from': '#111111',
      '--scene-mid': '#222222',
      '--scene-to': '#333333',
      '--scene-fg': '#fff',
      '--scene-accent': '#eee',
      '--scene-accent-fg': '#000',
    });
  });
});

describe('formatPrice', () => {
  it('muestra [A DEFINIR] si no hay precio', () => {
    expect(formatPrice(null)).toBe('[A DEFINIR]');
  });
  it('formatea en es-AR', () => {
    expect(formatPrice(12500)).toMatch(/^\$ 12\.500$/);
  });
});

describe('sceneLabel', () => {
  it('arma «01 / 04 — TORTAS»', () => {
    expect(sceneLabel(0, 4, 'Tortas')).toBe('01 / 04 — TORTAS');
  });
});

describe('sceneIndexAt', () => {
  it('divide el progreso en tramos iguales', () => {
    expect(sceneIndexAt(0, 4)).toBe(0);
    expect(sceneIndexAt(0.24, 4)).toBe(0);
    expect(sceneIndexAt(0.25, 4)).toBe(1);
    expect(sceneIndexAt(0.99, 4)).toBe(3);
  });
  it('acota fuera de rango y sin escenas', () => {
    expect(sceneIndexAt(1, 4)).toBe(3);
    expect(sceneIndexAt(-1, 4)).toBe(0);
    expect(sceneIndexAt(5, 4)).toBe(3);
    expect(sceneIndexAt(0.5, 0)).toBe(0);
  });
});

describe('segmentFill', () => {
  it('llena los segmentos de forma lineal', () => {
    expect(segmentFill(0.125, 4, 0)).toBeCloseTo(0.5);
    expect(segmentFill(0.125, 4, 1)).toBe(0);
    expect(segmentFill(0.6, 4, 0)).toBe(1);
    expect(segmentFill(1, 4, 3)).toBe(1);
  });
});

describe('scrollPositionForScene', () => {
  it('apunta al centro del tramo y es coherente con sceneIndexAt', () => {
    const start = 100;
    const end = 500;
    for (let i = 0; i < 4; i += 1) {
      const y = scrollPositionForScene(i, 4, start, end);
      expect(sceneIndexAt((y - start) / (end - start), 4)).toBe(i);
    }
    expect(scrollPositionForScene(0, 4, start, end)).toBe(150);
  });
  it('acota el índice', () => {
    expect(scrollPositionForScene(9, 4, 0, 400)).toBe(350);
    expect(scrollPositionForScene(-2, 4, 0, 400)).toBe(50);
  });
});

describe('nameLines / nameChars', () => {
  it('deja una línea las etiquetas cortas', () => {
    expect(nameLines('Tortas')).toEqual(['Tortas']);
    expect(nameLines('Tartas')).toEqual(['Tartas']);
  });
  it('parte las largas por el espacio más cercano al medio', () => {
    expect(nameLines('Galletitas y alfajores')).toEqual(['Galletitas', 'y alfajores']);
    expect(nameLines('Budines y muffins')).toEqual(['Budines y', 'muffins']);
  });
  it('cuenta la línea más larga', () => {
    expect(nameChars(['Galletitas', 'y alfajores'])).toBe(11);
    expect(nameChars([])).toBe(1);
  });
});

describe('gradientCss', () => {
  it('arma el degradé con los tres colores del tema', () => {
    expect(
      gradientCss({
        gradient: ['#111111', '#222222', '#333333'],
        foreground: '#fff',
        accent: '#eee',
        accentForeground: '#000',
      }),
    ).toBe('linear-gradient(160deg, #111111, #222222, #333333)');
  });
});

describe('priceFor', () => {
  const product = { price: 100, formatPrices: { Entera: 100, Porción: 20 } };
  it('usa el precio del formato elegido', () => {
    expect(priceFor(product, 'Porción')).toBe(20);
  });
  it('cae al precio base si el formato no tiene precio propio', () => {
    expect(priceFor(product, 'Otro')).toBe(100);
    expect(priceFor({ price: null }, undefined)).toBeNull();
  });
});
