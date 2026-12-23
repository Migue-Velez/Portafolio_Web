# components

Componentes de la página. `Terminal` y `Reveal` son de cliente (`"use client"`), los únicos
con JavaScript en el navegador; `BotonNav` es solo HTML y CSS.

| Archivo | Qué es |
|---|---|
| `BotonNav.tsx` | Botón de la barra superior: al pasar el mouse las letras suben desde abajo, desordenadas, y el botón se pinta de menta. Sus estilos están en `app/globals.css` (`.boton-nav`). |
| `Terminal.tsx` | Ventana de terminal del inicio que escribe los comandos letra por letra. Recibe las líneas desde `lib/cv.ts`. |
| `Reveal.tsx` | Envoltorio que hace aparecer su contenido al entrar en pantalla (IntersectionObserver). |

Los tres respetan `prefers-reduced-motion`: sin animación, el contenido se muestra completo.
