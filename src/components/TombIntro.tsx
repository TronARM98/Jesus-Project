import { useEffect, useState } from 'react'
import { makeStars } from '../lib/stars'

const STARS = makeStars(7, 110, 1600, 420)

const RAYS = Array.from({ length: 18 }, (_, i) => i * 20)

// Total length of the sequence before the button appears (ms).
const SEQUENCE_MS = 9000

// One-shot animations: when the intro is skipped (or reduced motion is on) they jump to their final state.
const ONCE =
  'in-data-done:[animation-duration:1ms]! in-data-done:[animation-delay:0s]! ' +
  'motion-reduce:[animation-duration:1ms]! motion-reduce:[animation-delay:0s]!'

// In SVG, CSS transforms must rotate/scale around the shape's own center.
const SVG_CENTER = 'transform-fill origin-center'

const ENTRANCE = 'M678 765 L678 565 A122 122 0 0 1 922 565 L922 765 Z'

type Props = { onEnter: () => void }

export default function TombIntro({ onEnter }: Props) {
  const [done, setDone] = useState(false)

  useEffect(() => {
    const t = window.setTimeout(() => setDone(true), SEQUENCE_MS)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <section
      id="top"
      data-done={done || undefined}
      aria-label="Introducción"
      className="relative isolate h-svh min-h-[520px] overflow-hidden bg-[#03050d]"
    >
      <div className={`absolute inset-0 animate-quake ${ONCE}`}>
        <svg
          className="block size-full"
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMax slice"
          role="img"
          aria-label="El sepulcro vacío al amanecer: la piedra ha sido removida y una luz sale de su interior."
        >
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#03050d" />
              <stop offset="0.55" stopColor="#0c1230" />
              <stop offset="0.8" stopColor="#2a1f3f" />
              <stop offset="1" stopColor="#5a3a3a" />
            </linearGradient>

            <radialGradient id="dawn" cx="0.5" cy="1" r="0.7">
              <stop offset="0" stopColor="#ffcf8a" stopOpacity="0.55" />
              <stop offset="0.5" stopColor="#c96f5a" stopOpacity="0.15" />
              <stop offset="1" stopColor="#000" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="cliff" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3a332d" />
              <stop offset="1" stopColor="#14110e" />
            </linearGradient>

            <radialGradient id="stoneFill" cx="0.38" cy="0.32" r="0.75">
              <stop offset="0" stopColor="#7d7369" />
              <stop offset="0.55" stopColor="#4a423b" />
              <stop offset="1" stopColor="#1f1b17" />
            </radialGradient>

            <radialGradient id="tombLight" cx="0.5" cy="0.6" r="0.65">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.35" stopColor="#fff3cf" />
              <stop offset="0.75" stopColor="#ffc96b" />
              <stop offset="1" stopColor="#c27a2c" />
            </radialGradient>

            <radialGradient id="burst" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#fffbe8" stopOpacity="1" />
              <stop offset="0.3" stopColor="#ffe3a1" stopOpacity="0.55" />
              <stop offset="1" stopColor="#ffb85c" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="ray" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor="#fff6d8" stopOpacity="0.4" />
              <stop offset="1" stopColor="#fff6d8" stopOpacity="0" />
            </linearGradient>

            <filter id="rock" x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="noise" />
              <feDiffuseLighting in="noise" lightingColor="#b9a996" surfaceScale="1.6" result="lit">
                <feDistantLight azimuth="235" elevation="55" />
              </feDiffuseLighting>
              <feComposite in="lit" in2="SourceGraphic" operator="in" result="tex" />
              <feBlend in="tex" in2="SourceGraphic" mode="multiply" />
            </filter>

            <filter id="soft" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="22" />
            </filter>
          </defs>

          {/* Sky */}
          <rect width="1600" height="900" fill="url(#sky)" />
          <rect className={`animate-dawn ${ONCE}`} width="1600" height="900" fill="url(#dawn)" />

          <g className={`animate-stars ${ONCE}`}>
            {STARS.map((s, i) => (
              <circle
                key={i}
                className="animate-twinkle fill-[#f4f1ff] motion-reduce:animate-none"
                cx={s.x}
                cy={s.y}
                r={s.r}
                style={{ animationDelay: `${s.delay}s` }}
              />
            ))}
          </g>

          {/* Distant hills */}
          <path
            d="M0 640 C180 590 330 610 470 580 C620 548 720 600 860 585 C1020 566 1150 540 1300 572 C1420 598 1520 590 1600 600 L1600 900 L0 900 Z"
            fill="#0b0c18"
          />

          {/* Glow behind the stone (leaks around its edges) */}
          <circle
            className={`animate-halo ${SVG_CENTER} ${ONCE}`}
            cx="800"
            cy="610"
            r="190"
            fill="#ffd27a"
            filter="url(#soft)"
          />

          {/* Tomb rock face */}
          <g filter="url(#rock)">
            <path
              d="M0 900 L0 650 C200 610 300 520 420 425 C520 340 650 296 800 290 C960 296 1100 340 1200 425 C1300 515 1420 610 1600 640 L1600 900 Z"
              fill="url(#cliff)"
            />
          </g>

          {/* Tomb entrance: darkness and inner light */}
          <path d={ENTRANCE} fill="#050403" />
          <path className={`animate-tomb-light ${ONCE}`} d={ENTRANCE} fill="url(#tombLight)" />
          <path d={ENTRANCE.replace(' Z', '')} fill="none" stroke="#0d0b09" strokeWidth="10" />

          {/* Ground and the stone's groove */}
          <path d="M0 900 L0 772 C400 752 1200 752 1600 772 L1600 900 Z" fill="#14110d" />
          <rect x="610" y="762" width="740" height="22" rx="8" fill="#0a0806" />

          {/* Light burst and rays (behind the stone) */}
          <circle
            className={`animate-burst mix-blend-screen ${SVG_CENTER} ${ONCE}`}
            cx="800"
            cy="620"
            r="520"
            fill="url(#burst)"
          />
          <g className={`animate-rays-in mix-blend-screen ${ONCE}`} transform="translate(800 640)">
            <g className={`animate-spin-slow motion-reduce:animate-none ${SVG_CENTER}`}>
              {RAYS.map((deg) => (
                <polygon key={deg} points="0,0 -16,-1300 16,-1300" fill="url(#ray)" transform={`rotate(${deg})`} />
              ))}
            </g>
          </g>

          {/* The stone */}
          <g className={`animate-roll ${SVG_CENTER} ${ONCE}`}>
            <g filter="url(#rock)">
              <circle cx="800" cy="610" r="172" fill="url(#stoneFill)" />
            </g>
            <circle cx="800" cy="610" r="150" fill="none" stroke="#2a2420" strokeWidth="5" opacity="0.7" />
            <circle cx="800" cy="610" r="171" fill="none" stroke="#8f8378" strokeWidth="2" opacity="0.35" />
            <path
              d="M760 490 L782 540 L770 575 M842 650 L868 700 L860 735 M700 640 L735 655"
              fill="none"
              stroke="#1d1915"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.8"
            />
          </g>

          {/* Light veil that washes the scene out at the climax */}
          <rect
            className={`pointer-events-none animate-flash ${ONCE}`}
            width="1600"
            height="900"
            fill="#fff8e6"
          />
        </svg>
      </div>

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center px-4 pt-[clamp(16px,4.5vh,64px)] text-center text-[#fdf6e3]">
        <h1
          className={`m-0 animate-title font-display text-[clamp(3rem,min(16vw,16vh),10rem)] leading-none font-semibold tracking-[0.12em] [text-shadow:0_0_30px_rgb(255_214_140/0.75),0_0_80px_rgb(255_190_100/0.45)] ${ONCE}`}
        >
          Jesús
        </h1>
        <p
          className={`mt-[1vh] animate-subtitle font-display text-[clamp(0.85rem,min(3.2vw,3.4vh),1.7rem)] tracking-[0.32em] text-gold-200 uppercase [text-shadow:0_0_18px_rgb(0_0_0/0.8)] ${ONCE}`}
        >
          Camino, Verdad y Vida
        </p>
        <blockquote
          className={`mt-[2vh] max-w-[44ch] animate-verse font-serif text-[clamp(0.95rem,min(2.6vw,2.7vh),1.35rem)] leading-snug text-parchment italic [text-shadow:0_0_14px_rgb(0_0_0/0.9)] ${ONCE}`}
        >
          No está aquí; porque ha resucitado, como dijo. Venid, ved el lugar donde fué puesto el Señor.
          <cite className="mt-1 block text-[0.85em] tracking-[0.15em] text-gold-300 not-italic">
            Mateo 28:6
          </cite>
        </blockquote>
        <button
          type="button"
          onClick={onEnter}
          className={`pointer-events-auto absolute bottom-[max(2rem,7vh)] left-1/2 -translate-x-1/2 animate-enter cursor-pointer rounded-full bg-linear-to-b from-gold-100 to-gold-400 px-10 py-3 font-display text-base tracking-[0.3em] text-[#2a1d08] uppercase shadow-[0_0_30px_rgb(255_210_120/0.55)] transition hover:shadow-[0_0_45px_rgb(255_210_120/0.8)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${ONCE}`}
        >
          Entrar
        </button>
      </div>

      {!done && (
        <button
          type="button"
          onClick={() => setDone(true)}
          className="absolute top-4 right-4 cursor-pointer rounded-full border border-white/25 bg-black/35 px-4 py-1.5 font-serif text-sm tracking-widest text-white/70 transition hover:border-white/60 hover:text-white"
        >
          Saltar intro
        </button>
      )}
    </section>
  )
}
