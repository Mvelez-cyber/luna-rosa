# Luna Rosa

E-commerce de belleza y lifestyle pensado para una experiencia femenina,
fresca y cercana. Esqueleto modular en **Next.js 14 (App Router) +
TypeScript + Tailwind**, listo para conectar pagos con **Wompi** y
personalizar visualmente sin tocar lógica.

> Inspiración estética: paleta pastel (rosa, lavanda, crema, menta) con
> contraste en plum oscuro para texto y bloques principales.

---

## Inicio rápido

```bash
npm install
cp .env.example .env.local   # rellena cuando tengas tus llaves Wompi
npm run dev                  # http://localhost:3000
```

Scripts:

- `npm run dev` — desarrollo
- `npm run build` — build de producción
- `npm run start` — servir build
- `npm run lint` — eslint
- `npm run typecheck` — chequeo de tipos

---

## Estructura

```
app/
├── layout.tsx                # Layout global (Header, Footer, CartDrawer)
├── page.tsx                  # Home (Hero + Featured + Categorías + Newsletter)
├── productos/                # Catálogo y detalle de producto
├── carrito/  (en CartDrawer) # Bolso lateral persistente
├── checkout/                 # Formulario de checkout + página de resultado
├── nosotros/                 # Storytelling de marca
├── contacto/                 # Formulario de contacto
└── api/wompi/
    ├── create-transaction/   # Inicia transacción / Web Checkout
    └── webhook/              # Recibe eventos firmados de Wompi

components/
├── layout/   (Header, Footer)
├── home/     (Hero, FeaturedProducts, Categories, Newsletter)
├── product/  (ProductCard, ProductGrid)
├── cart/     (CartProvider [zustand], CartDrawer)
└── ui/       (Button)

lib/
├── wompi/
│   ├── client.ts             # buildCheckoutParams + createTransaction
│   ├── signature.ts          # firma de integridad + verificación de webhook
│   └── types.ts
├── products.ts               # capa de datos (lee data/*.json)
└── utils.ts                  # cn(), formatPrice(), generateReference()

data/
├── products.json             # productos demo — edita libremente
└── categories.json

public/media/                 # ← toda la identidad visual vive aquí
├── site/                       elementos del sitio (hero, banners, logos)
├── support/                    imágenes de apoyo / decorativas
└── products/                   fotos de producto (referenciadas en data/products.json)

types/                        # tipos compartidos
```

Ver `public/media/README.md` para convenciones de imágenes (formatos,
tamaños, nombres).

---

## Integración Wompi

El esqueleto está **listo para producción** salvo por las llaves. Sin
llaves, el checkout entra en **modo simulado** (no rompe el flujo de UI).

### 1. Obtener las llaves

Entra a <https://comercios.wompi.co> y copia:

- Llave pública (`pub_…`)
- Llave privada (`prv_…`)
- Secreto de integridad
- Secreto de eventos

### 2. Configurar `.env.local`

```env
NEXT_PUBLIC_SITE_URL=https://tu-dominio.com
NEXT_PUBLIC_WOMPI_PUBLIC_KEY=pub_test_xxx
WOMPI_PRIVATE_KEY=prv_test_xxx
WOMPI_INTEGRITY_SECRET=test_integrity_xxx
WOMPI_EVENTS_SECRET=test_events_xxx
WOMPI_ENV=sandbox     # o "production"
```

### 3. Webhook

En el panel de Wompi → **Eventos**, configura la URL:

```
https://tu-dominio.com/api/wompi/webhook
```

`app/api/wompi/webhook/route.ts` ya valida la firma. Solo agrega tu
lógica de persistencia donde dice `TODO`.

### Flujos disponibles

| Flujo | Cuándo usar | Archivo |
|-------|-------------|---------|
| **Web Checkout (redirect)** ✓ activo | MVP — Wompi maneja todo el formulario de pago en su dominio (PCI ya resuelto) | `app/api/wompi/create-transaction/route.ts` |
| **Widget embebido** | Si más adelante quieres el formulario embebido en tu sitio | `lib/wompi/client.ts → buildCheckoutParams` |
| **API directa (tokenización)** | Pago "in-house" sin redirección. Requiere cumplimiento PCI. | `lib/wompi/client.ts → createTransaction` (TODO) |

---

## Personalización rápida

| Quiero cambiar… | Edita |
|---|---|
| Colores | `tailwind.config.ts` → `theme.extend.colors` |
| Tipografías | `app/globals.css` (import de Google Fonts) + `tailwind.config.ts → fontFamily` |
| Productos | `data/products.json` |
| Categorías | `data/categories.json` |
| Logo / hero / banners | sube a `public/media/site/` y actualiza el componente |
| Imágenes de producto | sube a `public/media/products/` y actualiza la ruta en `data/products.json` |
| Copys del Hero / About | `components/home/Hero.tsx`, `app/nosotros/page.tsx` |
| Anuncio superior | `components/layout/Header.tsx` (`<div>` con clase `bg-plum-900`) |

---

## Roadmap sugerido

- [ ] Conectar base de datos (Postgres + Prisma) para órdenes y stock.
- [ ] Panel de administración (productos, pedidos, cupones).
- [ ] Integrar envíos (cotización por ciudad / transportadora).
- [ ] Wishlist + cuentas de usuario.
- [ ] SEO técnico (sitemap, structured data de productos).
- [ ] Analítica (GA4 + eventos de e-commerce).
