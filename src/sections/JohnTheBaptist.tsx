import Proclamation from '../components/Proclamation'
import ProphecyPair from '../components/ProphecyPair'
import Reveal from '../components/Reveal'
import Scripture from '../components/Scripture'
import SectionHeader from '../components/SectionHeader'
import VerseHeading from '../components/VerseHeading'
import {
  ISAIAH_40_3,
  JOHN_1_26_27,
  JOHN_1_29,
  JOHN_1_32_34,
  JOHN_1_35_37,
  MALACHI_3_1,
  MATTHEW_3_13_17,
  MATTHEW_3_1_3,
  MATTHEW_3_4_6,
} from '../data/rv1909'
import { makeStars } from '../lib/stars'

const STARS = makeStars(33, 40, 1200, 160)

// Clouds as overlapping puffs [cx, cy, r]; the gap in the middle is where the heavens open.
const CLOUDS_LEFT: [number, number, number][] = [
  [-20, 70, 90],
  [90, 50, 80],
  [200, 75, 85],
  [310, 55, 70],
  [400, 85, 65],
  [470, 70, 48],
]
const CLOUDS_RIGHT: [number, number, number][] = CLOUDS_LEFT.map(([cx, cy, r]) => [1200 - cx, cy + 6, r])

// Dove wing feathers: [angle from vertical, length]
const DOVE_FEATHERS: [number, number][] = [
  [-30, 46],
  [-45, 62],
  [-60, 74],
  [-75, 78],
  [-90, 70],
  [-105, 52],
]

// Reeds on the river banks: [x, height, lean]
const REEDS: [number, number, number][] = [
  [40, 90, -6],
  [58, 120, 4],
  [75, 80, -2],
  [120, 100, 6],
  [150, 70, -4],
  [1050, 85, 5],
  [1075, 115, -5],
  [1095, 95, 3],
  [1130, 75, -3],
  [1160, 105, 6],
]

// Split John 1:29 so the proclamation itself can be displayed large.
const [LAMB_LEAD, LAMB_QUOTE] = (() => {
  const text = JOHN_1_29.verses[0].t
  const at = text.indexOf('He aquí')
  return [text.slice(0, at).trim(), text.slice(at)]
})()

function JordanScene() {
  return (
    <svg
      className="block size-full"
      viewBox="0 0 1200 520"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="El río Jordán al amanecer: los cielos se abren y el Espíritu desciende como paloma."
    >
      <defs>
        <linearGradient id="jb-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#06091c" />
          <stop offset="0.45" stopColor="#1a2150" />
          <stop offset="0.75" stopColor="#6b4a6e" />
          <stop offset="1" stopColor="#d99a6c" />
        </linearGradient>
        <radialGradient id="jb-opening" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fffbe8" stopOpacity="1" />
          <stop offset="0.35" stopColor="#ffe8b0" stopOpacity="0.6" />
          <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="jb-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff6d8" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff6d8" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="jb-river" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3c58f" />
          <stop offset="0.35" stopColor="#7a6a8e" />
          <stop offset="1" stopColor="#1b2350" />
        </linearGradient>
        <filter id="jb-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id="jb-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="1200" height="520" fill="url(#jb-sky)" />
      {STARS.map((s, i) => (
        <circle
          key={i}
          className="animate-twinkle fill-[#f4f1ff] motion-reduce:animate-none"
          cx={s.x}
          cy={s.y}
          r={s.r * 0.7}
          style={{ animationDelay: `${s.delay}s` }}
        />
      ))}

      {/* The heavens opened */}
      <polygon points="560,40 640,40 760,400 440,400" fill="url(#jb-beam)" className="animate-glow" />
      <ellipse cx="600" cy="50" rx="190" ry="120" fill="url(#jb-opening)" />

      {/* Clouds */}
      <g fill="#2b2547" filter="url(#jb-blur)" opacity="0.95">
        {[...CLOUDS_LEFT, ...CLOUDS_RIGHT].map(([cx, cy, r]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />
        ))}
      </g>
      <g fill="none" stroke="#ffd9a0" strokeOpacity="0.35" strokeWidth="2" filter="url(#jb-blur)">
        <path d="M430 110 C470 90 500 110 520 95" />
        <path d="M770 115 C730 95 700 115 680 100" />
      </g>

      {/* The dove */}
      <g transform="translate(600 205)">
        <g className="animate-hover motion-reduce:animate-none" filter="url(#jb-glow)" fill="#fffdf5">
          {[1, -1].map((side) => (
            <g key={side} transform={`scale(${side} 1) translate(-6 -6)`} opacity="0.92">
              {DOVE_FEATHERS.map(([angle, len]) => (
                <ellipse key={angle} cx="0" cy={-len / 2} rx="9" ry={len / 2} transform={`rotate(${angle})`} />
              ))}
            </g>
          ))}
          <ellipse cx="0" cy="2" rx="11" ry="22" />
          <circle cx="0" cy="26" r="8.5" />
          <path d="M-3 33 L0 40 L3 33 Z" fill="#f1c46a" />
          <path d="M-12 -14 C-10 -30 -6 -40 0 -44 C6 -40 10 -30 12 -14 Z" />
        </g>
      </g>

      {/* Hills */}
      <path d="M0 360 C150 320 300 340 420 330 C520 322 560 350 600 352 C660 350 720 318 840 322 C960 326 1080 300 1200 330 L1200 520 L0 520 Z" fill="#2a2140" />
      <path d="M0 400 C180 370 360 395 520 385 C560 383 580 380 600 380 C640 380 700 392 820 388 C980 382 1100 372 1200 390 L1200 520 L0 520 Z" fill="#161a2c" />

      {/* The Jordan River */}
      <path
        d="M588 380 C566 405 650 420 625 442 C592 470 500 480 450 520 L880 520 C810 482 704 470 694 444 C684 420 646 402 614 380 Z"
        fill="url(#jb-river)"
      />
      <g stroke="#fff3cf" strokeLinecap="round" opacity="0.55">
        <path d="M598 392 L612 392" strokeWidth="1.5" />
        <path d="M630 430 L656 430" strokeWidth="2" />
        <path d="M590 462 L630 462" strokeWidth="2" />
        <path d="M660 478 L700 478" strokeWidth="2" />
        <path d="M570 500 L620 500" strokeWidth="2.5" />
      </g>

      {/* Reeds */}
      <g stroke="#0b0e1a" strokeWidth="3" strokeLinecap="round" fill="none">
        {REEDS.map(([x, h, lean]) => (
          <path key={x} d={`M${x} 520 Q${x + lean / 2} ${520 - h / 2} ${x + lean} ${520 - h}`} />
        ))}
      </g>
    </svg>
  )
}

