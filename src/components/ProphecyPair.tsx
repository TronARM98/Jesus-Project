import type { Passage } from '../data/rv1909'
import Reveal from './Reveal'
import Scripture from './Scripture'

type Props = {
  prophecy: Passage[]
  fulfillment: Passage[]
  /** Label of the right-hand card (e.g. "Promesa" for what is still to come). */
  fulfillmentLabel?: string
  className?: string
}

/** Old Testament prophecy side by side with its fulfillment in the Gospels. */
export default function ProphecyPair({
  prophecy,
  fulfillment,
  fulfillmentLabel = 'Cumplimiento',
  className = '',
}: Props) {
  return (
    <div className={`relative grid gap-6 md:grid-cols-2 ${className}`}>
      <Reveal className="h-full">
        <article className="flex h-full flex-col gap-6 rounded-3xl border border-gold-300/25 bg-white/[0.03] p-5 sm:p-7">
          <p className="m-0 font-display text-xs tracking-[0.35em] text-gold-300/80 uppercase">Profecía</p>
          {prophecy.map((p) => (
            <Scripture key={p.ref} passage={p} numbers={false} />
          ))}
        </article>
      </Reveal>
      <Reveal className="h-full" delay={200}>
        <article className="flex h-full flex-col gap-6 rounded-3xl border border-gold-300/40 bg-gold-200/[0.06] p-5 sm:p-7 shadow-[0_0_40px_rgb(255_210_120/0.08)]">
          <p className="m-0 font-display text-xs tracking-[0.35em] text-gold-300/80 uppercase">{fulfillmentLabel}</p>
          {fulfillment.map((p) => (
            <Scripture key={p.ref} passage={p} numbers={fulfillment.length > 1 || p.verses.length > 1} />
          ))}
        </article>
      </Reveal>
      <span
        aria-hidden
        className="absolute top-1/2 left-1/2 hidden size-10 -translate-1/2 items-center justify-center rounded-full border border-gold-300/40 bg-night text-gold-200 md:flex"
      >
        ✦
      </span>
    </div>
  )
}
