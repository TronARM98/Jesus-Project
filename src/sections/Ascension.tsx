import Proclamation from '../components/Proclamation'
import ProphecyPair from '../components/ProphecyPair'
import Reveal from '../components/Reveal'
import Scripture from '../components/Scripture'
import SectionHeader from '../components/SectionHeader'
import VerseHeading from '../components/VerseHeading'
import {
  ACTS_1_11,
  ACTS_1_9_10,
  DANIEL_7_13_14,
  FIRST_THESSALONIANS_4_16_17,
  JOHN_14_1_3,
  LUKE_24_50_53,
  MATTHEW_24_30_31,
  MATTHEW_24_42_44,
  REVELATION_1_7,
  REVELATION_22_12_13,
  REVELATION_22_20,
  type Passage,
} from '../data/rv1909'

/** Splits a one-verse passage at `marker`, so the words from there on can be displayed large. */
function splitAt(passage: Passage, marker: string): [string, string] {
  const text = passage.verses[0].t
  const at = text.indexOf(marker)
  return [text.slice(0, at).trim(), text.slice(at)]
}

const [RETURN_LEAD, RETURN_QUOTE] = splitAt(ACTS_1_11, 'Varones Galileos')
const [COMING_LEAD, COMING_QUOTE] = splitAt(REVELATION_22_20, 'Ciertamente')

// --- Scene: the Mount of Olives from afar, a bright cloud rising, no people ---

// Soft clouds: [cx, cy, rx, ry, opacity]
const CLOUDS: [number, number, number, number, number][] = [
  [120, 120, 260, 60, 0.55],
  [380, 70, 280, 55, 0.4],
  [860, 80, 300, 60, 0.45],
  [1100, 140, 240, 55, 0.55],
  [250, 250, 220, 40, 0.35],
  [980, 260, 230, 40, 0.35],
]

// The cloud that received him: [cx, cy, rx, ry]
const GLORY_CLOUD: [number, number, number, number][] = [
  [-60, 10, 60, 30],
  [-20, -12, 62, 38],
  [30, -8, 58, 34],
  [70, 12, 52, 26],
  [0, 18, 90, 28],
]

// Olive trees dotting the hillside: [x, y, r]
const HILL_OLIVES: [number, number, number][] = [
  [180, 392, 7],
  [215, 384, 6],
  [250, 372, 7],
  [300, 360, 6],
  [340, 352, 7],
  [395, 348, 6],
  [430, 352, 5],
  [470, 362, 6],
  [150, 405, 6],
  [280, 380, 5],
]

// Jerusalem on the far ridge: towers [x, width, height] rising from a city wall.
const CITY_WALL = { x: 800, width: 280, top: 384 }
const CITY_TOWERS: [number, number, number][] = [
  [800, 14, 30],
  [862, 12, 26],
  [924, 70, 42],
  [1006, 12, 28],
  [1066, 14, 30],
]
// Battlements along the wall
const CRENELS = Array.from({ length: 22 }, (_, i) => CITY_WALL.x + 6 + i * 12.5)

function OlivetScene() {
  return (
    <svg
      className="block size-full"
      viewBox="0 0 1200 520"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="El monte del Olivar visto de lejos, con Jerusalem al fondo: una nube luminosa sube hacia el cielo abierto."
    >
      <defs>
        <linearGradient id="as-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c4675" />
          <stop offset="0.4" stopColor="#6f93c4" />
          <stop offset="0.75" stopColor="#c9d9ec" />
          <stop offset="1" stopColor="#f4e6c8" />
        </linearGradient>
        <radialGradient id="as-heaven" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="0.4" stopColor="#fff6dc" stopOpacity="0.45" />
          <stop offset="1" stopColor="#fff6dc" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="as-cloud" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="0.6" stopColor="#ffffff" stopOpacity="0.6" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="as-glory" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fffdf4" stopOpacity="1" />
          <stop offset="0.55" stopColor="#fff3d0" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffe3a1" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="as-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="1200" height="520" fill="url(#as-sky)" />

      {/* Heaven opened above */}
      <ellipse cx="600" cy="-20" rx="420" ry="220" fill="url(#as-heaven)" className="animate-glow" />
      <polygon points="520,0 680,0 760,330 440,330" fill="url(#as-beam)" />

      <g fill="url(#as-cloud)">
        {CLOUDS.map(([cx, cy, rx, ry, o]) => (
          <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx={rx} ry={ry} opacity={o} />
        ))}
      </g>

      {/* The cloud that received him, rising as the scene comes into view */}
      <g className="translate-y-16 transition-transform duration-[6000ms] ease-out in-data-visible:translate-y-0 motion-reduce:translate-y-0">
        <g transform="translate(600 190)">
          <ellipse cx="0" cy="0" rx="200" ry="110" fill="url(#as-heaven)" />
          <g className="animate-hover motion-reduce:animate-none" fill="url(#as-glory)">
            {GLORY_CLOUD.map(([cx, cy, rx, ry]) => (
              <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx={rx} ry={ry} />
            ))}
          </g>
        </g>
      </g>

      {/* Jerusalem on the far ridge */}
      <path d="M560 420 C700 400 860 396 1000 398 C1100 400 1160 404 1200 408 L1200 520 L560 520 Z" fill="#8a9bb5" />
      <g fill="#7487a3">
        <rect x={CITY_WALL.x} y={CITY_WALL.top} width={CITY_WALL.width} height={404 - CITY_WALL.top} />
        {CRENELS.map((x) => (
          <rect key={x} x={x} y={CITY_WALL.top - 5} width="6" height="6" />
        ))}
        {CITY_TOWERS.map(([x, w, h]) => (
          <rect key={x} x={x} y={404 - h} width={w} height={h} />
        ))}
        {/* The temple */}
        <rect x="940" y="352" width="38" height="12" />
        <circle cx="959" cy="352" r="10" />
      </g>

      {/* The Mount of Olives */}
      <path d="M0 440 C80 420 160 380 260 356 C340 338 420 334 480 346 C560 362 640 404 760 440 C820 456 890 466 980 472 L980 520 L0 520 Z" fill="#4a5a72" />
      <g fill="#3a4860">
        {HILL_OLIVES.map(([x, y, r]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx={r * 1.4} ry={r} />
        ))}
      </g>

      {/* Foreground */}
      <path d="M0 470 C300 456 900 458 1200 468 L1200 520 L0 520 Z" fill="#26304a" />
    </svg>
  )
}

