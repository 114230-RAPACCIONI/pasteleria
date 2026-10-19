/**
 * Configuración del negocio. Todo lo que cambia entre marcas o entornos vive acá
 * o en `src/data/`, nunca dentro de los componentes visuales.
 */
export const site = {
  brandName: import.meta.env.VITE_BRAND_NAME || 'Yins',
  url: import.meta.env.VITE_SITE_URL || 'http://localhost:5173',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '',
  instagramHandle: import.meta.env.VITE_INSTAGRAM_HANDLE || '',
} as const;
