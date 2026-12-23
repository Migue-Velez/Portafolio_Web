# portafolio-app

Portafolio web de una página de Miguel Ángel Vélez Martínez (Ingeniero en Informática,
desarrollador backend y datos). Next.js 16 (App Router) + React 19 + Tailwind CSS 4, pensado para
desplegar en Vercel. Página estática: sin base de datos ni variables de entorno.

## Uso

Lo más rápido: doble clic en `iniciar.bat` (o `.\iniciar.bat` en una terminal). Instala las
dependencias si faltan, levanta el sitio en http://localhost:3005 y lo abre en el navegador.
Se detiene con Ctrl+C o con `detener.bat`, que cierra lo que escuche en el puerto 3005.

```bash
npm run dev     # desarrollo en http://localhost:3000
npm run build   # compilación de producción
npm run lint    # ESLint
```

## Estructura

| Elemento | Qué es |
|---|---|
| `app/` | Rutas de Next.js: la página, el layout y los estilos globales. Ver `app/App.md`. |
| `components/` | Componentes de cliente (terminal animada y aparición al hacer scroll). Ver `components/Componentes.md`. |
| `lib/` | Contenido del portafolio como datos. Ver `lib/Contenido.md`. |
| `public/` | Archivos estáticos (la foto). Ver `public/Publicos.md`. |
| `iniciar.bat` | Comando para levantar el portafolio en local (puerto 3005) y abrirlo en el navegador. |
| `detener.bat` | Detiene el portafolio local: cierra el proceso que escucha en el puerto 3005. |
| `.github/` | Integración continua (linter y compilación) y Dependabot. Ver `.github/GitHub.md`. |
| `.npmrc` | No ejecuta scripts de instalación de las dependencias. |
| `.gitattributes` | Fines de línea: LF en todo, CRLF en los `.bat`. |
| `AGENTS.md` | Aviso de Next.js para agentes de IA: esta versión tiene cambios y hay que leer `node_modules/next/dist/docs/` antes de programar. Lo regenera `next dev`. |
| `next.config.ts`, `tsconfig.json`, `eslint.config.mjs` | Configuración generada por `create-next-app`. |

## Para cambiar textos

Todo el contenido está en `lib/cv.ts`. Los componentes no llevan textos del CV.
No se publican el teléfono ni las referencias personales del CV.
