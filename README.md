# Mal Espíritu — Portal Paranormal + Estudio CMS en Cloudflare

Aplicación **Astro 5 SSR** preparada nativamente para **Cloudflare Pages / Workers** (`@astrojs/cloudflare`) con **Hero 3D Parallax + Niebla Volumétrica** y **Panel de Administración Propio (`/admin`)** usando **Cloudflare Workers KV** (y soporte opcional para **Cloudflare R2**).

---

## Cómo administra el dueño el sitio (`/admin`)

1. Abre `/admin` (`http://localhost:4321/admin` en local o `https://tu-sitio.pages.dev/admin` en Cloudflare).
2. Inicia sesión con tu `ADMIN_PASSWORD` (en desarrollo local por defecto: `malespiritu2026`).
3. Desde el **Estudio CMS** puedes:
   - **Expedientes / Historias:** Publicar y editar historias con foto principal, galería Lightbox, video (YouTube/MP4), audio/psicofonía (MP3/WAV), nivel de peligro y etiquetas.
   - **Noticias:** Publicar reportajes por categoría y destacar boletines de **"Última Hora"**.
   - **Bandeja de Confesiones:** Revisar relatos y fotografías enviados por usuarios desde *"Confiesa tu Historia"* y publicarlos como expediente en **1 clic**.
   - **Portada y Textos:** Editar textos y fondo del Hero 3D, elegir la **Historia Destacada del Mes**, editar tarjetas de **Curiosidades del Más Allá** y ajustar el SEO.
   - **Biblioteca de Imágenes:** Subir fotos, audios y videos arrastrándolos desde tu PC o celular (almacenados directamente en Cloudflare KV / R2).

---

## Desarrollo Local (con emulador Cloudflare KV persistente)

```bash
npm install
npm run dev
```

Durante `npm run dev`, Astro levanta automáticamente el proxy local de Cloudflare (`Miniflare`) guardando tu base de datos y fotos en `.wrangler/state/` igual que en Cloudflare real.

---

## Despliegue en Cloudflare Pages (100 % Gratis)

1. Sube este repositorio a tu GitHub (`XanderGuevara/mal-espiritu`).
2. En el panel de **Cloudflare → Workers & Pages → Create → Pages → Connect to Git**, selecciona `mal-espiritu`:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Crea un espacio **Workers KV** gratuito para guardar tus noticias, historias e imágenes:
   - Ve a **Cloudflare → Storage & Databases → KV → Create a namespace** (por ejemplo `mal-espiritu-cms`).
   - En tu proyecto de Pages ve a **Settings → Bindings → Add → KV Namespace**:
     - **Variable name:** `CMS_KV`
     - **KV namespace:** selecciona `mal-espiritu-cms`.
   - *(Opcional para archivos multimedia gigantes)* Puedes añadir también un bucket **R2** con el nombre `CMS_MEDIA`.
4. En **Settings → Variables and Secrets**, agrega:
   - `ADMIN_PASSWORD`: La contraseña privada del dueño para `/admin`.
   - `SESSION_SECRET`: Una cadena aleatoria larga para firmar las cookies de sesión.
   - `PUBLIC_SITE_URL`: Tu dominio de Cloudflare (ej. `https://mal-espiritu.pages.dev`).
