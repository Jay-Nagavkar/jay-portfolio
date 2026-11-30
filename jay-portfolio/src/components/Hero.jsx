import { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile } from '../data/portfolioData'
import { playShockwave } from '../utils/soundEngine'

gsap.registerPlugin(ScrollTrigger)

const REPEL_RADIUS = 90
const REPEL_STRENGTH = 6.5
const SPRING_STIFFNESS = 0.068
const DAMPING = 0.84
const AMBIENT_COUNT = 60

function drawFallbackPortrait(offCtx, size) {
  offCtx.clearRect(0, 0, size, size)

  const cx = size * 0.5
  const headY = size * 0.36
  const headRx = size * 0.165
  const headRy = size * 0.205

  // Soft outer rim light
  const rimGrad = offCtx.createRadialGradient(
    cx,
    size * 0.42,
    size * 0.05,
    cx,
    size * 0.45,
    size * 0.44
  )
  rimGrad.addColorStop(0, 'rgba(255,255,255,0.22)')
  rimGrad.addColorStop(0.65, 'rgba(180,190,205,0.08)')
  rimGrad.addColorStop(1, 'rgba(0,0,0,0)')
  offCtx.fillStyle = rimGrad
  offCtx.beginPath()
  offCtx.arc(cx, size * 0.45, size * 0.44, 0, Math.PI * 2)
  offCtx.fill()

  // Shoulders / Bust
  const shoulderGrad = offCtx.createLinearGradient(
    cx - size * 0.3,
    size * 0.58,
    cx + size * 0.3,
    size * 0.94
  )
  shoulderGrad.addColorStop(0, '#c8cfd8')
  shoulderGrad.addColorStop(0.45, '#7a828e')
  shoulderGrad.addColorStop(1, '#262930')
  offCtx.fillStyle = shoulderGrad
  offCtx.beginPath()
  offCtx.moveTo(cx - size * 0.36, size * 0.94)
  offCtx.quadraticCurveTo(
    cx - size * 0.32,
    size * 0.64,
    cx - size * 0.09,
    size * 0.6
  )
  offCtx.lineTo(cx + size * 0.09, size * 0.6)
  offCtx.quadraticCurveTo(
    cx + size * 0.32,
    size * 0.64,
    cx + size * 0.36,
    size * 0.94
  )
  offCtx.closePath()
  offCtx.fill()

  // Collar / Lapel highlight lines
  offCtx.strokeStyle = 'rgba(255,255,255,0.6)'
  offCtx.lineWidth = Math.max(2, size * 0.008)
  offCtx.beginPath()
  offCtx.moveTo(cx - size * 0.1, size * 0.61)
  offCtx.lineTo(cx, size * 0.77)
  offCtx.lineTo(cx + size * 0.1, size * 0.61)
  offCtx.stroke()

  // Neck
  const neckGrad = offCtx.createLinearGradient(
    cx - size * 0.07,
    size * 0.5,
    cx + size * 0.07,
    size * 0.62
  )
  neckGrad.addColorStop(0, '#a8b0bc')
  neckGrad.addColorStop(1, '#5b6472')
  offCtx.fillStyle = neckGrad
  offCtx.fillRect(cx - size * 0.065, size * 0.5, size * 0.13, size * 0.13)

  // Head silhouette with directional studio lighting
  const headGrad = offCtx.createRadialGradient(
    cx - headRx * 0.35,
    headY - headRy * 0.3,
    headRx * 0.15,
    cx,
    headY,
    headRy * 1.15
  )
  headGrad.addColorStop(0, '#ffffff')
  headGrad.addColorStop(0.55, '#b8c0cc')
  headGrad.addColorStop(0.88, '#4a505c')
  headGrad.addColorStop(1, '#1a1d24')

  offCtx.fillStyle = headGrad
  offCtx.beginPath()
  offCtx.ellipse(cx, headY, headRx, headRy, 0, 0, Math.PI * 2)
  offCtx.fill()

  // Hair crown
  offCtx.fillStyle = '#2d323b'
  offCtx.beginPath()
  offCtx.ellipse(
    cx,
    headY - headRy * 0.62,
    headRx * 0.98,
    headRy * 0.48,
    0,
    Math.PI,
    Math.PI * 2
  )
  offCtx.fill()

  // Subtle brow & cheekbone highlights for halftone depth
  offCtx.fillStyle = 'rgba(255,255,255,0.55)'
  offCtx.beginPath()
  offCtx.ellipse(
    cx - headRx * 0.34,
    headY - headRy * 0.08,
    headRx * 0.22,
    headRy * 0.06,
    -0.1,
    0,
    Math.PI * 2
  )
  offCtx.ellipse(
    cx + headRx * 0.28,
    headY - headRy * 0.08,
    headRx * 0.18,
    headRy * 0.05,
    0.1,
    0,
    Math.PI * 2
  )
  offCtx.fill()
}

