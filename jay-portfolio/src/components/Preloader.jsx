import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const JAY_LETTERS = ['J', 'A', 'Y']
const PORTFOLIO_LETTERS = ['P', 'O', 'R', 'T', 'F', 'O', 'L', 'I', 'O']

export default function Preloader({ onComplete }) {
  const [isVisible, setIsVisible] = useState(true)
  const overlayRef = useRef(null)
  const dotRef = useRef(null)
  const barRef = useRef(null)
  const markRef = useRef(null)
  const jayRef = useRef(null)
  const portfolioRef = useRef(null)
  const completedRef = useRef(false)

  useEffect(() => {
    const finish = () => {
      if (completedRef.current) return
      completedRef.current = true
      document.documentElement.style.overflow = ''
      setIsVisible(false)
      onComplete?.()
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefersReducedMotion) {
      finish()
      return undefined
    }

    document.documentElement.style.overflow = 'hidden'

    const ctx = gsap.context(() => {
      const jayChars = jayRef.current?.querySelectorAll('.preloader-char')
      const portfolioChars =
        portfolioRef.current?.querySelectorAll('.preloader-char')

      gsap.set(dotRef.current, { scale: 0, opacity: 0, y: 0 })
      gsap.set(barRef.current, { scaleY: 0, opacity: 0, transformOrigin: 'bottom center' })
      gsap.set(jayChars, { y: 36, opacity: 0, rotateX: -35 })
      gsap.set(portfolioChars, { y: 32, opacity: 0, scale: 0.92 })

      const tl = gsap.timeline({
        onComplete: finish,
      })

      // 1. Crisp white dot pops into the center
      tl.to(dotRef.current, {
        scale: 1,
        opacity: 1,
        duration: 0.28,
        ease: 'back.out(2.2)',
      })
        // 2. Metallic vertical bar springs up above the dot (!)
        .to(
          barRef.current,
          {
            scaleY: 1,
            opacity: 1,
            duration: 0.3,
            ease: 'back.out(1.8)',
          },
          '-=0.05'
        )
        // 3. Dot bounces & exclamation mark clears as "JAY" springs in
        .to(dotRef.current, {
          y: -14,
          duration: 0.16,
          ease: 'power2.out',
        })
        .to(dotRef.current, {
          y: 0,
          duration: 0.18,
          ease: 'bounce.out',
        })
        .to(
          markRef.current,
          {
            scale: 0.7,
            opacity: 0,
            duration: 0.22,
            ease: 'power2.in',
          },
          '-=0.08'
        )
        .to(
          jayChars,
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.35,
            stagger: 0.06,
            ease: 'back.out(1.6)',
          },
          '-=0.1'
        )
        // Brief pause on JAY, then cross-morph into PORTFOLIO
        .to(jayChars, {
          y: -28,
          opacity: 0,
          duration: 0.25,
          stagger: 0.03,
          ease: 'power2.in',
          delay: 0.32,
        })
        .to(
          portfolioChars,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.36,
            stagger: 0.03,
            ease: 'power3.out',
          },
          '-=0.14'
        )
        // 4. Slide overlay up to reveal Hero
        .to(overlayRef.current, {
          yPercent: -100,
          duration: 0.7,
          ease: 'power3.inOut',
          delay: 0.22,
        })
    }, overlayRef)

    return () => {
      document.documentElement.style.overflow = ''
      ctx.revert()
    }
  }, [onComplete])

  if (!isVisible) return null

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#050505]"
    >
      {/* Subtle centered radial spotlight */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 30%, rgba(5,5,5,0) 65%)',
        }}
      />

      <div className="relative flex h-32 w-full items-center justify-center px-6">
        {/* Kinetic exclamation mark (!): bar + bouncing dot */}
        <div
          ref={markRef}
          className="absolute flex flex-col items-center justify-center gap-2.5"
        >
          <div
            ref={barRef}
            className="h-12 w-2.5 rounded-full"
            style={{
              background:
                'linear-gradient(180deg, #ffffff 0%, #c8cfd8 55%, #5b6472 100%)',
            }}
          />
          <div
            ref={dotRef}
            className="h-3 w-3 rounded-full bg-white shadow-[0_0_16px_rgba(255,255,255,0.65)]"
          />
        </div>

        {/* JAY wordmark */}
        <div
          ref={jayRef}
          className="absolute flex items-center justify-center gap-1.5 sm:gap-2"
        >
          {JAY_LETTERS.map((char, idx) => (
            <span
              key={`jay-${idx}`}
              className="preloader-char text-metallic font-sans text-5xl font-extrabold uppercase tracking-tighter sm:text-7xl"
            >
              {char}
            </span>
          ))}
        </div>

        {/* PORTFOLIO wordmark */}
        <div
          ref={portfolioRef}
          className="absolute flex items-center justify-center gap-0.5 sm:gap-1"
        >
          {PORTFOLIO_LETTERS.map((char, idx) => (
            <span
              key={`port-${idx}`}
              className="preloader-char text-metallic font-sans text-4xl font-extrabold uppercase tracking-tighter sm:text-6xl md:text-7xl"
            >
              {char}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
