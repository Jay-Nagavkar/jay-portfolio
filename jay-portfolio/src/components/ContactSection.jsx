import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react'
import { profile } from '../data/portfolioData'

const SMOKE_PLUMES = [
  { baseX: 0.22, baseY: 0.35, radius: 0.42, speedX: 0.00024, speedY: 0.00018, phase: 0.4, color: 'rgba(200, 207, 216, 0.09)' },
  { baseX: 0.72, baseY: 0.3, radius: 0.46, speedX: 0.00019, speedY: 0.00025, phase: 1.7, color: 'rgba(210, 202, 191, 0.075)' },
  { baseX: 0.48, baseY: 0.55, radius: 0.5, speedX: 0.00021, speedY: 0.00016, phase: 3.1, color: 'rgba(91, 100, 114, 0.11)' },
  { baseX: 0.82, baseY: 0.72, radius: 0.4, speedX: 0.00027, speedY: 0.0002, phase: 4.4, color: 'rgba(200, 207, 216, 0.07)' },
  { baseX: 0.18, baseY: 0.75, radius: 0.44, speedX: 0.00018, speedY: 0.00023, phase: 5.5, color: 'rgba(210, 202, 191, 0.065)' },
  { baseX: 0.55, baseY: 0.25, radius: 0.38, speedX: 0.00022, speedY: 0.00021, phase: 2.3, color: 'rgba(138, 143, 152, 0.08)' },
]

