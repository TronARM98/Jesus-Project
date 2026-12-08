type Props = {
  id: string
  numeral: string
  title: string
  subtitle?: string
  className?: string
}

/** Roman numeral + section title. `id` goes on the <h2> for aria-labelledby. */
export default function SectionHeader({ id, numeral, title, subtitle, className = '' }: Props) {
  return (
    <header className={`flex flex-col items-center px-4 pt-[clamp(56px,9vw,112px)] text-center ${className}`}>
      <span className="font-display text-lg tracking-[0.5em] text-gold-300">{numeral}</span>
      <h2
        id={id}
        className="m-0 mt-2 font-display text-[clamp(1.9rem,5.4vw,4rem)] leading-tight font-normal tracking-[0.06em] text-[#fdf6e3] [text-shadow:0_0_24px_rgb(255_214_140/0.45)]"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="m-0 mt-3 font-display text-[clamp(0.85rem,2vw,1.15rem)] tracking-[0.25em] text-gold-200/90 uppercase">
          {subtitle}
        </p>
      )}
    </header>
  )
}
