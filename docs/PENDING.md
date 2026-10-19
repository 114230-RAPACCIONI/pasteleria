# Pendientes que dependen de la persona dueña del proyecto

Todo lo que no se puede resolver sin información o acciones tuyas. Se actualiza a medida que se
resuelve (borrar el ítem al completarlo).

## Para empezar a desarrollar (una vez)

- [ ] **Instalar la configuración de Claude Code y el CI:** `bash scripts/install-claude-config.sh`.
      Las herramientas remotas con las que se preparó el repo no pueden escribir en `.claude/` ni
      en `.github/workflows/`, así que agentes, skills, comandos, `settings.json` (permisos y hook
      de formato) y `ci.yml` quedaron en `claude-config/`. Hasta correr el script **no están
      activos**. Después se pueden borrar `claude-config/` y el script.
- [ ] Ejecutar `npm install` en la carpeta del proyecto (usa Node 22; `nvm use` toma `.nvmrc`).
- [ ] Copiar `.env.example` a `.env.local`.
- [ ] Inicializar el commit inicial y conectar un remoto en GitHub si querés CI
      (`.github/workflows/ci.yml` ya está listo). El repo fue inicializado pero no tiene commits.

## Marca y contenido

- [ ] Logo de Yins (el nombre ya está cargado).
- [ ] **Aprobar la agrupación en 4 escenas** (tortas / tartas / galletitas y alfajores / budines y muffins; brownie quedó con budines por afinidad, a confirmar) .
- [ ] Personalidad de la marca (ver preguntas abiertas en `docs/design-brief.md`).
- [ ] Catálogo real: nombres, descripciones, precios, tamaños y variantes de los 18 productos
      ya listados en `src/data/products.ts`. Hoy son **borradores coherentes inventados**
      (descripciones, formatos, variantes y precios en ARS): no son datos del negocio. Reemplazar
      antes de publicar; sobre todo los precios, que viajan en el mensaje de WhatsApp.
- [ ] Aprobar o cambiar el titular del cierre («Bueno. ¿Pedimos?»). Los de las cuatro escenas
      quedaron elegidos: «Cortá y no preguntes.», «Crocante por abajo.», «Solo uno, dijiste.»,
      «Para el café de las cinco.».
- [ ] Datos operativos: zona de entrega/retiro, horarios, plazos de encargo, mínimo de compra.

## Cierre, SEO y publicación (Etapa 4)

- [ ] **Aprobar el titular y el copy del cierre** («Bueno. ¿Pedimos?» y los textos de `closing` en
      `src/data/products.ts`, hoy `copyStatus: 'draft'`).
- [ ] **`og:image` 1200×630** con foto real; después pasar `twitter:card` a `summary_large_image`
      (hoy `summary`, sin imagen). Ver el TODO en `index.html`.
- [ ] **JSON-LD `Bakery`:** hoy solo lleva nombre y URL. Sumar teléfono/WhatsApp, dirección o zona
      de servicio, horarios y redes cuando sean reales, y validar con la herramienta de resultados
      enriquecidos de Google.
- [ ] **`VITE_SITE_URL` definitiva** (canonical, `og:url` y JSON-LD se generan al compilar solo si
      está definida; con `http://localhost:5173` quedan provisorios).
- [ ] **`sitemap.xml` + línea `Sitemap:`** en `public/robots.txt` cuando haya dominio.
- [ ] Revisar título y descripción con datos reales (ciudad, zona de entrega) cuando se informen.
- [ ] Botón fijo de pedir en móvil: confirmar con la persona dueña que le sirve el mensaje
      genérico («Hola! Quiero hacer un pedido. ¿Me ayudan a elegir?»).

## Fotografía

- [ ] Sacar o conseguir fotos reales con las capas necesarias (ver skill `asset-pipeline`):
      una foto recortada por cada uno de los 18 productos (entero + porción/partido cuando aplique).
- [ ] Definir quién recorta las imágenes (PNG/WebP con transparencia).

## Canal de venta y publicación

- [ ] Número de WhatsApp real para `VITE_WHATSAPP_NUMBER`.
- [ ] Decidir si se vende solo por WhatsApp o también con pago online.
- [ ] Dominio y hosting (Vercel, Netlify o Cloudflare Pages).
- [ ] Instagram y demás redes (opcional).
- [ ] Herramienta de analítica (ver skill `landing-seo-conversion`).

## Integraciones no configuradas (a propósito)

- **MCP / navegador automatizado:** no configurado (ver `docs/DECISIONS.md`, D9).
- **Lighthouse CI y tests visuales:** no instalados; se corren a mano en el navegador cuando haya
  escenas reales.
- **Despliegue automático:** no configurado; requiere elegir hosting y cuenta.

## Fotos de producto provisorias (stock)

- [ ] **Reemplazar las 18 fotos de stock por fotos reales de Yins.** Hoy cada producto muestra una
      foto libre de Pexels en `src/assets/products/<id>.jpg` (originales en `assets-src/pexels/`,
      no versionado). No son los productos del negocio: la persona dueña tiene que sacar las suyas
      (ver skill `asset-pipeline`). Fotos usadas (ID de Pexels): carrot-cake 5121948,
      matilda 2144200, red-velvet 35622247, selva-negra 36975011, lemon-pie 37174474,
      key-lime-pie 4529015, streusel-de-peras 27098502, tarta-de-frutilla 32590845,
      tarta-de-coco-y-ddl 7565487, tarta-de-ricota 40303598, cookies 31116124, alfajores 32554156,
      pepas 7451529, sablee-de-almendras 13143701, budin-de-limon 30700685,
      budin-de-banana 4114120, muffins-de-arandanos 13600669, brownie 36500587.
- [ ] Las fotos de stock tienen fondo (no son recortes con transparencia) y se muestran como
      tarjeta recortada 4:3. Con fotos propias recortadas se puede volver al producto flotando.
