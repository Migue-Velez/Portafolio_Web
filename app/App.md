# app

Rutas de Next.js (App Router). El portafolio es una sola página (más una ruta temporal).

| Archivo | Qué es |
|---|---|
| `page.tsx` | La página: barra de navegación, inicio, sobre mí, proyectos, experiencia (con los logros de las prácticas en tarjetas), habilidades, formación y reconocimientos, contacto y pie. Lee el contenido de `lib/cv.ts`. |
| `layout.tsx` | Layout raíz: idioma `es`, fuentes (Space Grotesk y JetBrains Mono) y metadatos (título y descripción). |
| `globals.css` | Tailwind y la paleta (`@theme`): fondo azul marino, acentos cian y menta. Incluye la cuadrícula de fondo, el cursor de la terminal, la animación de aparición y la de los botones de la barra (`.boton-nav`). |
| `fuentes/` | Ruta temporal `/fuentes` para elegir la fuente del portafolio. Ver `fuentes/Fuentes.md`. |
| `favicon.ico` | Ícono por defecto de la plantilla; pendiente de cambiar. |
