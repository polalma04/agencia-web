# Web de la agencia

Sitio web en **Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 + Framer Motion**, listo para desplegar gratis en Vercel.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producción
npm start        # sirve el build
```

## 1. Cambiar el nombre y los datos (1 minuto)

Todo está en **`src/config/site.ts`**:

| Campo | Qué cambia |
| --- | --- |
| `name` | Nombre en el logo, títulos, SEO, footer, textos y páginas legales |
| `initials` | Siglas del logo y del favicon (vacío = se calculan solas) |
| `slogan`, `description` | Eslogan y descripción para Google y redes |
| `contact` | Email, teléfono, ciudad y horario |
| `whatsapp` | Número (formato `34600000000`) y mensaje predefinido |
| `social` | Redes sociales (deja `""` para ocultar una) |
| `legal` | Titular, NIF y dirección para las páginas legales |

El logotipo, el favicon (`/icon`) y la imagen para redes (`/opengraph-image`) se generan solos a partir de estos datos.

## 2. Editar textos

Los componentes no contienen textos. Todo está en `src/content/`:

- `home.ts`: hero, cifras, proceso, sectores, **precios**, testimonios, FAQ y CTA
- `services.ts`: los 5 servicios (tarjetas y páginas `/servicios/[slug]`)
- `demo.ts`: guion del chat de la demo interactiva
- `ui.ts`: menú, footer, formulario, banner de cookies, botón de WhatsApp y 404
- `legal.ts`: aviso legal, privacidad y cookies

> ⚠️ **Contenido provisional que debes revisar antes de publicar**
> - Cifras de la barra de confianza (`trustBar.provisional`): **ocultas** mientras sea `true`. Pon datos reales y cámbialo a `false` para mostrarlas.
> - Testimonios (`testimonialsSection.placeholder`): **ocultos** mientras sea `true`. Sustitúyelos por opiniones reales (con permiso) y cámbialo a `false`.
> - Las citas y métricas de ejemplo de cada sector siguen en `home.ts`, pero no se muestran.
> - Textos legales (muestran un aviso hasta que los revises)

> 🎨 **Diseño:** sistema rehecho con la skill Hallmark (tema "Bloom": papel cálido, tinta oscura, un único acento terracota). Los colores, tipos y espaciados están en `src/app/tokens.css`; los registros del rediseño, en `.hallmark/`.

## 3. Conectar el formulario de contacto (gratis con Formspree)

1. Crea una cuenta en <https://formspree.io> y un formulario nuevo. El plan gratuito incluye 50 envíos al mes.
2. Copia su endpoint, del tipo `https://formspree.io/f/abcdwxyz`.
3. En local: copia `.env.example` como `.env.local` y pon `NEXT_PUBLIC_FORM_ENDPOINT=...`.
4. En Vercel: añade la misma variable en *Settings → Environment Variables* y vuelve a desplegar.

Sin la variable, el formulario sigue funcionando: abre el correo del visitante con el mensaje ya redactado. Incluye validación, un campo trampa anti-spam y casilla de privacidad.

## 4. Desplegar en Vercel

1. Sube el proyecto a un repositorio de GitHub.
2. Entra en <https://vercel.com>, pulsa **Add New → Project** e importa el repositorio. Detecta Next.js solo.
3. Añade las variables de `.env.example` y pulsa **Deploy**.
4. En **Settings → Domains**, conecta tu dominio y pon esa URL en `NEXT_PUBLIC_SITE_URL`.

## Estructura

```
src/
├─ config/site.ts        ← nombre, contacto, redes
├─ content/              ← todos los textos
├─ app/                  ← páginas, sitemap, robots, icono, OG
├─ components/
│  ├─ layout/            ← header, footer, cookies, WhatsApp
│  ├─ sections/          ← secciones de la home
│  ├─ service/           ← plantilla de páginas de servicio
│  └─ ui/                ← botón, logo, iconos, acordeón…
├─ lib/                  ← consentimiento de cookies, schema.org
└─ proxy.ts              ← 404 real para servicios inexistentes
```

## Cookies y analítica

El consentimiento se guarda en `localStorage`. Para cargar una herramienta de analítica solo con permiso, usa `getConsent()?.analytics` y `onConsentChange()` de `src/lib/consent.ts`. Si añades analítica, actualiza `src/content/legal.ts`.
