import { describe, expect, it } from 'vitest';
import {
  buildWhatsAppUrl,
  genericOrderMessage,
  orderMessage,
  productOrderMessage,
} from './whatsapp';

describe('buildWhatsAppUrl', () => {
  it('devuelve null si no hay número', () => {
    expect(buildWhatsAppUrl('', 'Hola')).toBeNull();
  });

  it('devuelve null si el número es demasiado corto o largo', () => {
    expect(buildWhatsAppUrl('123', 'Hola')).toBeNull();
    expect(buildWhatsAppUrl('1'.repeat(16), 'Hola')).toBeNull();
  });

  it('limpia símbolos del número y codifica el mensaje', () => {
    expect(buildWhatsAppUrl('+54 351 123-4567', 'Hola! Quiero 1 torta')).toBe(
      'https://wa.me/543511234567?text=Hola!%20Quiero%201%20torta',
    );
  });

  it('omite el parámetro text si el mensaje está vacío', () => {
    expect(buildWhatsAppUrl('543511234567', '   ')).toBe('https://wa.me/543511234567');
  });
});

describe('orderMessage', () => {
  it('incluye el formato cuando existe', () => {
    expect(orderMessage('Torta X', 'Entera')).toBe('Hola! Quiero pedir: Torta X (Entera).');
  });

  it('funciona sin formato', () => {
    expect(orderMessage('Torta X')).toBe('Hola! Quiero pedir: Torta X.');
  });
});

describe('productOrderMessage', () => {
  it('incluye producto, formato y familia', () => {
    expect(
      productOrderMessage({ productName: 'Lemon pie', familyLabel: 'Tartas', format: 'Entera' }),
    ).toBe('Hola! Quiero pedir: Lemon pie (Entera) — Tartas.');
  });

  it('funciona solo con el nombre del producto', () => {
    expect(productOrderMessage({ productName: 'Brownie' })).toBe('Hola! Quiero pedir: Brownie.');
  });

  it('menciona el precio solo si no es null ni undefined', () => {
    expect(productOrderMessage({ productName: 'Brownie', price: null })).not.toContain('Precio');
    expect(productOrderMessage({ productName: 'Brownie', price: undefined })).not.toContain(
      'Precio',
    );
    expect(productOrderMessage({ productName: 'Brownie', price: 4500 })).toMatch(
      /Precio: \$ 4\.500\.$/,
    );
  });

  it('se codifica bien dentro del enlace', () => {
    const url = buildWhatsAppUrl(
      '543511234567',
      productOrderMessage({
        productName: 'Sablée de almendras',
        familyLabel: 'Galletitas y alfajores',
      }),
    );
    expect(url).toContain('https://wa.me/543511234567?text=');
    expect(decodeURIComponent(url?.split('text=')[1] ?? '')).toBe(
      'Hola! Quiero pedir: Sablée de almendras — Galletitas y alfajores.',
    );
  });
});

describe('genericOrderMessage', () => {
  it('es un saludo sin producto', () => {
    expect(genericOrderMessage()).toBe('Hola! Quiero hacer un pedido. ¿Me ayudan a elegir?');
  });
  it('sin número válido no arma enlace', () => {
    expect(buildWhatsAppUrl('', genericOrderMessage())).toBeNull();
  });
});
