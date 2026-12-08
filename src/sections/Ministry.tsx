import type { ReactNode } from 'react'
import Proclamation from '../components/Proclamation'
import ProphecyPair from '../components/ProphecyPair'
import Reveal from '../components/Reveal'
import Scripture from '../components/Scripture'
import SectionHeader from '../components/SectionHeader'
import VerseHeading from '../components/VerseHeading'
import {
  ISAIAH_35_5_6,
  ISAIAH_61_1,
  JOHN_11_43_44,
  JOHN_20_30_31,
  JOHN_2_11,
  LUKE_4_18_19,
  LUKE_4_21,
  MARK_10_51_52,
  MARK_2_11_12,
  MARK_4_39_41,
  MATTHEW_11_4_5,
  MATTHEW_14_19_20,
  MATTHEW_14_25_27,
  MATTHEW_4_18_20,
  MATTHEW_4_23,
  MATTHEW_7_28_29,
  MATTHEW_8_2_3,
  type Passage,
} from '../data/rv1909'

// --- Miracles ---

type Miracle = { title: string; passage: Passage; icon: ReactNode }

const MIRACLES: Miracle[] = [
  {
    title: 'El agua hecha vino',
    passage: JOHN_2_11,
    icon: (
      <>
        <path d="M17 8h14M18 8c0 4-6 6-6 14 0 9 5 17 12 17s12-8 12-17c0-8-6-10-6-14" />
        <path d="M14 24h20" />
        <path d="M24 39v3M18 42h12" />
      </>
    ),
  },
  {
    title: 'Quiero; sé limpio',
    passage: MATTHEW_8_2_3,
    icon: (
      <>
        <path d="M17 40c-3-3-6-8-8-12a2.5 2.5 0 0 1 4-3l4 5V12a2.5 2.5 0 0 1 5 0v12V9a2.5 2.5 0 0 1 5 0v15V11a2.5 2.5 0 0 1 5 0v14-9a2.5 2.5 0 0 1 5 0v14c0 6-4 10-10 10z" />
        <path d="M40 5v5M37.5 7.5h5" />
      </>
    ),
  },
  {
    title: 'Levántate, y toma tu lecho',
    passage: MARK_2_11_12,
    icon: (
      <>
        <rect x="6" y="26" width="36" height="8" rx="2" />
        <circle cx="38" cy="30" r="4" />
        <path d="M10 34v6M34 34v6" />
        <path d="M24 8v10M19 13l5-5 5 5" />
      </>
    ),
  },
  {
    title: 'Calla, enmudece',
    passage: MARK_4_39_41,
    icon: (
      <>
        <path d="M10 28h28l-5 7H15z" />
        <path d="M24 28V10l9 14h-9" />
        <path d="M4 40c4-3 8-3 12 0s8 3 12 0 8-3 12 0 4 2 4 2" />
      </>
    ),
  },
  {
    title: 'Cinco panes y dos peces',
    passage: MATTHEW_14_19_20,
    icon: (
      <>
        <ellipse cx="16" cy="16" rx="10" ry="6" />
        <path d="M11 14c2-1 4-1 6 0M15 18c2-1 4-1 6 0" />
        <path d="M18 34c5-6 13-6 18 0-5 6-13 6-18 0zM36 34l6-5v10z" />
        <circle cx="23" cy="33" r="0.8" />
      </>
    ),
  },
  {
    title: 'Andando sobre la mar',
    passage: MATTHEW_14_25_27,
    icon: (
      <>
        <circle cx="24" cy="9" r="4" />
        <path d="M24 13v14M17 19h14M24 27l-5 9M24 27l5 9" />
        <path d="M4 40c4-3 8-3 12 0s8 3 12 0 8-3 12 0 4 2 4 2" />
      </>
    ),
  },
  {
    title: 'Tu fe te ha salvado',
    passage: MARK_10_51_52,
    icon: (
      <>
        <path d="M4 24s7-12 20-12 20 12 20 12-7 12-20 12S4 24 4 24z" />
        <circle cx="24" cy="24" r="6" />
        <path d="M24 4v4M10 8l3 3M38 8l-3 3" />
      </>
    ),
  },
  {
    title: 'Lázaro, ven fuera',
    passage: JOHN_11_43_44,
    icon: (
      <>
        <path d="M8 42V24a16 16 0 0 1 32 0v18" />
        <path d="M14 42V26a10 10 0 0 1 20 0v16" />
        <path d="M24 34v-8M20 30h8" />
        <path d="M4 42h40" />
      </>
    ),
  },
]