export default function ContactSection({ lenisRef }) {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const [copied, setCopied] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const copyTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    const canvas = canvasRef.current
    if (!section || !canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    setReducedMotion(prefersReduced)
    if (prefersReduced) return undefined

    let width = 0
    let height = 0
    let dpr = 1
    let rafId = null
    let isInView = true
    let disposed = false

    const pointer = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 }

    const resize = () => {
      const rect = section.getBoundingClientRect()
      width = Math.max(1, Math.floor(rect.width))
      height = Math.max(1, Math.floor(rect.height))
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const render = (now) => {
      ctx.clearRect(0, 0, width, height)
      pointer.x += (pointer.targetX - pointer.x) * 0.03
      pointer.y += (pointer.targetY - pointer.y) * 0.03

      const maxDim = Math.max(width, height)
      ctx.save()
      ctx.globalCompositeOperation = 'screen'

      for (let i = 0; i < SMOKE_PLUMES.length; i++) {
        const p = SMOKE_PLUMES[i]
        const waveX = Math.sin(now * p.speedX + p.phase) * 0.11
        const waveY = Math.cos(now * p.speedY + p.phase * 1.3) * 0.09
        const cursorDriftX = (pointer.x - 0.5) * 0.08
        const cursorDriftY = (pointer.y - 0.5) * 0.08

        const cx = (p.baseX + waveX + cursorDriftX) * width
        const cy = (p.baseY + waveY + cursorDriftY) * height
        const r = p.radius * maxDim

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r)
        grad.addColorStop(0, p.color)
        grad.addColorStop(0.55, 'rgba(255, 255, 255, 0.02)')
        grad.addColorStop(1, 'rgba(5, 5, 5, 0)')

        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(cx, cy, r, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.restore()
    }

    const tick = (now) => {
      if (disposed || !isInView || document.hidden) {
        rafId = null
        return
      }
      render(now)
      rafId = window.requestAnimationFrame(tick)
    }

    const startLoop = () => {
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

    const handleMouseMove = (e) => {
      const rect = section.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return
      pointer.targetX = (e.clientX - rect.left) / rect.width
      pointer.targetY = (e.clientY - rect.top) / rect.height
    }

    resize()

    const resizeObserver = new ResizeObserver(() => {
      if (!disposed) resize()
    })
    resizeObserver.observe(section)

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isInView = Boolean(entries[0]?.isIntersecting)
        if (isInView) startLoop()
        else stopLoop()
      },
      { threshold: 0.05 }
    )
    intersectionObserver.observe(section)

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop()
      } else if (isInView) {
        startLoop()
      }
    }

    section.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    startLoop()

    return () => {
      disposed = true
      stopLoop()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      section.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current)
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch {
      // Clipboard API unavailable
    }
  }

  const scrollToTop = () => {
    const target = document.getElementById('home')
    if (lenisRef?.current) {
      lenisRef.current.scrollTo(target || 0, { duration: 1.25 })
    } else if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const socialLinks = [
    { label: 'GitHub', href: profile.github },
    { label: 'LinkedIn', href: profile.linkedin },
    { label: 'LeetCode', href: profile.leetcode },
  ].filter(
    (item) =>
      Boolean(item.href) &&
      !item.href.endsWith('linkedin.com/in/') &&
      !item.href.endsWith('leetcode.com/')
  )

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative flex min-h-[90vh] flex-col justify-between overflow-hidden border-t border-[#1f1f1f] bg-[#050505]"
    >
      {/* Fluid Dark-Smoke 2D Canvas Background (or static CSS fallback) */}
      {reducedMotion ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(210, 202, 191, 0.09) 0%, rgba(200, 207, 216, 0.04) 38%, rgba(5, 5, 5, 0) 72%)',
          }}
        />
      ) : (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
        />
      )}

      {/* Top & Bottom Vertical Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #050505 0%, rgba(5,5,5,0) 18%, rgba(5,5,5,0) 82%, #050505 100%)',
        }}
      />

      {/* Foreground Editorial Contact Stage */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-24 md:pt-32">
        {/* Availability Pill */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#262626] bg-[#0f0f0f]/80 px-4 py-1.5 font-mono text-xs tracking-widest text-white/90 backdrop-blur-md">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          <span>{profile.availability}</span>
        </div>

        {/* Giant Display Heading */}
        <h2 className="font-sans text-5xl font-extrabold uppercase leading-[0.95] tracking-tighter sm:text-7xl md:text-8xl">
          <span className="text-metallic block">LET&apos;S BUILD</span>
          <span className="block">
            <span className="font-serif font-normal italic lowercase text-[#d2cabf]">
              something
            </span>{' '}
            <span className="text-metallic">GREAT.</span>
          </span>
        </h2>

        {/* Glassmorphic Contact Card */}
        <div className="mt-12 rounded-3xl border border-[#222222] bg-[#0c0c0c]/75 p-8 backdrop-blur-xl md:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left (7 cols) */}
            <div className="lg:col-span-7">
              <p className="max-w-xl text-base leading-relaxed text-[#9ca3af] sm:text-lg">
                Open to fresher AI/ML Engineer, Data Science, and Full-Stack
                Software Developer roles in Mumbai / Navi Mumbai or remote.
              </p>

              {/* Primary Email Action Row */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="font-sans text-xl font-bold tracking-tight text-white underline-offset-4 transition-colors hover:text-[#d2cabf] hover:underline sm:text-2xl md:text-3xl"
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#262626] bg-[#141414] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white/85 transition-colors hover:border-white/40 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">COPIED!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>COPY EMAIL</span>
                    </>
                  )}
                </button>
              </div>

              {/* Direct Phone & Location Meta */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-[0.16em] text-[#8a8f98]">
                <span>{profile.phone}</span>
                <span aria-hidden="true">&bull;</span>
                <span>{profile.location}</span>
              </div>
            </div>

            {/* Right (5 cols) */}
            <div className="flex flex-col gap-3 lg:col-span-5">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center justify-between rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-[#050505] transition-colors hover:bg-neutral-200"
                >
                  <span>Send an Email</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href="/Resume.pdf"
                  download="Jay_Nagavkar_Resume.pdf"
                  className="flex items-center justify-between rounded-xl border border-[#2e2e2e] bg-[#161616] px-5 py-3.5 text-sm font-medium text-white transition-colors hover:border-white/50"
                >
                  <span>Download Resume</span>
                  <Download className="h-4 w-4 text-[#d2cabf]" />
                </a>
              </div>

              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#262626] bg-[#121212] px-5 py-3.5 text-sm font-medium text-white transition-colors hover:border-white/50"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#8a8f98]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Architectural Footer */}
      <footer className="relative z-10 border-t border-[#1a1a1a] bg-[#050505]/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-center font-mono text-xs text-[#8a8f98] sm:flex-row sm:text-left">
          <span>&copy; 2026 JAY JAGDISH NAGAVKAR &bull; ALL RIGHTS RESERVED</span>
          <span>AIROLI, NAVI MUMBAI &bull; BUILT WITH REACT, TAILWIND &amp; CANVAS</span>
          <button
            type="button"
            onClick={scrollToTop}
            className="uppercase tracking-wider text-white/80 transition-colors hover:text-white"
          >
            BACK TO TOP &uarr;
          </button>
        </div>
      </footer>
    </section>
  )
}
