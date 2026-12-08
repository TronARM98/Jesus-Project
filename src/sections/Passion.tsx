import Proclamation from '../components/Proclamation'
import ProphecyPair from '../components/ProphecyPair'
import Reveal from '../components/Reveal'
import Scripture from '../components/Scripture'
import SectionHeader from '../components/SectionHeader'
import VerseHeading from '../components/VerseHeading'
import {
  ISAIAH_53_3_7,
  JOHN_18_37_38,
  JOHN_19_16_18,
  JOHN_19_1_2,
  JOHN_19_23_24,
  JOHN_19_26_27,
  JOHN_19_28,
  JOHN_19_30,
  JOHN_19_4_5,
  JOHN_3_16,
  LUKE_22_47_48,
  LUKE_22_60_62,
  LUKE_23_34,
  LUKE_23_42_43,
  LUKE_23_46,
  MATTHEW_26_36_39,
  MATTHEW_27_45_46,
  MATTHEW_27_50_51,
  MATTHEW_27_54,
  MATTHEW_27_57_60,
  PSALM_22_16_18,
  type Passage,
} from '../data/rv1909'

// --- The seven sayings from the cross ---

type Saying = { words: string[]; passage: Passage }

/** Builds a saying, checking that every quoted phrase appears verbatim in the passage. */
function saying(passage: Passage, ...words: string[]): Saying {
  if (import.meta.env.DEV) {
    const text = passage.verses.map((v) => v.t).join(' ')
    for (const w of words) {
      if (!text.includes(w)) console.error(`"${w}" is not in ${passage.ref}`)
    }
  }
  return { words, passage }
}

const SAYINGS: Saying[] = [
  saying(LUKE_23_34, 'Padre, perdónalos, porque no saben lo que hacen.'),
  saying(LUKE_23_42_43, 'De cierto te digo, que hoy estarás conmigo en el paraíso.'),
  saying(JOHN_19_26_27, 'Mujer, he ahí tu hijo.', 'He ahí tu madre.'),
  saying(MATTHEW_27_45_46, 'Eli, Eli, ¿lama sabachtani?', 'Dios mío, Dios mío, ¿por qué me has desamparado?'),
  saying(JOHN_19_28, 'Sed tengo.'),
  saying(JOHN_19_30, 'Consumado es.'),
  saying(LUKE_23_46, 'Padre, en tus manos encomiendo mi espíritu.'),
]

// --- Scene: Golgotha seen from afar, three crosses, no people ---

/** A cross standing on the ground at (x, baseY). */
function Cross({ x, baseY, height }: { x: number; baseY: number; height: number }) {
  const w = height * 0.075
  const arm = height * 0.62
  const armY = baseY - height * 0.74
  return (
    <g>
      <rect x={x - w / 2} y={baseY - height} width={w} height={height + 4} />
      <rect x={x - arm / 2} y={armY - w / 2} width={arm} height={w} />
    </g>
  )
}

// Soft clouds: [cx, cy, rx, ry]
const CLOUDS: [number, number, number, number][] = [
  [140, 50, 340, 110],
  [520, 20, 380, 100],
  [940, 60, 400, 120],
  [280, 160, 320, 70],
  [1020, 170, 300, 70],
  [640, 110, 260, 60],
]

function GolgothaScene() {
  return (
    <svg
      className="block size-full"
      viewBox="0 0 1200 460"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="Un monte visto de lejos, bajo un cielo oscurecido, con tres cruces en su cima."
    >
      <defs>
        <linearGradient id="gg-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#060509" />
          <stop offset="0.55" stopColor="#15111c" />
          <stop offset="0.85" stopColor="#3a2024" />
          <stop offset="1" stopColor="#5e3328" />
        </linearGradient>
        <radialGradient id="gg-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#c98a5a" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#7a3d30" stopOpacity="0.25" />
          <stop offset="1" stopColor="#3a2024" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="gg-cloud" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#07060a" stopOpacity="0.95" />
          <stop offset="0.6" stopColor="#07060a" stopOpacity="0.6" />
          <stop offset="1" stopColor="#07060a" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="460" fill="url(#gg-sky)" />

      {/* Dim light low behind the hill */}
      <ellipse cx="600" cy="300" rx="420" ry="170" fill="url(#gg-glow)" className="animate-glow" />

      {/* Heavy clouds: darkness over all the land */}
      <g fill="url(#gg-cloud)">
        {CLOUDS.map(([cx, cy, rx, ry]) => (
          <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx={rx} ry={ry} />
        ))}
      </g>

      {/* Distant ridge */}
      <path d="M0 360 C200 340 380 352 520 346 C700 338 860 350 1000 342 C1100 338 1160 344 1200 346 L1200 460 L0 460 Z" fill="#120d14" />

      {/* The hill and its three crosses */}
      <g fill="#050407">
        <path d="M120 460 C260 420 380 330 500 300 C560 286 640 286 700 300 C820 330 940 420 1080 460 Z" />
        <Cross x={600} baseY={291} height={78} />
        <Cross x={532} baseY={297} height={60} />
        <Cross x={668} baseY={297} height={60} />
      </g>

      {/* Foreground */}
      <path d="M0 440 C300 428 900 428 1200 440 L1200 460 L0 460 Z" fill="#030205" />
    </svg>
  )
}