function MiracleCard({ miracle, index }: { miracle: Miracle; index: number }) {
  return (
    <Reveal className="h-full" delay={(index % 2) * 150}>
      <article className="flex h-full flex-col gap-4 rounded-3xl border border-gold-300/20 bg-white/[0.03] p-5 transition hover:border-gold-300/45 hover:bg-gold-200/[0.05] md:p-7">
        <div className="flex items-center gap-4">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-gold-300/30 bg-night">
            <svg
              viewBox="0 0 48 48"
              className="size-9 fill-none stroke-gold-300"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              {miracle.icon}
            </svg>
          </span>
          <h4 className="m-0 font-display text-[clamp(1.1rem,2.4vw,1.35rem)] leading-snug font-normal tracking-[0.04em] text-gold-200">
            {miracle.title}
          </h4>
        </div>
        <Scripture passage={miracle.passage} className="text-[0.92em]" />
      </article>
    </Reveal>
  )
}

// --- Scene ---

const INK = '#140d1f'
const NET = '#f6dcb0'

// Net rim (quadratic curve) and the points where mesh lines meet it.
const NET_RIM = { from: [60, -150], ctrl: [120, -165], to: [150, -60] } as const
const NET_RIM_POINTS: [number, number][] = [0, 0.2, 0.4, 0.6, 0.8, 1].map((t) => {
  const u = 1 - t
  const { from, ctrl, to } = NET_RIM
  return [
    u * u * from[0] + 2 * u * t * ctrl[0] + t * t * to[0],
    u * u * from[1] + 2 * u * t * ctrl[1] + t * t * to[1],
  ]
})

/** Standing fisherman throwing a round cast net. Faces right, feet at (0,0). */
function NetCaster() {
  const hand: [number, number] = [33, -84]
  return (
    <g>
      {/* Net in mid-air */}
      <g stroke={NET} strokeLinecap="round">
        <path
          d={`M${hand[0]} ${hand[1]} L${NET_RIM.from[0]} ${NET_RIM.from[1]} Q${NET_RIM.ctrl[0]} ${NET_RIM.ctrl[1]} ${NET_RIM.to[0]} ${NET_RIM.to[1]} Z`}
          fill={NET}
          fillOpacity="0.08"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        {NET_RIM_POINTS.slice(1, -1).map(([x, y]) => (
          <path key={x} d={`M${hand[0]} ${hand[1]} L${x} ${y}`} strokeOpacity="0.35" strokeWidth="1" />
        ))}
        <path d="M47 -117 Q78 -128 92 -72" fill="none" strokeOpacity="0.35" strokeWidth="1" />
        <path d="M57 -136 Q100 -150 122 -66" fill="none" strokeOpacity="0.3" strokeWidth="1" />
      </g>
      {NET_RIM_POINTS.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="2.2" fill={NET} fillOpacity="0.7" />
      ))}

      <g fill={INK}>
        {/* Robe */}
        <path d="M-11 0 C-10 -22 -9 -42 -8 -58 C-4 -61 6 -61 9 -57 C11 -40 14 -20 16 0 Z" />
        {/* Head and headcloth */}
        <circle cx="2" cy="-67" r="7.5" />
        <path d="M-8 -68 C-7 -79 10 -80 10 -69 C10 -65 7 -62 4 -61 L-7 -57 C-11 -60 -12 -64 -8 -68 Z" />
      </g>
      {/* Arms raised, releasing the net */}
      <g fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 -55 L20 -70 L30 -86" />
        <path d="M6 -52 L25 -64 L35 -81" />
      </g>
    </g>
  )
}

