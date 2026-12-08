import type { ReactNode } from 'react'
import Reveal from '../components/Reveal'
import ProphecyPair from '../components/ProphecyPair'
import Scripture from '../components/Scripture'
import SectionHeader from '../components/SectionHeader'
import VerseHeading from '../components/VerseHeading'
import {
  ISAIAH_7_14,
  ISAIAH_9_6,
  MATTHEW_2_1_2,
  MATTHEW_2_11_12,
  MATTHEW_2_3_5,
  MATTHEW_2_6,
  MATTHEW_2_7_10,
  MICAH_5_2,
  NUMBERS_24_17,
} from '../data/rv1909'
import { makeStars } from '../lib/stars'

const STARS = makeStars(21, 90, 1200, 330)

// Bethlehem houses: [x, width, height, dome]
const HOUSES: [number, number, number, boolean][] = [
  [700, 46, 34, false],
  [742, 40, 54, false],
  [778, 30, 40, true],
  [806, 66, 48, false],
  [868, 42, 72, true],
  [906, 56, 40, false],
  [958, 40, 52, false],
  [994, 48, 30, false],
]

// Lit windows: [x, y]
const WINDOWS: [number, number][] = [
  [756, 360],
  [884, 340],
  [884, 362],
  [925, 378],
  [972, 368],
  [714, 382],
]

const CARAVAN = [
  { x: 170, y: 430, delay: '0s' },
  { x: 300, y: 426, delay: '-0.6s' },
  { x: 430, y: 425, delay: '-1.2s' },
]

function BethlehemScene() {
  return (
    <svg
      className="block size-full"
      viewBox="0 0 1200 520"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="Tres magos en camellos siguen una gran estrella que se detiene sobre Bethlehem."
    >
      <defs>
        <linearGradient id="nb-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#040716" />
          <stop offset="0.55" stopColor="#0f1842" />
          <stop offset="0.82" stopColor="#2a2a5e" />
          <stop offset="1" stopColor="#4d3d6e" />
        </linearGradient>
        <radialGradient id="nb-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff6d8" stopOpacity="0.8" />
          <stop offset="0.4" stopColor="#ffe3a1" stopOpacity="0.25" />
          <stop offset="1" stopColor="#ffe3a1" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="nb-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff6d8" stopOpacity="0.45" />
          <stop offset="1" stopColor="#fff6d8" stopOpacity="0.04" />
        </linearGradient>

        {/* Camel with its wise man: faces right, feet at y=0 */}
        <symbol id="nb-camel" overflow="visible">
          <g fill="#05040f">
            <path d="M-45 -40 C-45 -60 -30 -62 -20 -70 C-10 -85 10 -85 18 -68 C25 -58 35 -55 40 -52 C48 -60 50 -78 58 -84 C64 -90 76 -88 78 -82 L80 -78 C72 -78 68 -74 66 -66 C62 -50 55 -36 42 -32 L-40 -30 C-46 -32 -46 -36 -45 -40 Z" />
            <rect x="-37" y="-34" width="4" height="34" rx="2" />
            <rect x="-26" y="-34" width="4" height="34" rx="2" />
            <rect x="26" y="-34" width="4" height="34" rx="2" />
            <rect x="36" y="-34" width="4" height="34" rx="2" />
            <path d="M-16 -74 C-14 -95 -10 -108 -2 -112 C6 -108 10 -95 12 -74 Z" />
            <circle cx="-2" cy="-118" r="7" />
          </g>
          <path d="M-45 -42 Q-53 -32 -50 -18" fill="none" stroke="#05040f" strokeWidth="3" strokeLinecap="round" />
          <path d="M-9 -123 L-8 -132 L-5 -127 L-2 -134 L1 -127 L4 -132 L5 -123 Z" fill="#c9a24a" />
        </symbol>
      </defs>

      <rect width="1200" height="520" fill="url(#nb-sky)" />

      {STARS.map((s, i) => (
        <circle
          key={i}
          className="animate-twinkle fill-[#f4f1ff] motion-reduce:animate-none"
          cx={s.x}
          cy={s.y}
          r={s.r * 0.85}
          style={{ animationDelay: `${s.delay}s` }}
        />
      ))}

      {/* The star and its beam over the house */}
      <polygon points="839,130 800,392 878,392" fill="url(#nb-beam)" />
      <circle cx="839" cy="120" r="110" fill="url(#nb-glow)" />
      <g className="animate-star-pulse transform-fill origin-center motion-reduce:animate-none">
        <path
          d="M839 50 L846 113 L909 120 L846 127 L839 190 L832 127 L769 120 L832 113 Z"
          fill="#fffbe8"
        />
        <path
          d="M839 92 L843 116 L867 120 L843 124 L839 148 L835 124 L811 120 L835 116 Z"
          fill="#fff3cf"
          transform="rotate(45 839 120)"
        />
      </g>

      {/* Distant hills */}
      <path d="M0 405 C200 365 400 385 600 375 C800 365 1000 345 1200 365 L1200 520 L0 520 Z" fill="#14122e" />

      {/* Bethlehem */}
      <g fill="#0c0a1f">
        {HOUSES.map(([x, w, h, dome]) => (
          <g key={x}>
            <rect x={x} y={400 - h} width={w} height={h + 10} />
            {dome && <circle cx={x + w / 2} cy={400 - h} r={w / 2.6} />}
          </g>
        ))}
      </g>
      {WINDOWS.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="6" height="8" fill="#ffcf7a" opacity="0.85" />
      ))}
      {/* The house where the child was */}
      <path d="M831 400 L831 382 A8 8 0 0 1 847 382 L847 400 Z" fill="#ffd98a" />

      {/* Front dune and caravan */}
      <path d="M0 445 C250 412 450 432 650 427 C850 422 1000 442 1200 432 L1200 520 L0 520 Z" fill="#0a0918" />
      {CARAVAN.map((c) => (
        <g key={c.x} transform={`translate(${c.x} ${c.y})`}>
          <g className="animate-walk motion-reduce:animate-none" style={{ animationDelay: c.delay }}>
            <use href="#nb-camel" />
          </g>
        </g>
      ))}
    </svg>
  )
}

