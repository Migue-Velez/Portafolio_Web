import type { Metadata } from "next";
import Link from "next/link";
import { Figtree, Onest, Urbanist, Red_Hat_Display, Lexend } from "next/font/google";
import { perfil } from "@/lib/cv";

// Página TEMPORAL para que Miguel elija la fuente. Se borra (con su carpeta)
// cuando decida, y la elegida pasa a `app/layout.tsx`.

const figtree = Figtree({ subsets: ["latin"] });
const onest = Onest({ subsets: ["latin"] });
const urbanist = Urbanist({ subsets: ["latin"] });
const redHat = Red_Hat_Display({ subsets: ["latin"] });
const lexend = Lexend({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fuentes para el portafolio",
  robots: { index: false },
};

const opciones = [
  {
    nombre: "Figtree",
    clase: figtree.className,
    nota: "Limpia y cercana, muy legible también en los párrafos. Mi recomendada.",
  },
  {
    nombre: "Onest",
    clase: onest.className,
    nota: "Neutra y técnica, pensada para interfaces; la más sobria de las cinco.",
  },
  {
    nombre: "Urbanist",
    clase: urbanist.className,
    nota: "Geométrica y ligera, con aire elegante en tamaños grandes.",
  },
  {
    nombre: "Red Hat Display",
    clase: redHat.className,
    nota: "Hecha para titulares de una empresa de software; con más carácter.",
  },
  {
    nombre: "Lexend",
    clase: lexend.className,
    nota: "Ancha y abierta, diseñada para leerse con facilidad.",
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
      <p className="font-mono text-sm text-accent">Fuentes para el portafolio</p>
      <p className="mt-3 max-w-2xl text-muted">
        El titular y un párrafo reales en cada fuente. Fíjate en la «g» de Miguel, Ángel e Ingeniero.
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
            <div className={o.clase}>
              <p className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
                Miguel Ángel
                <br />
                <span className="bg-gradient-to-r from-accent to-mint bg-clip-text text-transparent">
                  Vélez Martínez
                </span>
              </p>
              <p className="mt-5 text-lg leading-relaxed text-muted">{perfil.gancho}</p>
            </div>
            <p className="mt-5 border-t border-line pt-4 font-mono text-xs leading-relaxed text-muted">{o.nota}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