/** Kneeling fisherman leaning over the bow, hauling a rope. Faces right, knees at (0,0). */
function RopeHauler() {
  return (
    <g>
      <path d="M44 -12 C58 -2 66 14 74 38" fill="none" stroke={NET} strokeOpacity="0.5" strokeWidth="1.5" />
      <g fill={INK}>
        {/* Kneeling body leaning forward */}
        <path d="M-16 0 C-16 -12 -12 -22 -4 -28 C4 -36 14 -42 22 -42 C26 -38 26 -34 22 -30 C14 -24 10 -14 8 0 Z" />
        {/* Head and headcloth */}
        <circle cx="28" cy="-46" r="7" />
        <path d="M20 -48 C20 -57 35 -59 36 -49 C33 -45 30 -44 28 -43 L19 -42 C17 -44 18 -46 20 -48 Z" />
      </g>
      <g fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 -36 L32 -24 L44 -12" />
        <path d="M13 -33 L27 -19 L40 -9" />
      </g>
    </g>
  )
}

// Seagulls: [x, y, scale]
const GULLS: [number, number, number][] = [
  [330, 150, 1],
  [370, 175, 0.75],
  [860, 120, 0.9],
  [900, 140, 0.6],
]

function GalileeScene() {
  return (
    <svg
      className="block size-full"
      viewBox="0 0 1200 520"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="La mar de Galilea al atardecer: una barca de pescadores echa la red."
    >
      <defs>
        <linearGradient id="gl-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d1032" />
          <stop offset="0.45" stopColor="#5a3a6a" />
          <stop offset="0.75" stopColor="#d9805a" />
          <stop offset="1" stopColor="#f6c27a" />
        </linearGradient>
        <radialGradient id="gl-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff4d0" />
          <stop offset="0.25" stopColor="#ffd88a" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ff9d5c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="gl-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9785a" />
          <stop offset="0.3" stopColor="#5a3d63" />
          <stop offset="1" stopColor="#141633" />
        </linearGradient>
      </defs>

      <rect width="1200" height="520" fill="url(#gl-sky)" />

      {/* Setting sun */}
      <circle cx="860" cy="300" r="200" fill="url(#gl-sun)" />
      <circle cx="860" cy="300" r="44" fill="#fff1c8" />

      {/* Gulls */}
      <g fill="none" stroke="#2a1d36" strokeWidth="2.5" strokeLinecap="round">
        {GULLS.map(([x, y, k]) => (
          <path key={x} d={`M${x - 14 * k} ${y} q${7 * k} ${-8 * k} ${14 * k} 0 q${7 * k} ${-8 * k} ${14 * k} 0`} />
        ))}
      </g>

      {/* Hills around the lake */}
      <path d="M0 300 C120 255 260 270 380 285 C500 300 560 268 680 272 C800 276 900 300 1000 288 C1100 276 1160 270 1200 280 L1200 330 L0 330 Z" fill="#4a2f52" />
      <path d="M0 318 C160 300 300 310 460 318 C620 326 760 306 900 312 C1040 318 1120 308 1200 314 L1200 334 L0 334 Z" fill="#33223f" />

      {/* Water */}
      <rect y="330" width="1200" height="190" fill="url(#gl-water)" />
      {/* Sun reflection */}
      <g stroke="#ffe3a6" strokeLinecap="round" className="animate-glow">
        <path d="M820 345 L900 345" strokeWidth="4" opacity="0.8" />
        <path d="M800 362 L920 362" strokeWidth="3" opacity="0.6" />
        <path d="M830 380 L890 380" strokeWidth="3" opacity="0.55" />
        <path d="M780 400 L940 400" strokeWidth="2.5" opacity="0.4" />
        <path d="M815 424 L905 424" strokeWidth="2.5" opacity="0.3" />
        <path d="M770 452 L950 452" strokeWidth="2" opacity="0.2" />
      </g>
      <g stroke="#a98bb5" strokeLinecap="round" opacity="0.25" strokeWidth="1.5">
        <path d="M80 370 L160 370" />
        <path d="M220 410 L330 410" />
        <path d="M120 470 L240 470" />
        <path d="M480 360 L540 360" />
        <path d="M1020 390 L1110 390" />
        <path d="M980 480 L1100 480" />
      </g>

      {/* Fishing boat */}
      <g className="animate-walk motion-reduce:animate-none" style={{ animationDuration: '4s' }}>
        {/* Oar */}
        <path d="M314 398 L266 448" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="262" cy="452" rx="6" ry="14" transform="rotate(45 262 452)" fill={INK} />

        {/* Mast and sail */}
        <rect x="406" y="268" width="5" height="134" fill={INK} />
        <path d="M411 278 L466 300 L411 388 Z" fill={INK} opacity="0.85" />

        {/* Hull */}
        <path
          d="M292 388 Q298 398 308 402 L512 402 Q520 396 528 384 C520 414 496 432 462 438 L352 438 C322 434 302 416 292 388 Z"
          fill={INK}
        />
        <path d="M308 403 L512 403" stroke="#3b2a4a" strokeWidth="2" />

        {/* Casting the net over the stern (figure faces left) */}
        <g transform="translate(345 402) scale(-1 1)">
          <NetCaster />
        </g>
        {/* Hauling the rope at the bow */}
        <g transform="translate(478 402)">
          <RopeHauler />
        </g>

        <path d="M300 438 L520 438" stroke="#ffd9a0" strokeOpacity="0.15" strokeWidth="3" />
      </g>
    </svg>
  )
}

