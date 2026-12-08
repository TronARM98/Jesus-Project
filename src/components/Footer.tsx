import { SECTIONS } from '../data/sections'

export default function Footer() {
  return (
    <footer className="relative border-t border-gold-300/20 bg-[#04050b] px-4 pt-14 pb-10 md:pt-20">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold-300/60 to-transparent" />

      <div className="mx-auto grid max-w-5xl gap-10 md:gap-14 md:grid-cols-[1fr_1.4fr]">
        {/* Title */}
        <div className="text-center md:text-left">
          <a href="#top" className="inline-block no-underline">
            <p className="m-0 font-display text-4xl tracking-[0.12em] text-[#fdf6e3] [text-shadow:0_0_24px_rgb(255_214_140/0.35)]">
              Jesús
            </p>
            <p className="m-0 mt-2 font-display text-sm tracking-[0.3em] text-gold-200 uppercase">
              Camino, Verdad y Vida
            </p>
          </a>
        </div>

        {/* Sections */}
        <nav aria-label="Secciones">
          <ol className="m-0 grid list-none gap-x-8 gap-y-1 p-0 sm:grid-cols-2">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="group flex items-baseline gap-3 rounded-lg py-2 text-parchment/80 no-underline transition hover:text-gold-200 focus-visible:outline-1 focus-visible:outline-gold-300"
                >
                  <span className="w-9 shrink-0 text-right font-display text-sm text-gold-300/60 group-hover:text-gold-300">
                    {s.numeral}
                  </span>
                  <span className="text-lg">{s.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <div className="mx-auto mt-12 md:mt-16 flex max-w-5xl flex-col items-center gap-4 border-t border-gold-300/10 pt-8 text-center text-sm text-parchment/50 sm:flex-row sm:justify-between sm:text-left">
        <p className="m-0">Textos bíblicos: Reina-Valera 1909 (dominio público).</p>
        <a
          href="#top"
          className="font-display text-xs tracking-[0.3em] text-gold-300/80 uppercase no-underline transition hover:text-gold-200"
        >
          Volver al inicio ↑
        </a>
      </div>
    </footer>
  )
}
