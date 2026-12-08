import { useSyncExternalStore } from 'react'
import Reveal from '../components/Reveal'
import Scripture from '../components/Scripture'
import SectionHeader from '../components/SectionHeader'
import {
  LUKE_2_10_11,
  LUKE_2_21_22,
  LUKE_2_28_32,
  LUKE_2_40,
  LUKE_2_41_42,
  LUKE_2_46_49,
  LUKE_2_51_52,
  LUKE_2_6_7,
  MATTHEW_2_13_15,
  MATTHEW_2_19_23,
  type Passage,
} from '../data/rv1909'

type Stop = {
  n: number
  place: string
  heading: string
  passages: Passage[]
  /** Passage shown as a highlighted card after the main ones. */
  highlight?: Passage
}

const STOPS: Stop[] = [
  { n: 1, place: 'Bethlehem', heading: 'Acostóle en un pesebre', passages: [LUKE_2_6_7], highlight: LUKE_2_10_11 },
  {
    n: 2,
    place: 'Jerusalem',
    heading: 'Han visto mis ojos tu salvación',
    passages: [LUKE_2_21_22],
    highlight: LUKE_2_28_32,
  },
  { n: 3, place: 'Egipto', heading: 'De Egipto llamé á mi Hijo', passages: [MATTHEW_2_13_15] },
  {
    n: 4,
    place: 'Nazaret',
    heading: 'Había de ser llamado Nazareno',
    passages: [MATTHEW_2_19_23],
    highlight: LUKE_2_40,
  },
  {
    n: 5,
    place: 'Jerusalem',
    heading: 'En los negocios de mi Padre me conviene estar',
    passages: [LUKE_2_41_42, LUKE_2_46_49],
  },
  { n: 6, place: 'Nazaret', heading: 'Jesús crecía en sabiduría', passages: [LUKE_2_51_52] },
]

// --- Map ---

// Route in travel order: Bethlehem → Jerusalem → Egypt → Nazareth → Jerusalem → Nazareth.
const ROUTE =
  'M645 368 L652 330 C560 380 330 470 205 512 C420 490 560 320 640 132 C690 200 690 270 655 326 C612 270 600 200 637 138'

type Place = {
  name: string
  x: number
  y: number
  stops: number[]
  /** Side of the dot where the name goes. */
  side: 'left' | 'right'
  /** Where the stop-number badges go. */
  badges: 'above' | 'below'
}

const PLACES: Place[] = [
  { name: 'Nazaret', x: 640, y: 132, stops: [4, 6], side: 'left', badges: 'above' },
  { name: 'Jerusalem', x: 652, y: 328, stops: [2, 5], side: 'left', badges: 'above' },
  { name: 'Bethlehem', x: 645, y: 368, stops: [1], side: 'right', badges: 'below' },
  { name: 'Egipto', x: 205, y: 512, stops: [3], side: 'right', badges: 'below' },
]

const COAST =
  'M560 0 L1000 0 L1000 700 L0 700 L0 470 C80 455 160 470 230 462 C300 455 360 440 410 420 C440 390 460 330 480 270 C500 200 525 110 560 0 Z'

// On narrow screens the map is scaled down a lot, so labels and badges are drawn larger.
const SMALL_SCREEN = '(max-width: 639px)'
const subscribeSmall = (cb: () => void) => {
  const mq = window.matchMedia(SMALL_SCREEN)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}
const useSmallScreen = () =>
  useSyncExternalStore(subscribeSmall, () => window.matchMedia(SMALL_SCREEN).matches, () => false)

function PlaceMarker({ place, k }: { place: Place; k: number }) {
  const dir = place.side === 'left' ? -1 : 1
  const labelX = place.x + dir * 16 * k
  // Badges form a centered row above or below the dot.
  const badgeY = place.y + (place.badges === 'above' ? -28 : 28) * k
  const firstBadgeX = place.x - ((place.stops.length - 1) * 26 * k) / 2

  return (
    <g>
      <circle cx={place.x} cy={place.y} r={11 * k} fill="#ffe2a6" opacity="0.18" />
      <circle cx={place.x} cy={place.y} r={5 * k} fill="#ffe2a6" />
      <text
        x={labelX}
        y={place.y + 6 * k}
        textAnchor={place.side === 'left' ? 'end' : 'start'}
        className="fill-parchment font-display"
        fontSize={18 * k}
        letterSpacing={k > 1 ? 0.5 : 1.5}
      >
        {place.name}
      </text>
      {[...place.stops].sort((a, b) => a - b).map((n, i) => {
        const cx = firstBadgeX + i * 26 * k
        return (
          <g key={n}>
            <circle cx={cx} cy={badgeY} r={11 * k} fill="#05060d" stroke="#e6c98a" strokeWidth={1.5 * k} />
            <text
              x={cx}
              y={badgeY + 5 * k}
              textAnchor="middle"
              className="fill-gold-200 font-display"
              fontSize={13 * k}
            >
              {n}
            </text>
          </g>
        )
      })}
    </g>
  )
}