// --- Section ---

export default function Ministry() {
  return (
    <section id="ministry" aria-labelledby="ministry-title" className="relative bg-night">
      <SectionHeader
        id="ministry-title"
        numeral="IV"
        title="El Ministerio de Jesús"
        subtitle="Y sus milagros"
        className="bg-[#0d1032]"
      />
      <div className="relative -mt-px h-[clamp(300px,46vw,580px)] overflow-hidden">
        <GalileeScene />
        <div className="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-[#0d1032] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-night" />
      </div>

      <div className="mx-auto flex max-w-3xl flex-col gap-16 md:gap-24 px-4 pt-12 text-[clamp(1.15rem,2.2vw,1.35rem)] leading-relaxed">
        {/* Summary of the ministry */}
        <Reveal>
          <VerseHeading>Predicando el evangelio del reino</VerseHeading>
          <Scripture passage={MATTHEW_4_23} className="text-center text-[1.15em] italic" numbers={false} />
        </Reveal>

        {/* Isaiah fulfilled in Nazareth */}
        <div>
          <Reveal>
            <VerseHeading>Hoy se ha cumplido esta Escritura</VerseHeading>
          </Reveal>
          <ProphecyPair prophecy={[ISAIAH_61_1]} fulfillment={[LUKE_4_18_19, LUKE_4_21]} />
        </div>

        {/* Calling the first disciples */}
        <Reveal>
          <VerseHeading>Os haré pescadores de hombres</VerseHeading>
          <Scripture passage={MATTHEW_4_18_20} />
        </Reveal>

        {/* His teaching */}
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-gold-300/20 bg-linear-to-br from-[#141a3d] to-[#0a0c1f] px-5 py-8 sm:p-10">
            <div className="pointer-events-none absolute -right-16 -bottom-16 size-56 rounded-full bg-gold-200/10 blur-3xl" />
            <VerseHeading>Como quien tiene autoridad</VerseHeading>
            <Scripture passage={MATTHEW_7_28_29} className="text-center" />
          </div>
        </Reveal>

        {/* The miracles foretold */}
        <div>
          <Reveal>
            <VerseHeading>Los ciegos ven, y los cojos andan</VerseHeading>
          </Reveal>
          <ProphecyPair prophecy={[ISAIAH_35_5_6]} fulfillment={[MATTHEW_11_4_5]} />
        </div>
      </div>

      {/* Miracles */}
      <div className="mx-auto max-w-5xl px-4 pt-16 md:pt-24 text-[clamp(1.1rem,2vw,1.25rem)] leading-relaxed">
        <Reveal>
          <VerseHeading>Señales</VerseHeading>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          {MIRACLES.map((m, i) => (
            <MiracleCard key={m.passage.ref} miracle={m} index={i} />
          ))}
        </div>
      </div>

      {/* Why they were written */}
      <Proclamation
        className="mt-20 md:mt-28 mb-20 md:mb-32"
        lead={JOHN_20_30_31.verses[0].t}
        quote={JOHN_20_30_31.verses[1].t}
        cite={JOHN_20_30_31.ref}
        size="md"
      />
    </section>
  )
}
