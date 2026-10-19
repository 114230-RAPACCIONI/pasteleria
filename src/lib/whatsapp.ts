import { formatPrice } from './stage';

/**
 * Arma el enlace wa.me para pedir. Devuelve `null` si no hay un número válido,
 * así la UI puede mostrar un estado claro en vez de un botón roto.
 */
export function buildWhatsAppUrl(phone: string, message: string): string | null {
  const digits = phone.replace(/\D/g, '');
  // E.164 admite hasta 15 dígitos; menos de 8 no es un número real.
  if (digits.length < 8 || digits.length > 15) return null;

  const text = message.trim();
  const base = `https://wa.me/${digits}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function orderMessage(productName: string, format?: string): string {
  const detail = format ? ` (${format})` : '';
  return `Hola! Quiero pedir: ${productName}${detail}.`;
}

export interface OrderItem {
  productName: string;
  /** Familia (tortas, tartas…): ayuda a quien atiende a ubicar el producto. */
  familyLabel?: string;
  format?: string;
  /** Solo se menciona si ya está definido (no `null`). */
  price?: number | null;
}

/** Mensaje prellenado para un producto concreto: «Hola! Quiero pedir: X (Entera) — Tartas. Precio: $ …» */
export function productOrderMessage({
  productName,
  familyLabel,
  format,
  price,
}: OrderItem): string {
  const detail = format ? ` (${format})` : '';
  const family = familyLabel ? ` — ${familyLabel}` : '';
  const cost = price === null || price === undefined ? '' : ` Precio: ${formatPrice(price)}.`;
  return `Hola! Quiero pedir: ${productName}${detail}${family}.${cost}`;
}

/** Mensaje para los botones que no tienen un producto elegido (menú superior, cierre sin selección). */
export function genericOrderMessage(): string {
  return 'Hola! Quiero hacer un pedido. ¿Me ayudan a elegir?';
}
