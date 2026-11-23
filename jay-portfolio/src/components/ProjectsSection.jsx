import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile, projects } from '../data/portfolioData'

gsap.registerPlugin(ScrollTrigger)

const TITLE_MAP = {
  '01': { main: 'KHEL', italic: 'setu', line2: 'AI FITNESS PWA' },
  '02': { main: 'BLIND', italic: 'vision', line2: 'OBJECT DETECTION' },
  '03': { main: 'CROP', italic: 'disease', line2: 'DIAGNOSTICS AI' },
  '04': { main: 'TREKKING', italic: 'platform', line2: 'IITM FULL-STACK' },
}

function GithubIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
    </svg>
  )
}

function PhoneFrame({ children }) {
  return (
    <div className="relative mx-auto w-[210px] sm:w-[232px] rounded-[2.2rem] border border-[#2f333b] bg-gradient-to-b from-[#252830] via-[#121316] to-[#0a0a0c] p-2 shadow-[0_28px_60px_rgba(0,0,0,0.85)] transition-transform duration-500 ease-out group-hover:scale-[1.02]">
      <div className="absolute -left-[2px] top-20 h-7 w-[2px] rounded-l bg-[#3a3f4a]" />
      <div className="absolute -right-[2px] top-24 h-10 w-[2px] rounded-r bg-[#3a3f4a]" />

      <div className="relative flex aspect-[9/18.5] w-full flex-col justify-between overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#07080a] p-3">
        <div className="mx-auto mb-2 flex h-4 w-16 items-center justify-end rounded-full border border-white/10 bg-black px-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#1d2939]" />
        </div>
        {children}
      </div>
    </div>
  )
}

function LaptopFrame({ children }) {
  return (
    <div className="relative mx-auto w-full max-w-[430px] transition-transform duration-500 ease-out group-hover:scale-[1.02]">
      <div className="rounded-t-2xl border border-[#2d3139] bg-gradient-to-b from-[#20232a] to-[#0f1014] p-2.5 pb-3 shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
        <div className="mx-auto mb-1.5 h-1.5 w-1.5 rounded-full bg-[#383e4a]" />
        <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/10 bg-[#08090c]">
          {children}
        </div>
      </div>
      <div className="relative -ml-[3%] mx-auto h-3 w-[106%] rounded-b-xl border-x border-b border-[#2e323a] bg-gradient-to-b from-[#3b404b] via-[#1c1e24] to-[#0d0e11]">
        <div className="mx-auto h-1 w-14 rounded-b bg-[#0b0c0e]" />
      </div>
      <div className="mx-auto mt-1 h-3 w-[85%] rounded-full bg-white/[0.03] blur-md" />
    </div>
  )
}

function StudioStage({ children, reducedMotion }) {
  const stageRef = useRef(null)

  const handlePointerMove = (e) => {
    if (reducedMotion || e.pointerType !== 'mouse') return
    const el = stageRef.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const px = x / rect.width - 0.5
    const py = y / rect.height - 0.5

    el.style.setProperty('--rx', `${(-py * 12).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${(px * 12).toFixed(2)}deg`)
    el.style.setProperty('--mx', `${x.toFixed(1)}px`)
    el.style.setProperty('--my', `${y.toFixed(1)}px`)
  }

  const handlePointerLeave = () => {
    const el = stageRef.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <div
      ref={stageRef}
      data-cursor="PREVIEW"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        perspective: '1000px',
        transform:
          'perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))',
      }}
      className="group relative flex aspect-[16/11] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#1a1a1a] bg-[#0b0b0b] p-6 transition-transform duration-300 ease-out will-change-transform md:p-10"
    >
      {/* Radial Studio Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.08), transparent 65%)',
        }}
      />

      {/* Cursor Glass Sheen Overlay */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(400px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.10), transparent 60%)',
          }}
        />
      )}

      <div className="relative z-10 w-full">{children}</div>
    </div>
  )
}

