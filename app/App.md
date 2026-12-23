# app

Rutas de Next.js (App Router). El portafolio es una sola página.

| Archivo | Qué es |
|---|---|
| `page.tsx` | La página: barra de navegación, inicio, sobre mí, proyectos, experiencia (con los logros de las prácticas en tarjetas), habilidades, formación y reconocimientos, contacto y pie. Lee el contenido de `lib/cv.ts`. |
| `layout.tsx` | Layout raíz: idioma `es`, fuentes (Space Grotesk, JetBrains Mono y Onest, esta solo para el nombre del inicio) y metadatos (título y descripción). |
| `globals.css` | Tailwind y la paleta (`@theme`): fondo azul marino, acentos cian y menta. Incluye la cuadrícula de fondo, el cursor de la terminal, la animación de aparición y la de los botones de la barra (`.boton-nav`). |
| `favicon.ico` | Ícono por defecto de la plantilla; pendiente de cambiar. |
