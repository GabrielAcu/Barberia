# 💈 Barbería — Classic & Urban Cuts

Landing page interactiva de barbería construida con **React 19, Vite y Tailwind CSS**, pensada como proyecto de muestra con **dos propuestas visuales completas** en una misma aplicación:

- **Classic (`/`)**: estética tradicional y elegante, tipografía serif (*Playfair Display*), acentos dorados y carrusel principal.
- **Urban (`/urban`)**: estética moderna con efecto neón, tipografía bold, galería horizontal (*Lookbook*) y sección de ubicación.

## ✨ Qué incluye

- Cambio directo entre las variantes **Classic** y **Urban** desde la navegación.
- Diseño **100% responsive** con menú móvil y navegación suave por secciones.
- **Carrusel interactivo** en Classic y **Lookbook desplazable** en Urban.
- **Modal de reserva de turnos (demo)** listo para mostrar el flujo sin necesidad de backend.
- **Integración opcional con Supabase** (`supabase_schema.sql`) con datos de respaldo locales automáticos si no hay variables de entorno configuradas.
- Listo para desplegar en **Vercel** (`vercel.json` incluido para SPA routing).

## 🛠️ Stack

- React 19 + React Router v7
- Vite 7
- Tailwind CSS v3
- Supabase JS *(opcional)*

## 🚀 Uso local

```bash
npm install
npm run dev
```

Abrí `http://localhost:5173` para ver la versión **Classic** y `http://localhost:5173/urban` para la versión **Urban**.

### Scripts

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build de producción
npm run preview  # Vista previa del build
npm run lint     # Verificación con ESLint
```

### (Opcional) Conectar Supabase

La app funciona sin backend usando datos locales. Si en el futuro querés cargar los servicios desde Supabase:

1. Copiá `.env.example` a `.env` y completá `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`.
2. Ejecutá `supabase_schema.sql` en el SQL Editor de tu proyecto.