// --- Section ---

export default function Ascension() {
  return (
    <section id="ascension" aria-labelledby="ascension-title" className="relative bg-night">
      <SectionHeader
        id="ascension-title"
        numeral="VII"
        title="La Ascensión"
        subtitle="Y la promesa de su segunda venida"
        className="bg-[#2c4675]"
      />
      <Reveal className="relative -mt-px h-[clamp(300px,46vw,580px)] overflow-hidden">
        <OlivetScene />
        <div className="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-[#2c4675] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-night" />
      </Reveal>

      <div className="mx-auto flex max-w-3xl flex-col gap-16 md:gap-24 px-4 pt-12 text-[clamp(1.15rem,2.2vw,1.35rem)] leading-relaxed">
        <Reveal>
          <VerseHeading>Era llevado arriba al cielo</VerseHeading>
          <Scripture passage={LUKE_24_50_53} />
        </Reveal>

        <Reveal>
          <VerseHeading>Una nube le recibió</VerseHeading>
          <Scripture passage={ACTS_1_9_10} />
        </Reveal>
      </div>

      {/* The promise given at the ascension */}
      <Proclamation className="mt-20 md:mt-28" lead={RETURN_LEAD} quote={RETURN_QUOTE} cite={ACTS_1_11.ref} size="md" />

      <div className="mx-auto flex max-w-3xl flex-col gap-16 md:gap-24 px-4 pt-20 md:pt-28 text-[clamp(1.15rem,2.2vw,1.35rem)] leading-relaxed">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-gold-300/25 bg-linear-to-br from-[#1d2a4a] to-[#0a0c1f] px-5 py-8 sm:p-10">
            <div className="pointer-events-none absolute -top-16 -right-16 size-56 rounded-full bg-gold-200/15 blur-3xl" />
            <VerseHeading>Vendré otra vez</VerseHeading>
            <Scripture passage={JOHN_14_1_3} className="text-center" />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <VerseHeading>En las nubes del cielo</VerseHeading>
          </Reveal>
          <ProphecyPair
            prophecy={[DANIEL_7_13_14]}
            fulfillment={[MATTHEW_24_30_31, REVELATION_1_7]}
            fulfillmentLabel="Promesa"
          />
        </div>

        <Reveal>
          <VerseHeading>Y así estaremos siempre con el Señor</VerseHeading>
          <Scripture passage={FIRST_THESSALONIANS_4_16_17} />
        </Reveal>

        <Reveal>
          <VerseHeading>Velad pues</VerseHeading>
          <Scripture passage={MATTHEW_24_42_44} />
        </Reveal>

        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-gold-300/25 bg-linear-to-br from-[#1d2a4a] to-[#0a0c1f] px-5 py-8 sm:p-10">
            <div className="pointer-events-none absolute -bottom-16 -left-16 size-56 rounded-full bg-gold-200/15 blur-3xl" />
            <VerseHeading>Yo soy Alpha y Omega</VerseHeading>
            <Scripture passage={REVELATION_22_12_13} className="text-center" />
          </div>
        </Reveal>
      </div>

      <Proclamation className="mt-20 md:mt-28 mb-20 md:mb-32" lead={COMING_LEAD} quote={COMING_QUOTE} cite={REVELATION_22_20.ref} />
    </section>
  )
}
