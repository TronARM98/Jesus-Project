import Proclamation from '../components/Proclamation'
import ProphecyPair from '../components/ProphecyPair'
import Reveal from '../components/Reveal'
import Scripture from '../components/Scripture'
import SectionHeader from '../components/SectionHeader'
import VerseHeading from '../components/VerseHeading'
import {
  ACTS_2_31_32,
  FIRST_CORINTHIANS_15_3_6,
  JOHN_11_25_26,
  JOHN_20_14_16,
  JOHN_20_26_29,
  JOHN_20_6_8,
  LUKE_24_30_32,
  MATTHEW_28_18_20,
  MATTHEW_28_1_7,
  PSALM_16_10,
} from '../data/rv1909'

// Split John 11:25 so "I am the resurrection and the life" is displayed large.
const [LIFE_LEAD, LIFE_QUOTE] = (() => {
  const text = JOHN_11_25_26.verses[0].t
  const at = text.indexOf('Yo soy')
  return [text.slice(0, at).trim(), text.slice(at)]
})()

// --- Scene: the garden at sunrise, the tomb open and empty, no people ---

const SUN = { x: 780, y: 372 }
const SUN_RAYS = Array.from({ length: 14 }, (_, i) => (i * 360) / 14)

// Olive trees: [x, baseY, scale]
const OLIVES: [number, number, number][] = [
  [620, 468, 1],
  [1010, 470, 1.25],
  [1135, 472, 0.85],
]

// Olive canopy as clusters of leaves: [cx, cy, rx, ry]
const OLIVE_CANOPY: [number, number, number, number][] = [
  [-46, -58, 18, 11],
  [-34, -70, 20, 13],
  [-18, -82, 19, 12],
  [2, -90, 22, 13],
  [22, -84, 20, 12],
  [40, -72, 19, 12],
  [50, -58, 15, 10],
  [-26, -60, 22, 12],
  [4, -68, 26, 15],
  [30, -60, 20, 11],
  [-8, -52, 18, 9],
]

