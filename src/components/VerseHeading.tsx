import type { ReactNode } from 'react'

type Props = { children: ReactNode; className?: string }

/** Subsection heading taken from a phrase of the passage itself. */
export default function VerseHeading({ children, className = 'mb-8 items-center text-center' }: Props) {
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <span aria-hidden className="text-gold-300/70">
        ✦
      </span>
      <h3 className="m-0 font-display text-[clamp(1.4rem,3.6vw,2.1rem)] font-normal tracking-[0.08em] text-gold-200">
        {children}
      </h3>
    </div>
  )
}