function ProjectMockup({ index, isActive }) {
  const [repCount, setRepCount] = useState(14)
  const [fpsValue, setFpsValue] = useState('31.4')

  useEffect(() => {
    if (!isActive || index !== '01') return undefined
    const timer = window.setInterval(() => {
      setRepCount((prev) => (prev >= 18 ? 14 : prev + 1))
    }, 1400)
    return () => window.clearInterval(timer)
  }, [index, isActive])

  useEffect(() => {
    if (!isActive || index !== '02') return undefined
    const fpsSamples = ['30.8', '31.4', '32.1', '31.9', '32.4']
    let cursor = 0
    const timer = window.setInterval(() => {
      cursor = (cursor + 1) % fpsSamples.length
      setFpsValue(fpsSamples[cursor])
    }, 900)
    return () => window.clearInterval(timer)
  }, [index, isActive])

  if (index === '01') {
    return (
      <PhoneFrame>
        <div className="flex flex-1 flex-col justify-between gap-2 text-left">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[8px] uppercase tracking-wider text-emerald-300">
              <span
                className={`h-1.5 w-1.5 rounded-full bg-emerald-400 ${
                  isActive ? 'animate-pulse' : ''
                }`}
              />
              VERIFIED &bull; 33 LANDMARKS
            </span>
            <span className="font-mono text-[8px] text-white/50">PWA</span>
          </div>

          <div className="relative flex flex-1 items-center justify-center rounded-xl border border-white/10 bg-[#0d1015] p-3">
            <svg
              viewBox="0 0 80 90"
              className="h-24 w-20 origin-bottom text-white/85"
              style={
                isActive
                  ? { animation: 'pose-bob 1.4s ease-in-out infinite' }
                  : undefined
              }
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <circle cx="40" cy="14" r="6" className="stroke-emerald-400" />
              <line x1="40" y1="20" x2="40" y2="48" />
              <line x1="22" y1="30" x2="58" y2="30" />
              <line x1="22" y1="30" x2="14" y2="46" />
              <line x1="58" y1="30" x2="66" y2="46" />
              <line x1="40" y1="48" x2="28" y2="74" />
              <line x1="40" y1="48" x2="52" y2="74" />
              {[
                [40, 14],
                [22, 30],
                [58, 30],
                [14, 46],
                [66, 46],
                [40, 48],
                [28, 74],
                [52, 74],
              ].map(([cx, cy], i) => (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r="2"
                  className="fill-emerald-400 stroke-none"
                />
              ))}
            </svg>
          </div>

          <div className="space-y-1.5">
            <div className="rounded-lg border border-white/10 bg-[#12141a] px-2.5 py-1.5 font-mono text-[9px] text-white">
              REP: {repCount} &bull; FORM:{' '}
              <span className="text-emerald-400">VERIFIED</span>
            </div>
            <p className="text-center font-mono text-[8px] uppercase tracking-wider text-[#a8aeb8]">
              5.7 MB MediaPipe &bull; Offline
            </p>
          </div>
        </div>
      </PhoneFrame>
    )
  }

  if (index === '02') {
    return (
      <PhoneFrame>
        <div className="flex flex-1 flex-col justify-between gap-2 text-left">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[8px] uppercase tracking-wider text-white/75">
              YOLOv5 HUD
            </span>
            <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[8px] text-emerald-300">
              {fpsValue} FPS
            </span>
          </div>

          <div className="relative flex-1 overflow-hidden rounded-xl border border-white/10 bg-[#0d1015] p-2.5">
            <div
              className="absolute left-3 top-4 h-16 w-20 rounded border border-emerald-400/80 bg-emerald-400/5"
              style={
                isActive
                  ? { animation: 'bbox-drift-a 3.2s ease-in-out infinite' }
                  : undefined
              }
            >
              <span className="inline-block bg-emerald-400 px-1 py-0.5 font-mono text-[7px] font-bold text-black">
                Chair 94%
              </span>
            </div>
            <div
              className="absolute bottom-4 right-3 h-20 w-16 rounded border border-sky-400/80 bg-sky-400/5"
              style={
                isActive
                  ? { animation: 'bbox-drift-b 3.6s ease-in-out infinite' }
                  : undefined
              }
            >
              <span className="inline-block bg-sky-400 px-1 py-0.5 font-mono text-[7px] font-bold text-black">
                Door 91%
              </span>
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-[#12141a] px-2.5 py-2">
            <div className="flex items-center justify-between gap-1">
              <div className="flex h-3 items-end gap-0.5">
                {[0, 0.14, 0.28, 0.1, 0.22].map((delay, i) => (
                  <span
                    key={i}
                    className="h-3 w-1 origin-bottom rounded-full bg-white/80"
                    style={
                      isActive
                        ? {
                            animation: `wave-pulse 0.8s ease-in-out ${delay}s infinite`,
                          }
                        : { transform: 'scaleY(0.6)' }
                    }
                  />
                ))}
              </div>
              <span className="font-mono text-[8px] uppercase tracking-wider text-[#a8aeb8]">
                &lt;150ms AUDIO
              </span>
            </div>
          </div>
        </div>
      </PhoneFrame>
    )
  }

  if (index === '03') {
    return (
      <PhoneFrame>
        <div className="flex flex-1 flex-col justify-between gap-2 text-left">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[8px] uppercase tracking-wider text-white/75">
              LEAF SCANNER
            </span>
            <span className="font-mono text-[8px] text-emerald-300">
              OFFLINE
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between rounded-xl border border-white/10 bg-[#0d1015] p-3">
            <div className="flex flex-1 items-center justify-center">
              <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border border-[#d2cabf]/40 bg-[#d2cabf]/10">
                <svg
                  viewBox="0 0 48 48"
                  className="h-11 w-11 text-[#d2cabf]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M10 38C10 20 22 10 38 10C38 26 28 38 10 38Z" />
                  <path d="M10 38L30 18" />
                </svg>
                <span
                  className="absolute inset-x-1.5 top-1/2 h-[2px] rounded-full bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_8px_rgba(210,202,191,0.9)]"
                  style={
                    isActive
                      ? { animation: 'scan-sweep 2.4s ease-in-out infinite' }
                      : undefined
                  }
                />
              </div>
            </div>

            <div className="space-y-1 text-center">
              <p className="font-mono text-[8px] font-bold tracking-wider text-white">
                94.5% CONFIDENCE &bull; SUB-100MS
              </p>
              <p className="font-mono text-[8px] tracking-wider text-[#a8aeb8]">
                TFLITE ON-DEVICE
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1.5 text-center font-mono text-[8px] uppercase tracking-wider text-emerald-300">
            Treatment Guide Ready
          </div>
        </div>
      </PhoneFrame>
    )
  }

  return (
    <LaptopFrame>
      <div className="grid h-full w-full grid-cols-12">
        <div className="col-span-6 flex flex-col justify-between border-r border-white/10 bg-[#0c0d11] p-3 text-left">
          <div>
            <div className="flex items-center gap-1.5">
              <span
                className={`h-1.5 w-1.5 rounded-full bg-emerald-400 ${
                  isActive ? 'animate-pulse' : ''
                }`}
              />
              <span className="font-mono text-[7px] uppercase tracking-widest text-[#a8aeb8]">
                IITM TREKKING
              </span>
            </div>
            <p className="mt-2 font-sans text-[11px] font-bold text-white">
              Itinerary &amp; RBAC
            </p>
            <p className="mt-0.5 font-mono text-[7px] text-[#a8aeb8]">
              Flask &bull; SQLAlchemy ORM
            </p>
          </div>
          <div className="space-y-1.5">
            <div
              className={`h-2 w-4/5 rounded bg-white/15 ${
                isActive ? 'animate-pulse' : ''
              }`}
            />
            <div
              className={`h-2 w-3/5 rounded bg-white/10 ${
                isActive ? 'animate-pulse' : ''
              }`}
            />
            <div className="mt-2 inline-block rounded bg-white px-2 py-0.5 font-mono text-[7px] font-semibold text-black">
              BOOKINGS ACTIVE
            </div>
          </div>
        </div>

        <div className="col-span-6 flex flex-col justify-between bg-[#f4f3ef] p-3 text-left text-[#0a0a0a]">
          <div>
            <span className="font-mono text-[7px] uppercase tracking-widest text-neutral-500">
              TRAIL CATALOG
            </span>
            <p className="mt-2 font-sans text-[11px] font-extrabold leading-tight">
              Role-Based Trekking Portal
            </p>
          </div>
          <div className="space-y-1.5">
            <div className="h-6 rounded border border-neutral-300 bg-white px-2 py-1 font-mono text-[7px] text-neutral-700">
              Werkzeug Auth &bull; SQLite
            </div>
            <div className="flex items-center justify-between font-mono text-[7px] text-neutral-700">
              <span>ADMIN / USER</span>
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                <span
                  className={`h-1.5 w-1.5 rounded-full bg-emerald-600 ${
                    isActive ? 'animate-pulse' : ''
                  }`}
                />
                LIVE
              </span>
            </div>
          </div>
        </div>
      </div>
    </LaptopFrame>
  )
}

export default function ProjectsSection() {
  const sectionRef = useRef(null)
  const [selectedProject, setSelectedProject] = useState(null)
  const [isInView, setIsInView] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    setReducedMotion(prefersReduced)

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(Boolean(entries[0]?.isIntersecting))
      },
      { threshold: 0.05 }
    )
    observer.observe(section)

    if (prefersReduced) {
      return () => observer.disconnect()
    }

    const ctx = gsap.context(() => {
      const rows = section.querySelectorAll('.project-row')
      rows.forEach((row) => {
        gsap.from(row, {
          y: 48,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 82%',
            once: true,
          },
        })
      })
    }, sectionRef)

    return () => {
      observer.disconnect()
      ctx.revert()
    }
  }, [])

  useEffect(() => {
    if (!selectedProject) return undefined

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedProject])

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="mx-auto max-w-7xl px-6 py-24 md:py-36"
    >
      {/* Top Header Row */}
      <div className="mb-20 flex flex-col justify-between gap-8 md:mb-28 md:flex-row md:items-end">
        <div>
          <h2 className="leading-none">
            <span className="text-metallic font-display text-5xl font-black uppercase tracking-tighter sm:text-6xl md:text-7xl">
              SELECTED
            </span>
            <span className="ml-3 font-serif text-5xl font-normal italic text-[#a8aeb8] sm:text-6xl md:text-7xl">
              work
            </span>
          </h2>
        </div>

        <div className="max-w-sm">
          <p className="text-[15px] leading-relaxed text-[#a8aeb8] sm:text-base">
            Building production AI systems, offline-first mobile apps, and
            scalable full-stack platforms from concept to deployment.
          </p>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-medium text-[#050505] transition-colors hover:bg-neutral-200"
          >
            <span>GitHub Profile</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* 4 Alternating Project Showcases */}
      <div className="space-y-24 md:space-y-36">
        {projects.map((project, idx) => {
          const isEven = idx % 2 === 1
          const titleParts = TITLE_MAP[project.index] || {
            main: project.title,
            italic: '',
            line2: project.subtitle,
          }

          return (
            <article
              key={project.index}
              className="project-row grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16"
            >
              {/* Studio Device Mockup Card with 3D Tilt + Glass Sheen */}
              <div
                className={`lg:col-span-7 ${
                  isEven ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <StudioStage reducedMotion={reducedMotion}>
                  <ProjectMockup
                    index={project.index}
                    isActive={isInView && !reducedMotion}
                  />
                </StudioStage>
              </div>

              {/* Editorial Project Copy */}
              <div
                className={`lg:col-span-5 ${
                  isEven ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <span className="mb-3 block font-mono text-xs text-[#a8aeb8]">
                  {project.index}
                </span>

                <h3 className="font-sans text-3xl font-extrabold uppercase leading-[1.08] tracking-tight text-white sm:text-4xl">
                  <span className="block">
                    {titleParts.main}{' '}
                    {titleParts.italic && (
                      <span className="font-serif font-normal italic lowercase text-[#d2cabf]">
                        {titleParts.italic}
                      </span>
                    )}
                  </span>
                  <span className="block">{titleParts.line2}</span>
                </h3>

                <p className="mt-5 text-[15px] leading-relaxed text-[#a8aeb8] sm:text-base">
                  {project.description}
                </p>

                <p className="mt-4 font-mono text-xs uppercase tracking-wider text-white/75">
                  {project.metrics}
                </p>

                {/* Action Buttons Row */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#050505] transition-colors hover:bg-neutral-200"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#050505] transition-colors hover:bg-neutral-200"
                    >
                      <span>Tech Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  )}

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#2a2a2a] bg-transparent px-5 py-2.5 text-xs font-medium text-white transition-colors hover:border-white/50"
                  >
                    <span>GitHub</span>
                    <GithubIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      {/* Lightweight Tech Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-2xl border border-[#1f1f1f] bg-[#0f0f0f] p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              aria-label="Close tech details modal"
              onClick={() => setSelectedProject(null)}
              className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1f1f1f] bg-[#050505] text-[#a8aeb8] transition-colors hover:border-white/40 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#a8aeb8]">
              {selectedProject.index} // ARCHITECTURE
            </span>
            <h4
              id="project-modal-title"
              className="mt-2 font-sans text-2xl font-extrabold uppercase tracking-tight text-white"
            >
              {selectedProject.title}
            </h4>
            <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#d2cabf]">
              {selectedProject.subtitle}
            </p>

            <p className="mt-4 text-[15px] leading-relaxed text-[#a8aeb8]">
              {selectedProject.description}
            </p>

            <div className="mt-5 rounded-xl border border-[#1f1f1f] bg-[#050505] px-4 py-3">
              <p className="font-mono text-xs uppercase tracking-wider text-white/85">
                {selectedProject.metrics}
              </p>
            </div>

            <div className="mt-5">
              <p className="mb-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#a8aeb8]">
                TECH STACK
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#1f1f1f] bg-[#050505] px-3 py-1.5 font-mono text-xs text-white/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3 border-t border-[#1f1f1f] pt-5">
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#050505] transition-colors hover:bg-neutral-200"
              >
                <span>View on GitHub</span>
                <GithubIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
