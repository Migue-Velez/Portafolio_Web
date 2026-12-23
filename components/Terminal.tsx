"use client";

import { useEffect, useState } from "react";

type Linea = { comando: string; salida: string };

// Ventana de terminal que "escribe" los comandos uno por uno.
// Con prefers-reduced-motion muestra todo de una vez.
export default function Terminal({ lineas }: { lineas: Linea[] }) {
  const total = lineas.reduce((n, l) => n + l.comando.length + 1, 0);
  const [paso, setPaso] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setPaso(total), 0);
      return () => clearTimeout(t);
    }
    if (paso >= total) return;
    const t = setTimeout(() => setPaso((p) => p + 1), paso === 0 ? 600 : 45);
    return () => clearTimeout(t);
  }, [paso, total]);

  // Posición en la que empieza a escribirse cada comando.
  const inicios = lineas.map((_, i) =>
    lineas.slice(0, i).reduce((n, l) => n + l.comando.length + 1, 0),
  );
  return (
    <div className="rounded-xl border border-line bg-surface/80 shadow-[0_0_60px_-15px_rgba(56,189,248,0.35)] backdrop-blur">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-muted">miguel@portafolio: ~</span>
      </div>
      <div
        className="min-h-[17rem] space-y-3 p-5 font-mono text-[13px] leading-relaxed sm:text-sm"
        aria-label="Resumen del perfil en formato de terminal"
      >
        {lineas.map((l, i) => {
          const resto = paso - inicios[i];
          const visibles = Math.max(0, Math.min(resto, l.comando.length));
          const completa = resto > l.comando.length;
          const activa = !completa && resto >= 0;
          if (visibles === 0 && !activa) return null;
          return (
            <div key={i}>
              <p>
                <span className="text-mint">$ </span>
                <span className="text-text">{l.comando.slice(0, visibles)}</span>
                {activa && <span className="cursor" />}
              </p>
              {completa && <p className="text-muted">{l.salida}</p>}
            </div>
          );
        })}
        {paso >= total && (
          <p>
            <span className="text-mint">$ </span>
            <span className="cursor" />
          </p>
        )}
      </div>
    </div>
  );
}
