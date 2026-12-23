import type { CSSProperties } from "react";

// Botón de la barra superior. Al pasar el mouse, la palabra sale por arriba y otra copia
// sube letra por letra desde el borde inferior, cada una con su propio retraso y giro
// (por eso se ve desordenada), mientras el botón se pinta de menta. Solo CSS: ver
// `.boton-nav` en `app/globals.css`.
export default function BotonNav({ href, texto }: { href: string; texto: string }) {
  const letras = Array.from(texto);

  const capa = (clase: string) => (
    <span aria-hidden="true" className={`boton-nav__capa ${clase}`}>
      {letras.map((letra, i) => (
        <span
          key={i}
          className="boton-nav__letra"
          style={
            {
              // Orden de entrada salteado y giro inicial alterno, fijos por posición.
              "--retraso": `${((i * 7) % 5) * 45}ms`,
              "--giro": `${(((i * 5) % 7) - 3) * 9}deg`,
            } as CSSProperties
          }
        >
          {letra === " " ? " " : letra}
        </span>
      ))}
    </span>
  );

  return (
    <a href={href} aria-label={texto} className="boton-nav">
      {capa("boton-nav__capa--reposo")}
      {capa("boton-nav__capa--entra")}
    </a>
  );
}
