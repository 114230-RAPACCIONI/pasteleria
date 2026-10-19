import { useEffect, useState } from 'react';
import { site } from '@/config/site';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { buildWhatsAppUrl, genericOrderMessage } from '@/lib/whatsapp';
import OrderLink from './OrderLink';

/**
 * Móvil: botón de pedir siempre al alcance del pulgar. Se esconde cuando el cierre está en
 * pantalla (ahí hay un botón propio) para no tapar contenido. Respeta la safe-area (ver CSS).
 */
export default function StickyOrder({ hideWhenVisibleId }: { hideWhenVisibleId: string }) {
  const narrow = useMediaQuery('(max-width: 767px)');
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!narrow) return;
    const target = document.getElementById(hideWhenVisibleId);
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) =>
      setHidden(Boolean(entry?.isIntersecting)),
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [narrow, hideWhenVisibleId]);

  if (!narrow) return null;
  const href = buildWhatsAppUrl(site.whatsappNumber, genericOrderMessage());

  return (
    <div className={`sticky-order${hidden ? ' sticky-order--hidden' : ''}`} inert={hidden}>
      <OrderLink
        href={href}
        fallbackLabel="Pedir (WhatsApp sin configurar)"
        className="order--sticky"
      >
        Pedir por WhatsApp
      </OrderLink>
    </div>
  );
}