export default function JohnTheBaptist() {
  return (
    <section id="john-the-baptist" aria-labelledby="john-the-baptist-title" className="relative bg-night">
      <SectionHeader
        id="john-the-baptist-title"
        numeral="III"
        title="Juan el Bautista"
        subtitle="Anuncia la llegada del Cordero de Dios"
        className="bg-[#06091c]"
      />
      <div className="relative -mt-px h-[clamp(300px,46vw,580px)] overflow-hidden">
        <JordanScene />
        <div className="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-[#06091c] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-night" />
      </div>

      <div className="mx-auto flex max-w-3xl flex-col gap-16 md:gap-24 px-4 pt-12 text-[clamp(1.15rem,2.2vw,1.35rem)] leading-relaxed">
        {/* The voice in the wilderness */}
        <div>
          <Reveal>
            <VerseHeading>Voz que clama en el desierto</VerseHeading>
          </Reveal>
          <ProphecyPair prophecy={[MALACHI_3_1, ISAIAH_40_3]} fulfillment={[MATTHEW_3_1_3]} />
        </div>

        {/* Baptizing in the Jordan */}
        <Reveal>
          <VerseHeading>Eran bautizados de él en el Jordán</VerseHeading>
          <Scripture passage={MATTHEW_3_4_6} />
        </Reveal>

        {/* The one who comes after */}
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-gold-300/20 bg-linear-to-br from-[#141a3d] to-[#0a0c1f] px-5 py-8 sm:p-10">
            <div className="pointer-events-none absolute -top-16 -left-16 size-56 rounded-full bg-gold-200/10 blur-3xl" />
            <VerseHeading>Este es el que ha de venir tras mí</VerseHeading>
            <Scripture passage={JOHN_1_26_27} className="text-center" />
          </div>
        </Reveal>

        {/* The baptism of Jesus */}
        <Reveal>
          <VerseHeading>Este es mi Hijo amado</VerseHeading>
          <Scripture passage={MATTHEW_3_13_17} />
        </Reveal>
      </div>

      {/* The proclamation: Behold the Lamb of God */}
      <Proclamation className="mt-20 md:mt-28" lead={LAMB_LEAD} quote={LAMB_QUOTE} cite={JOHN_1_29.ref} />

      <div className="mx-auto flex max-w-3xl flex-col gap-16 md:gap-24 px-4 pt-16 md:pt-24 pb-20 md:pb-32 text-[clamp(1.15rem,2.2vw,1.35rem)] leading-relaxed">
        {/* John's testimony */}
        <Reveal>
          <VerseHeading>Este es el Hijo de Dios</VerseHeading>
          <Scripture passage={JOHN_1_32_34} />
        </Reveal>

        {/* The first disciples follow */}
        <Reveal>
          <VerseHeading>Y siguieron á Jesús</VerseHeading>
          <Scripture passage={JOHN_1_35_37} />
        </Reveal>
      </div>
    </section>
  )
}
