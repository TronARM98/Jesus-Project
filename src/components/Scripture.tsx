import type { Passage } from '../data/rv1909'

type Props = {
  passage: Passage
  className?: string
  /** Show verse numbers. */
  numbers?: boolean
}

export default function Scripture({ passage, className = '', numbers = true }: Props) {
  return (
    <blockquote className={`m-0 ${className}`}>
      <p className="m-0">
        {passage.verses.map((v) => (
          <span key={v.n}>
            {numbers && (
              <sup className="mr-1 font-display text-[0.6em] font-semibold text-gold-300/80 not-italic">{v.n}</sup>
            )}
            {v.t}{' '}
          </span>
        ))}
      </p>
      <cite className="mt-3 block font-display text-xs tracking-[0.25em] text-gold-300 uppercase not-italic">
        {passage.ref}
      </cite>
    </blockquote>
  )
}
