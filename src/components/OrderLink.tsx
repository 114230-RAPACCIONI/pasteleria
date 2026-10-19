import type { ReactNode } from 'react';

interface OrderLinkProps {
  /** Enlace wa.me o `null` si WhatsApp no está configurado. */
  href: string | null;
  /** Texto cuando el enlace funciona. */
  children: ReactNode;
  /** Texto cuando no hay enlace. */
  fallbackLabel: string;
  className?: string;
  /** id de la nota visible que explica por qué está deshabilitado. */
  noteId?: string;
}

/** Botón de pedido: `<a>` real si hay enlace; si no, botón con aria-disabled (nunca un `<a>` roto). */
export default function OrderLink({
  href,
  children,
  fallbackLabel,
  className = '',
  noteId,
}: OrderLinkProps) {
  const classes = `order ${className}`.trim();
  if (!href) {
    return (
      <button type="button" className={classes} aria-disabled="true" aria-describedby={noteId}>
        {fallbackLabel}
      </button>
    );
  }
  return (
    <a className={classes} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (se abre en una pestaña nueva)</span>
    </a>
  );
}
