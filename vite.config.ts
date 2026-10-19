import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import { loadEnv, type HtmlTagDescriptor, type Plugin } from 'vite';
import { defineConfig } from 'vitest/config';

/**
 * Metadatos que dependen del entorno (se resuelven al compilar, no en el navegador):
 * - `%BRAND_NAME%` en index.html -> VITE_BRAND_NAME (por defecto «Yins»).
 * - canonical, og:url y JSON-LD `Bakery` solo si VITE_SITE_URL está definido: no se inventa dominio.
 * El JSON-LD lleva únicamente nombre y URL; teléfono, dirección y horarios se suman cuando existan
 * datos reales (docs/PENDING.md).
 */
function seoHtml(): Plugin {
  let env: Record<string, string> = {};
  return {
    name: 'seo-html',
    config(_, { mode }) {
      env = loadEnv(mode, process.cwd(), 'VITE_');
    },
    transformIndexHtml(html) {
      const brand = env['VITE_BRAND_NAME'] || 'Yins';
      const url = (env['VITE_SITE_URL'] ?? '').replace(/\/+$/, '');
      const tags: HtmlTagDescriptor[] = [];
      if (url) {
        tags.push(
          { tag: 'link', attrs: { rel: 'canonical', href: `${url}/` }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:url', content: `${url}/` }, injectTo: 'head' },
        );
      }
      const bakery = { '@context': 'https://schema.org', '@type': 'Bakery', name: brand };
      tags.push({
        tag: 'script',
        attrs: { type: 'application/ld+json' },
        children: JSON.stringify(url ? { ...bakery, url: `${url}/` } : bakery),
        injectTo: 'head',
      });
      return { html: html.replaceAll('%BRAND_NAME%', brand), tags };
    },
  };
}

export default defineConfig({
  plugins: [react(), seoHtml()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    rollupOptions: {
      output: {
        // GSAP queda en su propio chunk para cachearlo aparte del código de la landing.
        codeSplitting: {
          groups: [{ name: 'gsap', test: /node_modules[\\/]gsap/ }],
        },
      },
    },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
});
