import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Preloader from './components/Preloader'

gsap.registerPlugin(ScrollTrigger)

const placeholderSections = [
  {
    id: 'about',
    index: '01',
    label: 'ABOUT & TECH STACK',
    note: 'Day 3: Intro narrative & 3-row tech stack marquee.',
  },
  {
    id: 'services',
    index: '02',
    label: 'SERVICES',
    note: 'Day 3: Interactive stone-panel (#d2cabf) accordion.',
  },
  {
    id: 'projects',
    index: '03',
    label: 'SELECTED PROJECTS',
    note: 'Day 4: Flagship AI & full-stack showcase with device mockups.',
  },
  {
    id: 'lab',
    index: '04',
    label: 'INTERACTIVE LAB',
    note: 'Day 5–6: HTML5 Canvas 2D Breakout mini-game.',
  },
  {
    id: 'contact',
    index: '05',
    label: 'CONTACT',
    note: 'Day 6: Ambient canvas smoke & direct links.',
  },
]

export default function App() {
  const lenisRef = useRef(null)
  const [preloaderDone, setPreloaderDone] = useState(false)

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true)
  }, [])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefersReducedMotion) {
      return undefined
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenisRef.current = lenis
    lenis.stop()
    lenis.on('scroll', ScrollTrigger.update)

    const updateLenis = (time) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(updateLenis)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(updateLenis)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    if (preloaderDone && lenisRef.current) {
      lenisRef.current.start()
      ScrollTrigger.refresh()
    }
  }, [preloaderDone])

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#050505] text-white">
      <Preloader onComplete={handlePreloaderComplete} />
      <Navbar lenisRef={lenisRef} />

      <main>
        <Hero lenisRef={lenisRef} isReady={preloaderDone} />

        {/* Placeholder Sections for Days 3–6 */}
        {placeholderSections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="flex min-h-screen flex-col justify-center border-b border-[#1f1f1f] px-6 py-20 lg:px-10"
          >
            <div className="mx-auto w-full max-w-7xl rounded-2xl border border-[#1f1f1f] bg-[#0f0f0f] p-8 sm:p-12">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#8a8f98]">
                {section.index} / {section.id.toUpperCase()}
              </span>
              <h2 className="text-metallic mt-4 font-sans text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
                {section.label}
              </h2>
              <p className="mt-4 max-w-xl font-mono text-xs tracking-wider text-[#8a8f98] sm:text-sm">
                {section.note}
              </p>
            </div>
          </section>
        ))}
      </main>
    </div>
  )
}