function Gift({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-gold-300/20 bg-white/[0.03] px-2 py-6 sm:px-4">
      <svg
        viewBox="0 0 48 48"
        className="size-12 fill-none stroke-gold-300"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        {children}
      </svg>
      <span className="font-display text-xs tracking-[0.18em] text-gold-200 uppercase sm:text-sm sm:tracking-[0.3em]">{name}</span>
    </div>
  )
}

export default function BirthProphecy() {
  return (
    <section id="birth-prophecy" aria-labelledby="birth-prophecy-title" className="relative bg-night">
      {/* Title and scene */}
      <SectionHeader
        id="birth-prophecy-title"
        numeral="I"
        title="La Profecía del Nacimiento"
        className="bg-[#040716]"
      />
      <div className="relative -mt-px h-[clamp(300px,46vw,580px)] overflow-hidden">
        <BethlehemScene />
        <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-[#040716] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-night" />
      </div>

      <div className="mx-auto flex max-w-3xl flex-col gap-16 md:gap-24 px-4 pt-12 pb-20 md:pb-32 text-[clamp(1.15rem,2.2vw,1.35rem)] leading-relaxed">
        {/* The wise men */}
        <Reveal>
          <VerseHeading>Su estrella hemos visto en el oriente</VerseHeading>
          <Scripture
            passage={MATTHEW_2_1_2}
            className="text-left text-[1.15em] sm:text-center italic [&_p]:first-letter:float-left [&_p]:first-letter:mr-2 [&_p]:first-letter:font-display [&_p]:first-letter:text-[3.2em] [&_p]:first-letter:leading-[0.85] [&_p]:first-letter:text-gold-200 [&_p]:first-letter:not-italic"
            numbers={false}
          />
        </Reveal>

        {/* The prophesied star */}
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-gold-300/20 bg-linear-to-br from-[#141a3d] to-[#0a0c1f] px-5 py-8 sm:p-10">
            <div className="pointer-events-none absolute -top-16 -right-16 size-56 rounded-full bg-gold-200/10 blur-3xl" />
            <VerseHeading>Saldrá Estrella de Jacob</VerseHeading>
            <Scripture passage={NUMBERS_24_17} className="text-center" numbers={false} />
          </div>
        </Reveal>

        {/* What was written */}
        <div>
          <Reveal>
            <VerseHeading>Así está escrito por el profeta</VerseHeading>
            <Scripture passage={MATTHEW_2_3_5} />
          </Reveal>

          <ProphecyPair className="mt-12" prophecy={[MICAH_5_2]} fulfillment={[MATTHEW_2_6]} />
        </div>

        {/* The star guides them */}
        <Reveal>
          <VerseHeading>La estrella iba delante de ellos</VerseHeading>
          <Scripture passage={MATTHEW_2_7_10} />
        </Reveal>

        {/* The gifts */}
        <div>
          <Reveal>
            <VerseHeading>Le ofrecieron dones</VerseHeading>
          </Reveal>
          <div className="mb-10 grid grid-cols-3 gap-3 sm:gap-6">
            <Reveal>
              <Gift name="Oro">
                <ellipse cx="24" cy="34" rx="14" ry="5" />
                <path d="M10 34v-6M38 34v-6" />
                <ellipse cx="24" cy="28" rx="14" ry="5" />
                <path d="M12 28v-6M36 28v-6" />
                <ellipse cx="24" cy="22" rx="12" ry="4.5" />
                <path d="M20 13l4-5 4 5" />
              </Gift>
            </Reveal>
            <Reveal delay={150}>
              <Gift name="Incienso">
                <path d="M14 30h20l-3 8H17z" />
                <path d="M20 38v3h8v-3" />
                <path d="M12 30h24" />
                <path d="M22 26c-3-3 3-5 0-9s2-6 0-9" />
                <path d="M28 26c-2-3 3-4 1-7" />
              </Gift>
            </Reveal>
            <Reveal delay={300}>
              <Gift name="Mirra">
                <path d="M19 8h10M20 8v5c-6 3-9 8-9 14 0 8 6 13 13 13s13-5 13-13c0-6-3-11-9-14V8" />
                <path d="M15 26h18" />
              </Gift>
            </Reveal>
          </div>
          <Reveal>
            <Scripture passage={MATTHEW_2_11_12} />
          </Reveal>
        </div>

        {/* Birth prophecies */}
        <div>
          <Reveal>
            <VerseHeading>Un niño nos es nacido</VerseHeading>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal className="h-full">
              <article className="h-full rounded-3xl border border-gold-300/20 bg-white/[0.03] p-5 sm:p-7">
                <Scripture passage={ISAIAH_7_14} numbers={false} />
              </article>
            </Reveal>
            <Reveal className="h-full" delay={200}>
              <article className="h-full rounded-3xl border border-gold-300/20 bg-white/[0.03] p-5 sm:p-7">
                <Scripture passage={ISAIAH_9_6} numbers={false} />
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
