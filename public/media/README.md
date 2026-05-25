# Carpeta de medios — Luna Rosa

Toda la identidad visual del sitio vive aquí. La estructura está pensada para
que puedas reemplazar imágenes sin tocar código.

```
public/media/
├── site/         → Elementos de identidad del sitio (logo, hero, banners,
│                   portadas de categoría, íconos personalizados).
├── support/      → Imágenes de apoyo (texturas, fondos decorativos,
│                   ilustraciones, "lifestyle" para landings).
└── products/     → Fotografía de producto. Una subcarpeta por SKU si manejas
                    múltiples ángulos:
                      products/perfume-luna-rosa/01.jpg
                      products/perfume-luna-rosa/02.jpg
```

## Convenciones

- **Formatos:** preferir `.webp` o `.avif` para fotografía; `.svg` para logos
  e iconografía. Tamaño máximo recomendado: 300 KB por imagen.
- **Nombres:** `kebab-case`, sin acentos ni espacios. Ej: `hero-primavera.webp`.
- **Resoluciones de referencia:**
  - Hero principal: 2400×1200
  - Banner secundario: 1600×600
  - Card de categoría: 800×1000
  - Producto (cuadrada): 1200×1200
- **Alt text:** se define en el código (en `data/products.json` para producto,
  en las props de los componentes para el resto). Mantén descripciones claras
  y orientadas a la usuaria.

## Reemplazo rápido

1. Sube tu imagen a la subcarpeta correspondiente.
2. Si es de producto, actualiza la ruta en `data/products.json`.
3. Si es de sitio (hero, banner, categoría), actualiza la ruta en el
   componente que la usa (`components/home/*` o `components/layout/*`).

Los placeholders SVG incluidos sirven solo como referencia visual mientras
se cargan los assets reales.