function JourneyMap() {
  const k = useSmallScreen() ? 1.6 : 1
  return (
    <svg
      viewBox="100 60 760 520"
      className="block h-auto w-full"
      role="img"
      aria-label="Mapa del recorrido de la niñez de Jesús: Bethlehem, Jerusalem, Egipto y Nazaret."
    >
      <defs>
        <linearGradient id="ch-land" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1c1838" />
          <stop offset="1" stopColor="#120f26" />
        </linearGradient>
        <mask id="ch-route-mask" maskUnits="userSpaceOnUse">
          <path
            d={ROUTE}
            pathLength={1}
            fill="none"
            stroke="white"
            strokeWidth={14 * k}
            className="transition-[stroke-dashoffset] duration-[5000ms] ease-in-out [stroke-dasharray:1] [stroke-dashoffset:1] in-data-visible:[stroke-dashoffset:0] motion-reduce:[stroke-dashoffset:0] motion-reduce:transition-none"
          />
        </mask>
      </defs>

      {/* Sea */}
      <rect x="0" y="0" width="1000" height="700" fill="#0a1230" />
      <g fill="none" stroke="#25336b" strokeWidth="1.5" strokeLinecap="round" opacity="0.6">
        <path d="M180 200 q15 -8 30 0 t30 0" />
        <path d="M300 300 q15 -8 30 0 t30 0" />
        <path d="M220 380 q15 -8 30 0 t30 0" />
        <path d="M380 150 q15 -8 30 0 t30 0" />
        <path d="M150 300 q15 -8 30 0 t30 0" />
      </g>

      {/* Land */}
      <path d={COAST} fill="url(#ch-land)" stroke="#e6c98a" strokeOpacity="0.35" strokeWidth="1.5" />

      {/* Sea of Galilee, Jordan River and Dead Sea */}
      <ellipse cx="705" cy="125" rx="11" ry="19" fill="#0f1a45" stroke="#3a4a8a" strokeWidth="1" />
      <path
        d="M706 144 C712 180 700 210 712 240 C722 270 708 300 716 330"
        fill="none"
        stroke="#3a4a8a"
        strokeWidth="2"
      />
      <ellipse cx="718" cy="372" rx="13" ry="40" fill="#0f1a45" stroke="#3a4a8a" strokeWidth="1" />

      {/* Nile */}
      <path
        d="M178 700 C182 620 190 560 192 500 M192 500 C180 488 168 476 158 466 M192 500 C204 488 214 476 224 464"
        fill="none"
        stroke="#3a4a8a"
        strokeWidth="2"
      />

      {/* Journey route, drawn as the map scrolls into view */}
      <path
        d={ROUTE}
        fill="none"
        stroke="#f1c46a"
        strokeWidth={3.5 * k}
        strokeLinecap="round"
        strokeDasharray={`0.5 ${10 * k}`}
        mask="url(#ch-route-mask)"
      />

      {PLACES.map((p) => (
        <PlaceMarker key={p.name} place={p} k={k} />
      ))}
    </svg>
  )
}

// --- Section ---

export default function Childhood() {
  return (
    <section id="childhood" aria-labelledby="childhood-title" className="relative bg-night">
      <SectionHeader id="childhood-title" numeral="II" title="La Niñez de Jesús" />

      <Reveal className="mx-auto mt-12 max-w-4xl px-4">
        <div className="overflow-hidden rounded-3xl border border-gold-300/25 shadow-[0_0_60px_rgb(255_210_120/0.06)]">
          <JourneyMap />
        </div>
      </Reveal>

      <ol className="relative mx-auto mt-20 max-w-3xl list-none px-4 pb-20 md:pb-32 text-[clamp(1.1rem,2.1vw,1.3rem)] leading-relaxed">
        {/* Timeline line */}
        <span
          aria-hidden
          className="absolute top-0 bottom-20 md:bottom-32 left-[calc(1rem+1.25rem)] w-px bg-linear-to-b from-gold-300/60 via-gold-300/25 to-transparent md:left-[calc(1rem+1.5rem)]"
        />

        {STOPS.map((stop) => (
          <li key={stop.n} className="relative pb-20 pl-16 last:pb-0 md:pl-20">
            <span className="absolute top-0 left-0 flex size-10 items-center justify-center rounded-full border border-gold-300/60 bg-night font-display text-gold-200 shadow-[0_0_20px_rgb(255_210_120/0.2)] md:size-12 md:text-lg">
              {stop.n}
            </span>

            <Reveal>
              <p className="m-0 font-display text-xs tracking-[0.35em] text-gold-300/80 uppercase md:pt-1">
                {stop.place}
              </p>
              <h3 className="m-0 mt-2 mb-6 font-display text-[clamp(1.35rem,3.4vw,2rem)] leading-snug font-normal tracking-[0.05em] text-gold-200">
                {stop.heading}
              </h3>

              <div className="flex flex-col gap-6">
                {stop.passages.map((p) => (
                  <Scripture key={p.ref} passage={p} />
                ))}
                {stop.highlight && (
                  <div className="rounded-3xl border border-gold-300/30 bg-gold-200/[0.05] p-5 italic md:p-8">
                    <Scripture passage={stop.highlight} />
                  </div>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