// --- Section ---

export default function Passion() {
  return (
    <section id="passion" aria-labelledby="passion-title" className="relative bg-night">
      <SectionHeader
        id="passion-title"
        numeral="V"
        title="La Pasión y Crucifixión"
        className="bg-[#060509]"
      />
      <div className="relative -mt-px h-[clamp(260px,40vw,520px)] overflow-hidden">
        <GolgothaScene />
        <div className="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-[#060509] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-night" />
      </div>

      <div className="mx-auto flex max-w-3xl flex-col gap-16 md:gap-24 px-4 pt-12 text-[clamp(1.15rem,2.2vw,1.35rem)] leading-relaxed">
        {/* The suffering servant */}
        <Reveal>
          <div className="rounded-3xl border border-gold-300/20 bg-linear-to-br from-[#1a1018] to-[#0a0a12] px-5 py-8 sm:p-10">
            <VerseHeading>Varón de dolores</VerseHeading>
            <Scripture passage={ISAIAH_53_3_7} className="text-center italic" />
          </div>
        </Reveal>

        <Reveal>
          <VerseHeading>Pase de mí este vaso</VerseHeading>
          <Scripture passage={MATTHEW_26_36_39} />
        </Reveal>

        <Reveal>
          <VerseHeading>¿Con beso entregas al Hijo del hombre?</VerseHeading>
          <Scripture passage={LUKE_22_47_48} />
        </Reveal>

        <Reveal>
          <VerseHeading>Lloró amargamente</VerseHeading>
          <Scripture passage={LUKE_22_60_62} />
        </Reveal>

        <Reveal>
          <VerseHeading>¿Qué cosa es verdad?</VerseHeading>
          <Scripture passage={JOHN_18_37_38} />
        </Reveal>

        <Reveal>
          <VerseHeading>He aquí el hombre</VerseHeading>
          <div className="flex flex-col gap-6">
            <Scripture passage={JOHN_19_1_2} />
            <Scripture passage={JOHN_19_4_5} />
          </div>
        </Reveal>

        <Reveal>
          <VerseHeading>Y llevando su cruz</VerseHeading>
          <Scripture passage={JOHN_19_16_18} />
        </Reveal>

        <div>
          <Reveal>
            <VerseHeading>Sobre mi ropa echaron suertes</VerseHeading>
          </Reveal>
          <ProphecyPair prophecy={[PSALM_22_16_18]} fulfillment={[JOHN_19_23_24]} />
        </div>
      </div>

      {/* The seven sayings */}
      <div className="mx-auto max-w-4xl px-4 pt-20 md:pt-28">
        <Reveal>
          <VerseHeading>Las siete palabras</VerseHeading>
        </Reveal>
        <ol className="m-0 list-none divide-y divide-gold-300/15 border-y border-gold-300/15 p-0">
          {SAYINGS.map((s, i) => (
            <li key={s.passage.ref}>
              <Reveal className="grid gap-x-8 gap-y-3 py-10 md:grid-cols-[5rem_1fr] md:py-12">
                <span className="font-display text-4xl leading-none text-gold-300/50 md:text-6xl">{i + 1}</span>
                <div>
                  <p className="m-0 font-display text-[clamp(1.35rem,3.4vw,2.2rem)] leading-snug text-[#fdf6e3]">
                    {s.words.map((w) => (
                      <span key={w} className="block">
                        {w}
                      </span>
                    ))}
                  </p>
                  <Scripture
                    passage={s.passage}
                    className="mt-5 text-[clamp(1.05rem,1.9vw,1.15rem)] leading-relaxed text-parchment/80"
                  />
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <div className="mx-auto flex max-w-3xl flex-col gap-16 md:gap-24 px-4 pt-20 md:pt-28 text-[clamp(1.15rem,2.2vw,1.35rem)] leading-relaxed">
        <Reveal>
          <VerseHeading>Verdaderamente Hijo de Dios era éste</VerseHeading>
          <div className="flex flex-col gap-6">
            <Scripture passage={MATTHEW_27_50_51} />
            <Scripture passage={MATTHEW_27_54} />
          </div>
        </Reveal>

        <Reveal>
          <VerseHeading>Lo puso en su sepulcro nuevo</VerseHeading>
          <Scripture passage={MATTHEW_27_57_60} />
        </Reveal>
      </div>

      <Proclamation className="mt-20 md:mt-28 mb-20 md:mb-32" quote={JOHN_3_16.verses[0].t} cite={JOHN_3_16.ref} size="md" />
    </section>
  )
}
