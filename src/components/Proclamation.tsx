import Reveal from './Reveal'

type Props = {
  /** Opening words, shown small above the quote. */
  lead?: string
  /** The words displayed large. */
  quote: string
  cite: string
  /** Use `md` for long quotes. */
  size?: 'lg' | 'md'
  className?: string
}

/** Full-width centerpiece for a key verse. */
const QUOTE_SIZE = {
  lg: 'text-[clamp(1.8rem,5vw,4rem)]',
  md: 'text-[clamp(1.5rem,3.6vw,2.8rem)]',
}

export default function Proclamation({ lead, quote, cite, size = 'lg', className = '' }: Props) {
  return (
    <Reveal className={className}>
      <figure className="relative m-0 overflow-hidden px-4 py-[clamp(72px,12vw,140px)] text-center">
        <div className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_at_center,rgb(255_220_150/0.16)_0%,transparent_65%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold-300/50 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-gold-300/50 to-transparent" />
        <blockquote className="relative m-0 mx-auto max-w-4xl">
          {lead && <p className="m-0 mb-6 text-[clamp(1.05rem,2.2vw,1.35rem)] text-parchment/80 italic">{lead}</p>}
          <p className={`m-0 font-display ${QUOTE_SIZE[size]} leading-tight text-[#fdf6e3] [text-shadow:0_0_40px_rgb(255_214_140/0.55)]`}>
            {quote}
          </p>
        </blockquote>
        <figcaption className="relative mt-8 font-display text-sm tracking-[0.3em] text-gold-300 uppercase">
          {cite}
        </figcaption>
      </figure>
    </Reveal>
  )
}
