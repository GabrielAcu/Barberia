# 💈 Barbería - Classic & Urban Cuts

Aplicación web moderna de barbería construida con React, Vite, Tailwind CSS y Supabase. Presenta dos variantes de diseño únicos: **Classic** (tradicional y elegante) y **Urban** (moderno con efectos neón).

![Barbería Classic](https://github.com/GabrielAcu/Barberia/raw/main/public/assets/pictures/corte1.jpg)

## ✨ Características

- 🎨 **Dos temas visuales**: Classic y Urban
- ⚡ **Rendimiento optimizado** con Vite
- 🎯 **Tailwind CSS v3** para estilos modernos
- 🗄️ **Integración con Supabase** (opcional)
- 📱 **Diseño responsive** - funciona en todos los dispositivos
- 🔄 **React Router** para navegación fluida
- 💾 **Datos de respaldo** - funciona sin configurar base de datos

## 🚀 Instalación

### Prerrequisitos

- Node.js 18+ instalado
- npm o yarn

### Pasos de instalación

1. Clona el repositorio:
```bash
git clone https://github.com/GabrielAcu/Barberia.git
cd Barberia
```

2. Instala las dependencias:
```bash
npm install
```

3. **(Opcional)** Configura Supabase:
   - Copia el archivo `.env.example` a `.env`
   - Agrega tus credenciales de Supabase:
   ```env
   VITE_SUPABASE_URL=tu_url_de_supabase
   VITE_SUPABASE_ANON_KEY=tu_clave_anon_de_supabase
   ```
   - Ejecuta el script SQL en `supabase_schema.sql` en tu proyecto de Supabase

4. Inicia el servidor de desarrollo:
```bash
npm run dev
```

5. Abre tu navegador en `http://localhost:5173`

## 🏗️ Estructura del Proyecto

```
barberia/
├── src/
│   ├── components/
│   │   ├── classic/      # Componentes tema Classic
│   │   └── urban/        # Componentes tema Urban
│   ├── pages/
│   │   ├── HomeClassic.jsx
│   │   └── HomeUrban.jsx
│   ├── lib/
│   │   └── supabase.js   # Cliente de Supabase
│   └── index.css         # Estilos globales + Tailwind
├── public/
│   └── assets/           # Imágenes y assets estáticos
├── legacy_backup/        # Código HTML original
└── supabase_schema.sql   # Schema de la base de datos
```

## 🎯 Rutas

- **`/`** → Versión Classic (Barbería Tradicional)
- **`/urban`** → Versión Urban (Estilo Moderno/Neón)

## 🛠️ Scripts Disponibles

```bash
npm run dev      # Inicia servidor de desarrollo
npm run build    # Crea build de producción
npm run preview  # Previsualiza build de producción
npm run lint     # Ejecuta ESLint
```

## 📦 Tecnologías Utilizadas

- **React 19** - Librería UI
- **Vite 7** - Build tool y dev server
- **Tailwind CSS v3** - Framework CSS
- **React Router v7** - Enrutamiento
- **Supabase** - Backend como servicio (opcional)
- **Framer Motion** - Animaciones
- **Lucide React** - Iconos

## 🎨 Temas

### Classic
Diseño tradicional y elegante con:
- Paleta de colores dorada y oscura
- Fuente serif (Playfair Display)
- Carrusel de imágenes hero
- Textura de madera en sección CTA

### Urban
Diseño moderno y urbano con:
- Efectos de neón vibrantes
- Tipografía bold y uppercase
- Galería estilo masonry
- Fondo de ladrillos

## 📄 Licencia

Este proyecto fue desarrollado como parte de una migración de sitio estático a React.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor, abre un issue primero para discutir los cambios que te gustaría realizar.

---

Desarrollado con ❤️ usando React y Vite
