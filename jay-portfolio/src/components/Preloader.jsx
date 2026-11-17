import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const JAY_LETTERS = [
  { char: 'J', rot: -12 },
  { char: 'A', rot: 9 },
  { char: 'Y', rot: -10 },
]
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

      gsap.set(dotRef.current, { scale: 0, opacity: 0, y: 0 })
      gsap.set(barRef.current, {
        scaleY: 0,
        opacity: 0,
        transformOrigin: 'bottom center',
      })

      jayChars?.forEach((el, idx) => {
        gsap.set(el, {
          y: 50,
          opacity: 0,
          rotation: JAY_LETTERS[idx]?.rot || 0,
        })
      })

      gsap.set(portfolioChars, {
        y: 36,
        opacity: 0,
        scale: 0.94,
      })

      const tl = gsap.timeline({
        onComplete: finish,
      })

      // 1. White dot pops in center → metallic exclamation bar springs up
      tl.to(dotRef.current, {
        scale: 1,
        opacity: 1,
        duration: 0.26,
        ease: 'back.out(2.2)',
      })
        .to(
          barRef.current,
          {
            scaleY: 1,
            opacity: 1,
            duration: 0.28,
            ease: 'back.out(1.8)',
          },
          '-=0.04'
        )
        // 2. Kinetic tilted bounce builds "JAY"
        .to(dotRef.current, {
          y: -16,
          duration: 0.14,
          ease: 'power2.out',
        })
        .to(dotRef.current, {
          y: 0,
          duration: 0.16,
          ease: 'bounce.out',
        })
        .to(
          markRef.current,
          {
            scale: 0.72,
            opacity: 0,
            duration: 0.2,
            ease: 'power2.in',
          },
          '-=0.06'
        )
        .to(
          jayChars,
          {
            y: 0,
            opacity: 1,
            rotation: 0,
            duration: 0.42,
            stagger: 0.065,
            ease: 'back.out(1.7)',
          },
          '-=0.08'
        )
        // 3. Cross-morph into full hero-width "PORTFOLIO"
        .to(jayChars, {
          y: -36,
          opacity: 0,
          duration: 0.24,
          stagger: 0.03,
          ease: 'power2.in',
          delay: 0.28,
        })
        .to(
          portfolioChars,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.38,
            stagger: 0.025,
            ease: 'power3.out',
          },
          '-=0.12'
        )
        // 4. Glide PORTFOLIO downward toward Hero lower-third while fading backdrop
        .to(
          portfolioRef.current,
          {
            y: '24vh',
            duration: 0.65,
            ease: 'power3.inOut',
            delay: 0.22,
          }
        )
        .to(
          backdropRef.current,
          {
            opacity: 0,
            duration: 0.55,
            ease: 'power2.out',
          },
          '-=0.52'
        )
        .to(
          portfolioRef.current,
          {
            opacity: 0,
            duration: 0.18,
            ease: 'power1.out',
          },
          '-=0.14'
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
        {/* Kinetic exclamation mark (!) */}
        <div
          ref={markRef}
          className="absolute flex flex-col items-center justify-center gap-3"
        >
          <div
            ref={barRef}
            className="h-14 w-3 rounded-full"
            style={{
              background:
                'linear-gradient(180deg, #ffffff 0%, #c8cfd8 55%, #5b6472 100%)',
            }}
          />
          <div
            ref={dotRef}
            className="h-3.5 w-3.5 rounded-full bg-white shadow-[0_0_18px_rgba(255,255,255,0.7)]"
          />
        </div>

        {/* Hero-scale JAY */}
        <div
          ref={jayRef}
          className="absolute flex items-center justify-center gap-1 sm:gap-2"
        >
          {JAY_LETTERS.map((item, idx) => (
            <span
              key={`jay-${idx}`}
              className="preloader-jay-char text-metallic font-sans font-extrabold uppercase tracking-tighter leading-[0.88]"
              style={{ fontSize: 'clamp(4.5rem, 15vw, 14rem)' }}
            >
              {item.char}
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
              className="preloader-port-char text-metallic inline-block font-sans font-extrabold uppercase tracking-tighter leading-[0.88]"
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