function OliveTree({ x, baseY, scale }: { x: number; baseY: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${baseY}) scale(${scale})`} fill="#1f1627">
      {/* Gnarled, split trunk */}
      <path d="M-9 0 C-6 -12 -14 -22 -8 -34 C-4 -42 -12 -48 -10 -56 L-4 -56 C-4 -48 2 -42 0 -34 C4 -28 6 -38 12 -46 L17 -44 C10 -34 8 -20 10 0 Z" />
      {OLIVE_CANOPY.map(([cx, cy, rx, ry]) => (
        <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx={rx} ry={ry} />
      ))}
      {/* Silvery light on the leaves */}
      <g fill="#e7a37a" opacity="0.18">
        <ellipse cx="6" cy="-96" rx="12" ry="4" />
        <ellipse cx="-20" cy="-88" rx="9" ry="3" />
        <ellipse cx="26" cy="-90" rx="9" ry="3" />
      </g>
    </g>
  )
}

function GardenScene() {
  return (
    <svg
      className="block size-full"
      viewBox="0 0 1200 500"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="Un jardín al amanecer: el sol sale detrás de los montes y el sepulcro está abierto y vacío, con la piedra removida."
    >
      <defs>
        <linearGradient id="rs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b2550" />
          <stop offset="0.42" stopColor="#6b5c93" />
          <stop offset="0.7" stopColor="#e79a72" />
          <stop offset="0.86" stopColor="#ffd59a" />
          <stop offset="1" stopColor="#fff0c8" />
        </linearGradient>
        <radialGradient id="rs-sun-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fffbe8" stopOpacity="0.95" />
          <stop offset="0.25" stopColor="#ffe3a1" stopOpacity="0.6" />
          <stop offset="1" stopColor="#ffb870" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rs-ray" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#fff6d8" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fff6d8" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="rs-tomb-light" cx="0.5" cy="0.8" r="0.8">
          <stop offset="0" stopColor="#ffd9a0" stopOpacity="0.45" />
          <stop offset="1" stopColor="#120c16" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="500" fill="url(#rs-sky)" />

      {/* The rising sun */}
      <g className="translate-y-12 transition-transform duration-[5000ms] ease-out in-data-visible:translate-y-0 motion-reduce:translate-y-0">
        <g transform={`translate(${SUN.x} ${SUN.y})`}>
          <g className="animate-spin-slow transform-fill origin-center motion-reduce:animate-none">
            {SUN_RAYS.map((deg) => (
              <polygon key={deg} points="0,0 -14,-760 14,-760" fill="url(#rs-ray)" transform={`rotate(${deg})`} />
            ))}
          </g>
        </g>
        <circle cx={SUN.x} cy={SUN.y} r="300" fill="url(#rs-sun-glow)" />
        <circle cx={SUN.x} cy={SUN.y} r="46" fill="#fff6dc" />
      </g>

      {/* Distant birds */}
      <g fill="none" stroke="#5a3d55" strokeWidth="2" strokeLinecap="round">
        <path d="M640 210 q6 -7 12 0 q6 -7 12 0" />
        <path d="M672 232 q5 -6 10 0 q5 -6 10 0" />
        <path d="M900 180 q6 -7 12 0 q6 -7 12 0" />
      </g>

      {/* Hills */}
      <path d="M0 382 C200 352 400 372 560 362 C700 352 860 374 1000 364 C1100 357 1160 362 1200 368 L1200 500 L0 500 Z" fill="#7a5878" />
      <path d="M0 418 C240 398 460 412 640 406 C820 400 1000 414 1200 404 L1200 500 L0 500 Z" fill="#3f2b48" />

      {/* Rock with the open tomb */}
      <path d="M50 500 L52 340 C76 296 160 274 240 276 C330 278 402 304 432 344 C452 372 462 426 470 500 Z" fill="#2a1f30" />
      <path d="M52 340 C76 296 160 274 240 276 C330 278 402 304 432 344" fill="none" stroke="#e7a37a" strokeOpacity="0.35" strokeWidth="2" />
      <path d="M212 472 L212 410 A38 38 0 0 1 288 410 L288 472 Z" fill="#120c16" />
      <path d="M212 472 L212 410 A38 38 0 0 1 288 410 L288 472 Z" fill="url(#rs-tomb-light)" />
      {/* The stone, rolled away */}
      <circle cx="338" cy="438" r="36" fill="#3a2d40" />
      <circle cx="338" cy="438" r="28" fill="none" stroke="#4c3c52" strokeWidth="3" />
      <path d="M306 424 A36 36 0 0 1 352 403" fill="none" stroke="#e7a37a" strokeOpacity="0.4" strokeWidth="2" />

      {OLIVES.map(([x, y, k]) => (
        <OliveTree key={x} x={x} baseY={y} scale={k} />
      ))}

      {/* Foreground */}
      <path d="M0 470 C300 460 900 462 1200 470 L1200 500 L0 500 Z" fill="#160f1c" />
    </svg>
  )
}

// --- Section ---

export default function Resurrection() {
  return (
    <section id="resurrection" aria-labelledby="resurrection-title" className="relative bg-night">
      <SectionHeader id="resurrection-title" numeral="VI" title="La Resurrección" className="bg-[#1b2550]" />
      <Reveal className="relative -mt-px h-[clamp(300px,46vw,580px)] overflow-hidden">
        <GardenScene />
        <div className="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-[#1b2550] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-night" />
      </Reveal>

      <div className="mx-auto flex max-w-3xl flex-col gap-16 md:gap-24 px-4 pt-12 text-[clamp(1.15rem,2.2vw,1.35rem)] leading-relaxed">
        {/* The empty tomb */}
        <Reveal>
          <VerseHeading>No está aquí; porque ha resucitado</VerseHeading>
          <Scripture passage={MATTHEW_28_1_7} />
        </Reveal>

        <Reveal>
          <VerseHeading>Y vió, y creyó</VerseHeading>
          <Scripture passage={JOHN_20_6_8} />
        </Reveal>

        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-gold-300/25 bg-linear-to-br from-[#2a1f3a] to-[#0d0c1c] px-5 py-8 sm:p-10">
            <div className="pointer-events-none absolute -top-16 -right-16 size-56 rounded-full bg-gold-200/15 blur-3xl" />
            <VerseHeading>¡Rabboni!</VerseHeading>
            <Scripture passage={JOHN_20_14_16} className="text-center" />
          </div>
        </Reveal>

        <Reveal>
          <VerseHeading>¿No ardía nuestro corazón en nosotros?</VerseHeading>
          <Scripture passage={LUKE_24_30_32} />
        </Reveal>

        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-gold-300/25 bg-linear-to-br from-[#2a1f3a] to-[#0d0c1c] px-5 py-8 sm:p-10">
            <div className="pointer-events-none absolute -bottom-16 -left-16 size-56 rounded-full bg-gold-200/15 blur-3xl" />
            <VerseHeading>¡Señor mío, y Dios mío!</VerseHeading>
            <Scripture passage={JOHN_20_26_29} className="text-center" />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <VerseHeading>Ni permitirás que tu santo vea corrupción</VerseHeading>
          </Reveal>
          <ProphecyPair prophecy={[PSALM_16_10]} fulfillment={[ACTS_2_31_32]} />
        </div>

        <Reveal>
          <VerseHeading>Resucitó al tercer día, conforme á las Escrituras</VerseHeading>
          <Scripture passage={FIRST_CORINTHIANS_15_3_6} />
        </Reveal>

        <Reveal>
          <VerseHeading>Yo estoy con vosotros todos los días</VerseHeading>
          <Scripture passage={MATTHEW_28_18_20} />
        </Reveal>
      </div>

      <Proclamation className="mt-20 md:mt-28 mb-20 md:mb-32" lead={LIFE_LEAD} quote={LIFE_QUOTE} cite="Juan 11:25" />
    </section>
  )
}
