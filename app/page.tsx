import Image from "next/image";
import Reveal from "@/components/Reveal";
import Terminal from "@/components/Terminal";
import BotonNav from "@/components/BotonNav";
import {
  perfil,
  terminal,
  experiencia,
  proyectos,
  habilidades,
  formacion,
  reconocimientos,
  idiomas,
} from "@/lib/cv";

const nav = [
  { href: "#sobre-mi", texto: "Sobre mí" },
  { href: "#proyectos", texto: "Proyectos" },
  { href: "#experiencia", texto: "Experiencia" },
  { href: "#habilidades", texto: "Habilidades" },
  { href: "#contacto", texto: "Contacto" },
];

function Titulo({ numero, children }: { numero: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <h2 className="mb-10 flex items-baseline gap-4 text-3xl font-semibold tracking-tight sm:text-4xl">
        <span className="font-mono text-base font-normal text-accent">{numero}</span>
        {children}
        <span className="ml-2 hidden h-px flex-1 self-center bg-line sm:block" />
      </h2>
    </Reveal>
  );
}

export default function Inicio() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-bg/80 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#inicio" className="font-mono text-sm font-medium text-text">
            <span className="text-accent">&lt;</span>
            {perfil.nombreCorto}
            <span className="text-accent"> /&gt;</span>
          </a>
          <ul className="hidden gap-1 text-sm md:flex">
            {nav.map((n) => (
              <li key={n.href}>
                <BotonNav href={n.href} texto={n.texto} />
              </li>
            ))}
          </ul>
          <a
            href="#contacto"
            className="rounded-md border border-accent/50 px-3 py-1.5 font-mono text-xs text-accent transition-colors hover:bg-accent/10 md:hidden"
          >
            Contacto
          </a>
        </nav>
      </header>

      <main>
        {/* Inicio */}
        <section id="inicio" className="relative overflow-hidden">
          <div className="rejilla pointer-events-none absolute inset-0" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-32 lg:grid-cols-[1.1fr_1fr] lg:pb-28 lg:pt-44">
            <div>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-muted">
                <span className="h-2 w-2 rounded-full bg-mint" />
                Disponible para nuevos retos
              </p>
              <h1 className="font-nombre text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
                Miguel Ángel
                <br />
                <span className="bg-gradient-to-r from-accent to-mint bg-clip-text text-transparent">
                  Vélez Martínez
                </span>
              </h1>
              <p className="mt-5 font-mono text-sm text-accent sm:text-base">{perfil.rol}</p>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{perfil.gancho}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#contacto"
                  className="rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5"
                >
                  Hablemos
                </a>
                <a
                  href={perfil.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-line px-5 py-3 text-sm font-semibold text-text transition-colors hover:border-accent hover:text-accent"
                >
                  Ver GitHub
                </a>
                <a
                  href={perfil.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-line px-5 py-3 text-sm font-semibold text-text transition-colors hover:border-accent hover:text-accent"
                >
                  Ver LinkedIn
                </a>
              </div>
            </div>
            <Terminal lineas={terminal} />
          </div>
        </section>

        <div className="mx-auto max-w-6xl space-y-28 border-t border-line px-5 py-24">
          {/* Sobre mí */}
          <section id="sobre-mi">
            <Titulo numero="01">Sobre mí</Titulo>
            <Reveal className="grid items-start gap-10 md:grid-cols-[auto_1fr]">
              <Image
                src="/foto.jpg"
                alt="Foto de Miguel Ángel Vélez Martínez"
                width={1000}
                height={1500}
                sizes="(min-width: 768px) 288px, 256px"
                className="h-auto w-64 rounded-2xl border border-accent/40 shadow-[0_0_60px_-15px_rgba(56,189,248,0.35)] md:w-72"
              />
              <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-muted">
                {perfil.sobreMi.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <p className="font-mono text-sm text-text">
                  {perfil.ubicacion} · {idiomas}
                </p>
              </div>
            </Reveal>
          </section>

          {/* Proyectos */}
          <section id="proyectos">
            <Titulo numero="02">Proyectos</Titulo>
            <div className="grid gap-5 md:grid-cols-2">
              {proyectos.map((p, i) => (
                <Reveal key={p.nombre} retraso={i * 100} className="h-full">
                  {/* Se comporta como botón (sin selección de texto, crece y se hunde al
                      pulsar); todavía no abre nada: la demo de cada proyecto está pendiente. */}
                  <article className="group flex h-full cursor-pointer select-none flex-col rounded-xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] hover:border-accent/60 hover:shadow-[0_18px_50px_-20px_rgba(56,189,248,0.55)] active:translate-y-0 active:scale-[0.99]">
                    <p className="font-mono text-xs text-muted">proyecto_{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-3 text-xl font-semibold transition-colors group-hover:text-accent">
                      {p.nombre}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-mint">{p.tipo}</p>
                    <p className="mt-3 leading-relaxed text-muted">{p.resumen}</p>
                    <ul className="mt-4 flex-1 space-y-2.5 text-sm text-muted">
                      {p.puntos.map((punto) => (
                        <li key={punto} className="flex gap-3 leading-relaxed">
                          <span className="mt-0.5 font-mono text-xs text-mint">▸</span>
                          <span>{punto}</span>
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {p.stack.map((s) => (
                        <li key={s} className="rounded-md bg-accent/10 px-2 py-1 font-mono text-xs text-accent">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Experiencia */}
          <section id="experiencia">
            <Titulo numero="03">Experiencia</Titulo>
            <ol className="relative space-y-12 border-l border-line pl-8">
              {experiencia.map((e) => (
                <li key={e.cargo} className="relative">
                  <span className="absolute -left-[38.5px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-bg" />
                  <Reveal>
                    <p className="font-mono text-xs uppercase tracking-widest text-accent">{e.fechas}</p>
                    <h3 className="mt-2 text-xl font-semibold">{e.cargo}</h3>
                    <p className="text-muted">{e.lugar}</p>
                    {e.resumen && <p className="mt-4 max-w-3xl leading-relaxed text-muted">{e.resumen}</p>}
                    {e.logros && (
                      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                        {e.logros.map((l) => (
                          <li
                            key={l.titulo}
                            className="relative overflow-hidden rounded-xl border border-line bg-surface p-5 transition-colors hover:border-accent/60"
                          >
                            <span className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-accent to-mint" />
                            <div className="flex items-start justify-between gap-3">
                              <p className="bg-gradient-to-r from-accent to-mint bg-clip-text font-mono text-4xl font-semibold leading-none text-transparent">
                                {l.valor}
                              </p>
                              <span className="shrink-0 rounded-md bg-accent/10 px-2 py-1 font-mono text-xs text-accent">
                                {l.herramienta}
                              </span>
                            </div>
                            <p className="mt-3 font-semibold text-text">{l.titulo}</p>
                            <p className="mt-1.5 text-sm leading-relaxed text-muted">{l.detalle}</p>
                          </li>
                        ))}
                      </ul>
                    )}
                    {e.puntos && (
                      <ul className="mt-4 max-w-3xl space-y-2.5 text-muted">
                        {e.puntos.map((p) => (
                          <li key={p} className="flex gap-3 leading-relaxed">
                            <span className="mt-1 font-mono text-xs text-mint">▸</span>
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </Reveal>
                </li>
              ))}
            </ol>
          </section>

          {/* Habilidades */}
          <section id="habilidades">
            <Titulo numero="04">Habilidades</Titulo>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {habilidades.map((h, i) => (
                <Reveal key={h.grupo} retraso={i * 80} className="h-full">
                  <div className="h-full rounded-xl border border-line p-6">
                    <h3 className="font-mono text-sm text-mint">{h.grupo}</h3>
                    {h.nota && <p className="mt-2 text-sm text-muted">{h.nota}</p>}
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {h.items.map((it) => (
                        <li key={it} className="rounded-md border border-line bg-surface px-3 py-1.5 text-sm text-text">
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Formación */}
          <section id="formacion">
            <Titulo numero="05">Formación y reconocimientos</Titulo>
            <div className="grid gap-5 sm:grid-cols-2">
              {formacion.map((f) => (
                <Reveal key={f.titulo}>
                  <div className="h-full rounded-xl border border-line p-6">
                    <p className="font-mono text-xs uppercase tracking-widest text-accent">{f.fechas}</p>
                    <h3 className="mt-2 text-xl font-semibold">{f.titulo}</h3>
                    <p className="text-muted">{f.lugar}</p>
                    {f.nota && <p className="mt-3 text-sm text-muted">{f.nota}</p>}
                  </div>
                </Reveal>
              ))}
            </div>
            <h3 className="mb-5 mt-10 font-mono text-sm text-mint">★ Reconocimientos</h3>
            <ul className="grid gap-5 sm:grid-cols-2">
              {reconocimientos.map((r) => (
                <li key={r.titulo}>
                  <Reveal className="h-full">
                    <div className="relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface p-6">
                      <span className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-accent to-mint" />
                      <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="bg-gradient-to-r from-accent to-mint bg-clip-text font-mono text-4xl font-semibold leading-none text-transparent">
                          {r.valor}
                        </span>
                        <span className="text-sm text-muted">{r.unidad}</span>
                      </p>
                      <h4 className="mt-4 text-xl font-semibold">{r.titulo}</h4>
                      <p className="mt-2 flex-1 leading-relaxed text-muted">{r.detalle}</p>
                      <p className="mt-4 font-mono text-xs text-accent">
                        {r.fecha} · {r.resolucion}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </section>

          {/* Contacto */}
          <section id="contacto">
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl border border-line bg-surface px-6 py-14 text-center sm:px-12">
                <div className="rejilla pointer-events-none absolute inset-0" />
                <div className="relative">
                  <p className="font-mono text-sm text-accent">06 · Contacto</p>
                  <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
                    ¿Tienes un proyecto o una vacante? Escríbeme.
                  </h2>
                  <a
                    href={`mailto:${perfil.email}`}
                    className="mt-8 inline-block break-all rounded-lg bg-accent px-6 py-3 font-mono text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5"
                  >
                    {perfil.email}
                  </a>
                  <p className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2">
                    <a
                      href={perfil.github}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-sm text-muted underline-offset-4 hover:text-accent hover:underline"
                    >
                      {perfil.githubTexto}
                    </a>
                    <a
                      href={perfil.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="break-all font-mono text-sm text-muted underline-offset-4 hover:text-accent hover:underline"
                    >
                      {perfil.linkedinTexto}
                    </a>
                  </p>
                </div>
              </div>
            </Reveal>
          </section>
        </div>
      </main>

      <footer className="border-t border-line py-8 text-center font-mono text-xs text-muted">
        © 2026 {perfil.nombre} · Hecho con Next.js
      </footer>
    </>
  );
}
