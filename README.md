# Velora — Landing de Moda Femenina Premium

Landing page para tienda de moda femenina argentina. Catálogo de ropa, zapatos y zapatillas con colección destacada, sección "Nosotras" y SEO completo.

## Funcionalidades

- Catálogo con colecciones organizadas por categoría
- Sección "Nosotras" — página de marca e historia
- SEO completo — robots.ts, sitemap.ts y OG images con @vercel/og
- Formulario de contacto con validación Zod

## Stack

| Capa | Tech |
|------|------|
| Framework | Next.js 14 + React 18 + TypeScript |
| Estilos | Tailwind CSS |
| Estado | Zustand 5 |
| Validación | Zod |
| OG Images | @vercel/og |
| Icons | lucide-react |
| Deploy | Vercel |

## Instalación

```bash
npm install
npm run dev
```

## Estructura

```
src/
├── app/
│   ├── page.tsx          # Home
│   ├── coleccion/        # Catálogo completo
│   ├── nosotras/         # Página de marca
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── sections/         # Hero, Colecciones, Featured, Newsletter
│   ├── layout/           # Navbar, Footer
│   ├── ui/               # Componentes base
│   └── seo/
├── hooks/
├── lib/
└── types/
```
