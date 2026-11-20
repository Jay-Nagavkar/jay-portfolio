import { useEffect, useMemo, useRef, useState } from 'react'
import { Award, Code2, Cpu, Sparkles, Trophy, Users } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { certifications, leadership } from '../data/portfolioData'

gsap.registerPlugin(ScrollTrigger)

function parseEntry(raw, defaultCategory) {
  if (raw.includes('—')) {
    const [title, ...rest] = raw.split('—')
    return {
      title: title.trim(),
      issuer: rest.join('—').trim(),
      category: defaultCategory,
    }
  }
  if (raw.includes(':')) {
    const [prefix, ...rest] = raw.split(':')
    return {
      title: rest.join(':').trim(),
      issuer: prefix.trim(),
      category: defaultCategory,
    }
  }
  return {
    title: raw.trim(),
    issuer: 'Verified Credential',
    category: defaultCategory,
  }
}

const LEADERSHIP_ICONS = [Trophy, Code2, Cpu, Sparkles, Users, Award]
const CERT_ICONS = [Award, Cpu, Code2, Sparkles, Trophy, Award]

export default function LabShelf() {
  const sectionRef = useRef(null)
  const triggerRef = useRef(null)
  const trackRef = useRef(null)
  const [progress, setProgress] = useState(0)

  const shelfItems = useMemo(() => {
    const leadershipCards = leadership.map((raw, idx) => {
      const parsed = parseEntry(
        raw,
        idx === 0 || idx >= 3 ? 'COMMUNITY' : 'LEADERSHIP'
      )
      return {
        ...parsed,
        Icon: LEADERSHIP_ICONS[idx % LEADERSHIP_ICONS.length],
      }
    })

    const certCards = certifications.map((raw, idx) => {
      const parsed = parseEntry(raw, 'CERTIFICATION')
      return {
        ...parsed,
        Icon: CERT_ICONS[idx % CERT_ICONS.length],
      }
    })

    return [...leadershipCards, ...certCards].map((item, idx) => ({
      ...item,
      index: String(idx + 1).padStart(2, '0'),
    }))
  }, [])

  useEffect(() => {
    const triggerEl = triggerRef.current
    const trackEl = trackRef.current
    if (!triggerEl || !trackEl) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefersReducedMotion) return undefined

    const mm = gsap.matchMedia()

    mm.add('(min-width: 768px)', () => {
      const getScrollAmount = () => {
        const distance = trackEl.scrollWidth - triggerEl.clientWidth
        return distance > 0 ? -distance : 0
      }

      const tween = gsap.to(trackEl, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top top',
          end: () => `+=${Math.max(400, trackEl.scrollWidth - triggerEl.clientWidth)}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgress(Math.round(self.progress * 100))
          },
        },
      })

      return () => {
        tween.scrollTrigger?.kill()
        tween.kill()
      }
    })

    return () => mm.revert()
  }, [shelfItems.length])

  return (
    <section
      ref={sectionRef}
      id="lab"
      className="border-y border-[#1f1f1f] bg-[#050505]"
    >
      <div
        ref={triggerRef}
        className="flex min-h-screen flex-col justify-center overflow-hidden py-20 md:py-24"
      >
        {/* Section Header */}
        <div className="mx-auto mb-12 flex w-full max-w-7xl flex-col justify-between gap-6 px-6 md:mb-16 md:flex-row md:items-end">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#8a8f98]">
              04 // BEYOND CODE
            </p>
            <h2 className="leading-none">
              <span className="text-metallic font-sans text-5xl font-extrabold uppercase tracking-tighter sm:text-6xl md:text-7xl">
                THE
              </span>
              <span className="ml-3 font-serif text-5xl font-normal italic text-[#9ca3af] sm:text-6xl md:text-7xl">
                shelf
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 md:items-end">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8a8f98]">
              CERTIFICATIONS &bull; LEADERSHIP &bull; HACKATHONS
            </p>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/80">
                SCROLL TO EXPLORE &rarr;
              </span>
              <span className="font-mono text-xs text-[#d2cabf]">
                {String(progress).padStart(2, '0')}%
              </span>
            </div>
            <div className="hidden h-[2px] w-44 overflow-hidden rounded-full bg-[#1f1f1f] md:block">
              <div
                className="h-full bg-[#d2cabf] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Horizontal Track (Pinned scrub on md+, horizontal snap scroll on mobile) */}
        <div className="w-full overflow-x-auto md:overflow-visible">
          <div
            ref={trackRef}
            className="flex w-max gap-5 px-6 pb-4 md:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] md:pb-0"
          >
            {shelfItems.map((item) => {
              const Icon = item.Icon
              return (
                <article
                  key={`${item.index}-${item.title}`}
                  className="group flex h-[280px] w-[290px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[#1f1f1f] bg-[#0f0f0f] p-7 transition-colors duration-300 hover:border-white/30 sm:w-[340px] md:h-[300px] md:w-[370px]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs text-[#8a8f98]">
                        {item.index}
                      </span>
                      <span className="rounded-full border border-[#1f1f1f] bg-[#050505] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#d2cabf]">
                        {item.category}
                      </span>
                    </div>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1f1f1f] bg-[#050505] text-[#8a8f98] transition-colors group-hover:border-white/30 group-hover:text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  <div>
                    <h3 className="font-sans text-lg font-bold leading-snug text-white sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 border-t border-[#1f1f1f] pt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#8a8f98]">
                      {item.issuer}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