export default function Hero({ lenisRef, isReady }) {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const contentRef = useRef(null)
  const isReadyRef = useRef(Boolean(isReady))
  const readyTimestampRef = useRef(null)
  const scrollProgressRef = useRef(0)

  useEffect(() => {
    isReadyRef.current = Boolean(isReady)
    if (isReady && readyTimestampRef.current === null) {
      readyTimestampRef.current = performance.now()
    }
  }, [isReady])

  useEffect(() => {
    if (!isReady || !contentRef.current) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [isReady])

  // Track Hero scroll progress (0 -> 1) for stardust dispersion
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (prefersReducedMotion) return undefined

    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress
      },
    })

    return () => st.kill()
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    const canvas = canvasRef.current
    if (!section || !canvas) return

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    let particles = []
    let ambientDots = []
    let width = 0
    let height = 0
    let dpr = 1
    let rafId = null
    let isInView = true
    let portraitImg = null
    let usingFallback = false
    let disposed = false

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    }
    const shockwaves = []

    const buildParticles = () => {
      const rect = canvas.getBoundingClientRect()
      width = Math.max(1, Math.floor(rect.width))
      height = Math.max(1, Math.floor(rect.height))
      dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const isMobile = width < 768
      const step = isMobile ? 5 : 3
      const offSize = Math.min(width * 0.86, height * 0.86, 540)
      const sampleSize = Math.max(160, Math.floor(offSize))

      const offCanvas = document.createElement('canvas')
      offCanvas.width = sampleSize
      offCanvas.height = sampleSize
      const offCtx = offCanvas.getContext('2d', { willReadFrequently: true })
      if (!offCtx) return

      if (!usingFallback && portraitImg && portraitImg.naturalWidth > 0) {
        const aspect = portraitImg.naturalWidth / portraitImg.naturalHeight
        let drawW = sampleSize
        let drawH = sampleSize
        let offsetX = 0
        let offsetY = 0
        if (aspect > 1) {
          drawH = sampleSize / aspect
          offsetY = (sampleSize - drawH) * 0.5
        } else {
          drawW = sampleSize * aspect
          offsetX = (sampleSize - drawW) * 0.5
        }
        offCtx.drawImage(portraitImg, offsetX, offsetY, drawW, drawH)
      } else {
        drawFallbackPortrait(offCtx, sampleSize)
      }

      const imageData = offCtx.getImageData(0, 0, sampleSize, sampleSize).data
      const originX = (width - sampleSize) * 0.5
      const originY = Math.max(16, (height - sampleSize) * 0.42)

      const nextParticles = []
      const readyNow = isReadyRef.current

      for (let y = 0; y < sampleSize; y += step) {
        for (let x = 0; x < sampleSize; x += step) {
          const idx = (y * sampleSize + x) * 4
          const r = imageData[idx]
          const g = imageData[idx + 1]
          const b = imageData[idx + 2]
          const a = imageData[idx + 3]

          if (a < 28) continue

          const brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255
          const alphaNorm = a / 255
          const intensity = brightness * alphaNorm

          if (intensity < 0.08) continue

          // Organic stippled grain jitter (±step * 0.45)
          const jitterX = (Math.random() - 0.5) * step * 0.9
          const jitterY = (Math.random() - 0.5) * step * 0.9
          const ox = originX + x + jitterX
          const oy = originY + y + jitterY

          // Randomized radius 0.7px to 2.1px scaled by brightness
          const radius =
            0.7 + Math.min(1, intensity * (0.75 + Math.random() * 0.5)) * 1.4
          const shade = Math.round(135 + intensity * 120)
          const bottomRatio = y / sampleSize
          const edgeFade =
            bottomRatio > 0.82
              ? Math.max(0, 1 - (bottomRatio - 0.82) / 0.18)
              : 1
          const targetAlpha = Math.min(0.95, 0.25 + intensity * 0.72) * edgeFade

          if (targetAlpha < 0.02) continue

          // Wide horizontally biased explosion vector for scroll stardust
          const dx = (Math.random() - 0.5) * width * 1.25
          const dy = (Math.random() - 0.5) * height * 0.85

          // Start scattered across full viewport if preloader hasn't landed yet
          const startX = prefersReducedMotion || readyNow ? ox : Math.random() * width
          const startY = prefersReducedMotion || readyNow ? oy : Math.random() * height

          nextParticles.push({
            x: startX,
            y: startY,
            ox,
            oy,
            dx,
            dy,
            vx: 0,
            vy: 0,
            r: radius,
            shade,
            targetAlpha,
            alpha: prefersReducedMotion || readyNow ? targetAlpha : 0,
            delay: Math.random() * 450,
          })
        }
      }

      particles = nextParticles

      const nextAmbient = []
      for (let i = 0; i < AMBIENT_COUNT; i++) {
        nextAmbient.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          r: 0.7 + Math.random() * 1.1,
          alpha: 0.12 + Math.random() * 0.25,
        })
      }
      ambientDots = nextAmbient
    }

    const renderFrame = (animate, now) => {
      ctx.clearRect(0, 0, width, height)

      // Ambient micro-dots
      for (let i = 0; i < ambientDots.length; i++) {
        const dot = ambientDots[i]
        if (animate) {
          dot.x += dot.vx
          dot.y += dot.vy
          if (dot.x < 0) dot.x = width
          if (dot.x > width) dot.x = 0
          if (dot.y < 0) dot.y = height
          if (dot.y > height) dot.y = 0
        }
        ctx.fillStyle = `rgba(200, 207, 216, ${dot.alpha})`
        ctx.beginPath()
        ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2)
        ctx.fill()
      }

      const sp = scrollProgressRef.current
      const allowRepel = sp < 0.25 && pointer.active
      const radiusSq = REPEL_RADIUS * REPEL_RADIUS
      const ready = isReadyRef.current
      const elapsedSinceReady =
        ready && readyTimestampRef.current !== null
          ? now - readyTimestampRef.current
          : 0

      // Update & draw expanding shockwave rings
      for (let w = shockwaves.length - 1; w >= 0; w--) {
        const wave = shockwaves[w]
        const progress = (now - wave.startTime) / wave.duration
        if (progress >= 1) {
          shockwaves.splice(w, 1)
          continue
        }
        wave.radius = progress * wave.maxRadius
        const ringAlpha = (1 - progress) * 0.22
        ctx.strokeStyle = `rgba(210, 202, 191, ${ringAlpha.toFixed(3)})`
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2)
        ctx.stroke()
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        if (animate) {
          if (!ready) {
            // Keep scattered grains invisible until Preloader finishes
            p.alpha = 0
            continue
          }

          if (elapsedSinceReady >= p.delay) {
            p.alpha += (p.targetAlpha - p.alpha) * 0.08
          }

          const tx = p.ox + p.dx * sp
          const ty = p.oy + p.dy * sp

          if (allowRepel) {
            const dx = p.x - pointer.x
            const dy = p.y - pointer.y
            const distSq = dx * dx + dy * dy
            if (distSq < radiusSq && distSq > 0.01) {
              const dist = Math.sqrt(distSq)
              const t = 1 - dist / REPEL_RADIUS
              const force = t * t * REPEL_STRENGTH
              const nx = dx / dist
              const ny = dy / dist
              const scatter = (Math.random() - 0.5) * 0.75 * t
              p.vx += nx * force - ny * scatter
              p.vy += ny * force + nx * scatter
            }
          }

          if (elapsedSinceReady >= p.delay) {
            for (let w = 0; w < shockwaves.length; w++) {
              const wave = shockwaves[w]
              const wdx = p.x - wave.x
              const wdy = p.y - wave.y
              const wDist = Math.sqrt(wdx * wdx + wdy * wdy)
              const band = Math.abs(wDist - wave.radius)
              if (band < 26 && wDist > 0.01) {
                const waveProgress = (now - wave.startTime) / wave.duration
                const falloff = (1 - band / 26) * (1 - waveProgress)
                const impulse = falloff * 8.5
                p.vx += (wdx / wDist) * impulse
                p.vy += (wdy / wDist) * impulse
              }
            }

            p.vx += (tx - p.x) * SPRING_STIFFNESS
            p.vy += (ty - p.y) * SPRING_STIFFNESS
          }

          p.vx *= DAMPING
          p.vy *= DAMPING
          p.x += p.vx
          p.y += p.vy
        }

        if (p.alpha <= 0.01) continue

        ctx.fillStyle = `rgba(${p.shade},${p.shade},${p.shade},${p.alpha.toFixed(2)})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const tick = (now) => {
      if (disposed || !isInView || document.hidden) {
        rafId = null
        return
      }
      renderFrame(true, now)
      rafId = window.requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (prefersReducedMotion) {
        renderFrame(false, performance.now())
        return
      }
      if (rafId === null && isInView && !document.hidden && !disposed) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
        rafId = null
      }
    }

    const img = new Image()
    img.onload = () => {
      if (disposed) return
      portraitImg = img
      usingFallback = false
      buildParticles()
      startLoop()
    }
    img.onerror = () => {
      if (disposed) return
      usingFallback = true
      buildParticles()
      startLoop()
    }
    img.src = '/portrait.png'

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
      pointer.active = true
    }

    const handlePointerLeave = () => {
      pointer.active = false
    }

    const handleTouchMove = (e) => {
      if (!e.touches || e.touches.length === 0) return
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.touches[0].clientX - rect.left
      pointer.y = e.touches[0].clientY - rect.top
      pointer.active = true
    }

    const handlePointerDown = (e) => {
      if (prefersReducedMotion || !isReadyRef.current) return
      const rect = canvas.getBoundingClientRect()
      shockwaves.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        startTime: performance.now(),
        radius: 0,
        maxRadius: 340,
        duration: 650,
      })
      playShockwave()
    }

    let resizeTimer = null
    const handleResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        if (disposed) return
        buildParticles()
        if (prefersReducedMotion) renderFrame(false, performance.now())
      }, 120)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        isInView = Boolean(entry?.isIntersecting)
        if (isInView) {
          startLoop()
        } else {
          stopLoop()
        }
      },
      { threshold: 0.05 }
    )
    observer.observe(section)

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop()
      } else if (isInView) {
        startLoop()
      }
    }

    canvas.addEventListener('pointermove', handlePointerMove)
    canvas.addEventListener('pointerleave', handlePointerLeave)
    canvas.addEventListener('pointerdown', handlePointerDown)
    canvas.addEventListener('touchmove', handleTouchMove, { passive: true })
    canvas.addEventListener('touchend', handlePointerLeave)
    window.addEventListener('resize', handleResize)
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      disposed = true
      stopLoop()
      window.clearTimeout(resizeTimer)
      observer.disconnect()
      canvas.removeEventListener('pointermove', handlePointerMove)
      canvas.removeEventListener('pointerleave', handlePointerLeave)
      canvas.removeEventListener('pointerdown', handlePointerDown)
      canvas.removeEventListener('touchmove', handleTouchMove)
      canvas.removeEventListener('touchend', handlePointerLeave)
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  const scrollToContact = (e) => {
    e.preventDefault()
    const target = document.getElementById('contact')
    if (!target) return

    if (lenisRef?.current) {
      lenisRef.current.scrollTo(target, {
        offset: -64,
        duration: 1.15,
      })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen flex-col justify-end overflow-hidden bg-[#050505]"
    >
      {/* Subtle radial dark-gray spotlight behind center */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(255,255,255,0.065) 0%, rgba(140,150,165,0.025) 32%, rgba(5,5,5,0) 68%)',
        }}
      />

      {/* Interactive 2D Canvas Particle Portrait */}
      <div className="absolute inset-0 flex items-center justify-center">
        <canvas
          ref={canvasRef}
          aria-label="Interactive particle portrait"
          className="h-full w-full cursor-crosshair touch-pan-y"
        />
      </div>

      {/* Foreground Typography & Bottom Bar */}
      <div ref={contentRef} className="relative z-10 w-full pt-24">
        {/* Giant Centered Metallic Display Title */}
        <div className="pointer-events-none select-none overflow-hidden px-4 text-center">
          <h1
            className="text-metallic mx-auto font-display font-black uppercase tracking-tighter leading-[0.88]"
            style={{ fontSize: 'clamp(4.5rem, 15vw, 14rem)' }}
          >
            PORTFOLIO
          </h1>
        </div>

        {/* Bottom Info & Action Row */}
        <div className="mx-auto mt-4 flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-6 pb-8 lg:px-10">
          {/* Left: Role + Mono Subline */}
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-baseline gap-x-2.5 text-xl sm:text-2xl md:text-3xl">
              <span className="font-sans font-bold tracking-tight text-white">
                {profile.rolePrefix}
              </span>
              <span className="font-serif text-2xl font-normal italic text-white/95 sm:text-3xl md:text-4xl">
                {profile.roleItalic}
              </span>
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#a8aeb8]">
              Navi Mumbai, India &bull; CGPA 8.31 &bull; IIT Madras BS
            </p>
          </div>

          {/* Right: Contact Pill + Circular Arrow + GitHub */}
          <div className="flex items-center gap-2.5">
            <a
              href="#contact"
              onClick={scrollToContact}
              className="inline-flex items-center rounded-full border border-[#262626] bg-[#111111] px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors hover:border-white/40"
            >
              Contact
            </a>
            <a
              href="#contact"
              onClick={scrollToContact}
              aria-label="Scroll to contact section"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#262626] bg-[#111111] text-white transition-colors hover:border-white/40"
            >
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#262626] bg-[#111111] text-[#a8aeb8] transition-colors hover:border-white/40 hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="h-4 w-4"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
