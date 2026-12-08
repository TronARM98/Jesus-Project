import { useRef } from 'react'
import Footer from './components/Footer'
import TombIntro from './components/TombIntro'
import Ascension from './sections/Ascension'
import BirthProphecy from './sections/BirthProphecy'
import Childhood from './sections/Childhood'
import JohnTheBaptist from './sections/JohnTheBaptist'
import Ministry from './sections/Ministry'
import Passion from './sections/Passion'
import Resurrection from './sections/Resurrection'

function App() {
  const mainRef = useRef<HTMLElement>(null)

  return (
    <>
      <TombIntro onEnter={() => mainRef.current?.scrollIntoView({ behavior: 'smooth' })} />

      <main ref={mainRef}>
        <section
          id="home"
          className="flex min-h-[80svh] flex-col items-center justify-center px-4 py-16 text-center [background:radial-gradient(ellipse_at_top,#1a1430_0%,var(--color-night)_70%)]"
        >
          <blockquote className="m-0 max-w-[36ch] text-[clamp(1.4rem,3.5vw,2.2rem)] leading-snug italic">
            «Jesús le dice: Yo soy el camino, y la verdad, y la vida: nadie viene al Padre, sino por mí.»
            <cite className="mt-3 block font-display text-[0.55em] tracking-[0.25em] text-gold-300 not-italic">
              Juan 14:6
            </cite>
          </blockquote>
        </section>

        <BirthProphecy />
        <Childhood />
        <JohnTheBaptist />
        <Ministry />
        <Passion />
        <Resurrection />
        <Ascension />
      </main>

      <Footer />
    </>
  )
}

export default App
