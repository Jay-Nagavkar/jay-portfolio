import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const JAY_LETTERS = ['J', 'A', 'Y']
const PORTFOLIO_LETTERS = ['P', 'O', 'R', 'T', 'F', 'O', 'L', 'I', 'O']

export default function Preloader({ onComplete }) {
  const [isVisible, setIsVisible] = useState(true)
  const overlayRef = useRef(null)
  const backdropRef = useRef(null)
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
      const jayChars = jayRef.current?.querySelectorAll('.preloader-jay-char')
      const portfolioChars =
        portfolioRef.current?.querySelectorAll('.preloader-port-char')

      gsap.set(dotRef.current, { y: -260, scaleX: 0.85, scaleY: 1.15, opacity: 0 })
      gsap.set(barRef.current, {
        scaleY: 0,
        opacity: 0,
        rotation: 0,
        transformOrigin: 'bottom center',
      })
      gsap.set(jayChars, { y: 44, opacity: 0, rotation: -10, scale: 0.9 })
      gsap.set(portfolioChars, { y: 24, opacity: 0, scale: 0.92 })

      const tl = gsap.timeline({
        onComplete: finish,
      })

      // 1. Large 44px white ball drops from top with squash-and-stretch bounce at center
      tl.to(dotRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.42,
        ease: 'power2.in',
      })
        .to(dotRef.current, {
          scaleX: 1.24,
          scaleY: 0.76,
          duration: 0.09,
          ease: 'power2.out',
        })
        .to(dotRef.current, {
          y: -36,
          scaleX: 0.92,
          scaleY: 1.08,
          duration: 0.16,
          ease: 'power2.out',
        })
        .to(dotRef.current, {
          y: 0,
          scaleX: 1,
          scaleY: 1,
          duration: 0.18,
          ease: 'bounce.out',
        })
        // 2. Chunky metallic exclamation bar (38x120) springs up above the ball
        .to(
          barRef.current,
          {
            scaleY: 1,
            opacity: 1,
            duration: 0.28,
            ease: 'back.out(1.7)',
          },
          '-=0.04'
        )
        // 3. Bar tilts left (-35deg) to kinetically launch JAY letters into place
        .to(barRef.current, {
          rotation: -35,
          duration: 0.22,
          ease: 'power2.inOut',
        })
        .to(
          markRef.current,
          {
            x: -60,
            opacity: 0,
            scale: 0.8,
            duration: 0.24,
            ease: 'power2.in',
          },
          '-=0.05'
        )
        .to(
          jayChars,
          {
            y: 0,
            opacity: 1,
            rotation: 0,
            scale: 1,
            duration: 0.36,
            stagger: 0.06,
            ease: 'back.out(1.6)',
          },
          '-=0.18'
        )
        // 4. Left-to-right character-by-character morph (JAY -> PORTFOLIO)
        .to(jayChars, {
          y: -32,
          opacity: 0,
          scale: 0.88,
          duration: 0.22,
          stagger: 0.045,
          ease: 'power2.in',
          delay: 0.24,
        })
        .to(
          portfolioChars,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.3,
            stagger: 0.035,
            ease: 'power3.out',
          },
          '-=0.18'
        )
        // 5. Glide PORTFOLIO downward toward Hero resting position & fade backdrop
        .to(portfolioRef.current, {
          y: '24vh',
          duration: 0.62,
          ease: 'power3.inOut',
          delay: 0.2,
        })
        .to(
          backdropRef.current,
          {
            opacity: 0,
            duration: 0.52,
            ease: 'power2.out',
          },
          '-=0.5'
        )
        .to(
          portfolioRef.current,
          {
            opacity: 0,
            duration: 0.16,
            ease: 'power1.out',
          },
          '-=0.12'
        )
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
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
    >
      {/* Fading dark backdrop */}
      <div
        ref={backdropRef}
        className="absolute inset-0 bg-[#050505]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 30%, rgba(5,5,5,0) 65%)',
        }}
      />

      <div className="relative flex w-full items-center justify-center px-4">
        {/* Bold, chunky kinetic exclamation mark (!) */}
        <div
          ref={markRef}
          className="absolute flex flex-col items-center justify-center gap-5"
        >
          <div
            ref={barRef}
            className="h-[120px] w-[38px] rounded-2xl"
            style={{
              background:
                'linear-gradient(180deg, #ffffff 0%, #c8cfd8 55%, #5b6472 100%)',
            }}
          />
          <div
            ref={dotRef}
            className="h-11 w-11 rounded-full bg-white shadow-[0_0_28px_rgba(255,255,255,0.6)]"
          />
        </div>

        {/* Hero-scale JAY */}
        <div
          ref={jayRef}
          className="absolute flex items-center justify-center gap-1 sm:gap-2"
        >
          {JAY_LETTERS.map((char, idx) => (
            <span
              key={`jay-${idx}`}
              className="preloader-jay-char text-metallic font-display font-black uppercase tracking-tighter leading-[0.88]"
              style={{ fontSize: 'clamp(4.5rem, 15vw, 14rem)' }}
            >
              {char}
            </span>
          ))}
        </div>

        {/* Hero-scale PORTFOLIO */}
        <div
          ref={portfolioRef}
          className="flex items-center justify-center text-center"
        >
          {PORTFOLIO_LETTERS.map((char, idx) => (
            <span
              key={`port-${idx}`}
              className="preloader-port-char text-metallic inline-block font-display font-black uppercase tracking-tighter leading-[0.88]"
              style={{ fontSize: 'clamp(4.5rem, 15vw, 14rem)' }}
            >
              {char}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
