# Mapzy - Pósters de Mapas Personalizados de Colombia

Mapzy es una aplicación web moderna construida con Next.js que permite a los usuarios diseñar y comprar pósters decorativos basados en mapas de cualquier lugar de Colombia.

## Características Principales

- **Temas de Alto Contraste (Urban Skeleton):** Diseños artísticos optimizados para impresión (Light, Dark, Blueprint, Hackerman).
- **Editor en Tiempo Real:** Personalización instantánea de colores, etiquetas y tipografía.
- **Layouts Flexibles:** Diferentes estilos de visualización para títulos y coordenadas (Classic Box, Minimal, Modern Fade).
- **Soporte Multiformato:** Cambio dinámico entre orientaciones (Portrait/Landscape) y tamaños de papel.
- **Buscador de Ciudades:** Exploración rápida de las principales ciudades de Colombia.

## Stack Tecnológico

- **Framework:** [Next.js 14 (App Router)](https://nextjs.org/)
- **Lenguaje:** [TypeScript](https://www.typescriptlang.org/)
- **Estilos:** [Tailwind CSS](https://tailwindcss.com/)
- **Iconos:** [Lucide React](https://lucide.dev/)
- **Mapas:** [React Map GL (Mapbox)](https://visgl.github.io/react-map-gl/)
- **Estado:** [Zustand](https://github.com/pmndrs/zustand)

## Configuración del Proyecto

### 1. Requisitos Previos

- Node.js 18.x o superior.
- Una cuenta en [Mapbox](https://www.mapbox.com/) para obtener un Access Token.

### 2. Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto y añade tu token de Mapbox:

```env
NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN=tu_token_de_mapbox_aqui
```

### 3. Instalación de Dependencias

```bash
npm install
```

### 4. Ejecución en Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la Landing Page.
Visita [/editor](http://localhost:3000/editor) para probar el editor de mapas.

## Estructura de Carpetas

- `src/app`: Rutas y páginas de la aplicación.
- `src/components`: Componentes de UI y lógica del editor.
- `src/data`: Datos estáticos y configuraciones de temas (`mapThemes.ts`).
- `src/store`: Estado global con Zustand.
- `src/hooks`: Hooks personalizados.

## Próximos Pasos

- Implementar Geocoding real para la búsqueda de lugares.
- Integración de pasarela de pagos con Wompi Colombia.
- Generación de PDF/Imagen de alta resolución para impresión.
- Previsualización en Mockups de marcos decorativos.
