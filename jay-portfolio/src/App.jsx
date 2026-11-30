import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import Navbar from './components/Navbar'
import { profile } from './data/portfolioData'

gsap.registerPlugin(ScrollTrigger)

const placeholderSections = [
  {
    id: 'about',
    index: '01',
    label: 'ABOUT & TECH STACK',
    note: 'Day 2–3: Intro narrative & 3-row tech stack marquee.',
  },
  {
    id: 'services',
    index: '02',
    label: 'SERVICES',
    note: 'Day 4: Interactive stone-panel (#d2cabf) accordion.',
  },
  {
    id: 'projects',
    index: '03',
    label: 'SELECTED PROJECTS',
    note: 'Day 5: Flagship AI & full-stack showcase with device mockups.',
  },
  {
    id: 'lab',
    index: '04',
    label: 'INTERACTIVE LAB',
    note: 'Day 6: HTML5 Canvas 2D Breakout mini-game.',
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

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#050505] text-white">
      <Navbar lenisRef={lenisRef} />

      <main className="pt-16">
        {/* Hero Placeholder (#home) with Typography & Metallic Gradient Preview */}
        <section
          id="home"
          className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between border-b border-[#1f1f1f] px-6 py-12 lg:px-10 lg:py-16"
        >
          <div className="mx-auto flex w-full max-w-7xl items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-[#8a8f98]">
            <span>{profile.location}</span>
            <span className="inline-flex items-center gap-2 text-white">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {profile.availability}
            </span>
          </div>

          <div className="mx-auto my-auto w-full max-w-7xl py-16">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-[#8a8f98]">
              DAY 1 SCAFFOLD &bull; DESIGN TOKENS &amp; SMOOTH SCROLL
            </p>
            <h1 className="font-sans text-5xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
              <span className="text-metallic block">{profile.rolePrefix}</span>
              <span className="font-serif text-6xl font-normal italic lowercase tracking-normal text-white sm:text-8xl lg:text-9xl">
                {profile.roleItalic}
              </span>
            </h1>
          </div>

          <div className="mx-auto flex w-full max-w-7xl items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-[#8a8f98]">
            <span>SCROLL TO EXPLORE</span>
            <span>{profile.name}</span>
          </div>
        </section>

        {/* Placeholder Sections for Days 2–6 */}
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
