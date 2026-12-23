import type { Metadata } from "next";
import Link from "next/link";
import {
  Sora,
  Outfit,
  Plus_Jakarta_Sans,
  Manrope,
  Bricolage_Grotesque,
  Geist,
} from "next/font/google";

// Página TEMPORAL para que Miguel elija la fuente del nombre. Se borra (con su carpeta)
// cuando decida, y la elegida pasa a `app/layout.tsx`.

const sora = Sora({ subsets: ["latin"] });
const outfit = Outfit({ subsets: ["latin"] });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });
const manrope = Manrope({ subsets: ["latin"] });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"] });
const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fuentes para el nombre",
  robots: { index: false },
};

const opciones = [
  {
    nombre: "Sora",
    clase: sora.className,
    nota: "Geométrica y tecnológica. G limpia, sin el remate de la actual. Mi recomendada.",
  },
  {
    nombre: "Outfit",
    clase: outfit.className,
    nota: "Redonda y amable, muy legible en tamaños grandes.",
  },
  {
    nombre: "Plus Jakarta Sans",
    clase: jakarta.className,
    nota: "Moderna y con carácter, típica de productos SaaS.",
  },
  {
    nombre: "Manrope",
    clase: manrope.className,
    nota: "Sobria y profesional; la más neutra de las seis.",
  },
  {
    nombre: "Bricolage Grotesque",
    clase: bricolage.className,
    nota: "La de más personalidad: trazos con contraste, estilo editorial.",
  },
  {
    nombre: "Geist",
    clase: geist.className,
    nota: "Minimalista, la fuente de Vercel; aire de herramienta para desarrolladores.",
  },
  {
    nombre: "Space Grotesk (actual)",
    clase: "",
    nota: "La que tiene hoy el portafolio, como referencia.",
  },
];

export default function Fuentes() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-16">
      <p className="font-mono text-sm text-accent">Fuentes para el nombre</p>
      <p className="mt-3 max-w-2xl text-muted">
        El mismo titular del inicio en cada fuente. Fíjate en la «g» de Miguel y Ángel y en la «G»
        mayúscula de la muestra de abajo.
      </p>
      <Link href="/" className="mt-4 inline-block font-mono text-sm text-mint hover:underline">
        ← Volver al portafolio
      </Link>

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {opciones.map((o, i) => (
          <section key={o.nombre} className="rounded-xl border border-line bg-surface p-7">
            <p className="font-mono text-xs text-muted">
              opción_{String(i + 1).padStart(2, "0")} · <span className="text-accent">{o.nombre}</span>
            </p>
            <p className={`${o.clase} mt-5 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl`}>
              Miguel Ángel
              <br />
              <span className="bg-gradient-to-r from-accent to-mint bg-clip-text text-transparent">
                Vélez Martínez
              </span>
            </p>
            <p className={`${o.clase} mt-5 text-2xl font-semibold text-text`}>
              G g · Ingeniero · GitHub · Gestión
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">{o.nota}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
