import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import BreakoutGame from './components/BreakoutGame'
import CommandPalette from './components/CommandPalette'
import ContactSection from './components/ContactSection'
import CustomCursor from './components/CustomCursor'
import Hero from './components/Hero'
import IntroSection from './components/IntroSection'
import LabShelf from './components/LabShelf'
import Navbar from './components/Navbar'
import Preloader from './components/Preloader'
import ProjectsSection from './components/ProjectsSection'
import ServicesAccordion from './components/ServicesAccordion'
import TechMarquee from './components/TechMarquee'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const lenisRef = useRef(null)
  const [preloaderDone, setPreloaderDone] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)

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

  useEffect(() => {
    let mounted = true
    document.fonts?.ready.then(() => {
      if (mounted) {
        ScrollTrigger.refresh()
      }
    })
    return () => {
      mounted = false
    }
  }, [])

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#050505] text-white">
      <CustomCursor />
      <Preloader onComplete={handlePreloaderComplete} />
      <Navbar lenisRef={lenisRef} onOpenPalette={() => setPaletteOpen(true)} />
      <CommandPalette
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        lenisRef={lenisRef}
      />

      <main>
        <Hero lenisRef={lenisRef} isReady={preloaderDone} />
        <IntroSection />
        <TechMarquee />
        <ServicesAccordion lenisRef={lenisRef} />
        <ProjectsSection />
        <LabShelf />
        <BreakoutGame />
        <ContactSection lenisRef={lenisRef} />
      </main>
    </div>
  )
}
