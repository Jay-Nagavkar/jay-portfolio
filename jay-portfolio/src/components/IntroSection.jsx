import { useEffect, useMemo, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { education, experience, introText } from '../data/portfolioData'

gsap.registerPlugin(ScrollTrigger)

const METRIC_BADGES = ['8.31 CGPA', '3 Internships', 'Dual Degree']
const HIGHLIGHT_PHRASES = [
  'CGPA 8.31',
  'IIT Madras',
  '47-API FastAPI + MediaPipe',
  'YOLOv5',
]

function tokenizeIntro(text, phrases) {
  const ranges = []
  for (const phrase of phrases) {
    const start = text.indexOf(phrase)
    if (start !== -1) {
      ranges.push([start, start + phrase.length])
    }
  }

  const tokens = []
  const regex = /\S+/g
  let match = regex.exec(text)
  while (match !== null) {
    const wordStart = match.index
    const wordEnd = wordStart + match[0].length
    const isBold = ranges.some(
      ([rStart, rEnd]) => wordStart < rEnd && wordEnd > rStart
    )
    tokens.push({ word: match[0], isBold })
    match = regex.exec(text)
  }
  return tokens
}

export default function IntroSection() {
  const cardRef = useRef(null)
  const tokens = useMemo(
    () => tokenizeIntro(introText, HIGHLIGHT_PHRASES),
    []
  )

  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const wordEls = card.querySelectorAll('.intro-word')

    if (prefersReducedMotion) {
      gsap.set(wordEls, { opacity: 1 })
      return undefined
    }

    const ctx = gsap.context(() => {
      gsap.set(wordEls, { opacity: 0.22 })

      gsap.to(wordEls, {
        opacity: 1,
        stagger: 0.05,
        ease: 'none',
        scrollTrigger: {
          trigger: card,
          start: 'top 75%',
          end: 'bottom 55%',
          scrub: true,
        },
      })
    }, cardRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      {/* 12-Column Asymmetric Editorial Split */}
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        {/* Left (5 cols) — Eyebrow + Massive Intro Title */}
        <div className="lg:col-span-5">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#a8aeb8]">
            ABOUT ME
          </p>
          <h2 className="text-metallic font-display text-7xl font-black tracking-tighter leading-none sm:text-8xl md:text-9xl">
            Intro
          </h2>
        </div>

        {/* Right (7 cols) — Scroll-Illuminating Bio Card */}
        <div
          ref={cardRef}
          className="rounded-3xl border border-[#1f1f1f] bg-[#0f0f0f] p-8 md:p-12 lg:col-span-7"
        >
          <p className="font-sans text-2xl font-medium leading-[1.35] tracking-tight text-white sm:text-3xl">
            {tokens.map((token, idx) => (
              <span
                key={`${token.word}-${idx}`}
                className={`intro-word inline-block opacity-[0.22] ${
                  token.isBold ? 'font-bold text-white' : ''
                }`}
              >
                {token.word}
                {idx < tokens.length - 1 ? '\u00A0' : ''}
              </span>
            ))}
          </p>
        </div>
      </div>

      {/* Compact Experience & Education Strip */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left (7 cols) — Experience */}
        <div className="rounded-2xl border border-[#1f1f1f] bg-[#0f0f0f] p-6 md:p-8 lg:col-span-7">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-[#a8aeb8]">
            EXPERIENCE
          </p>
          <div className="space-y-6">
            {experience.map((item) => (
              <div
                key={`${item.company}-${item.role}`}
                className="border-b border-[#1f1f1f] pb-6 last:border-b-0 last:pb-0"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-sans text-base font-bold text-white sm:text-lg">
                    {item.role}
                  </h3>
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#a8aeb8]">
                    {item.period}
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-xs uppercase tracking-[0.14em] text-white/80">
                  {item.company}
                </p>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#a8aeb8] sm:text-base">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right (5 cols) — Education & Metric Badges */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#1f1f1f] bg-[#0f0f0f] p-6 md:p-8 lg:col-span-5">
          <div>
            <p className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-[#a8aeb8]">
              EDUCATION
            </p>
            <div className="space-y-6">
              {education.map((edu) => (
                <div
                  key={edu.degree}
                  className="border-b border-[#1f1f1f] pb-6 last:border-b-0 last:pb-0"
                >
                  <h3 className="font-sans text-base font-bold text-white">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-[#a8aeb8] sm:text-base">
                    {edu.institution}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.15em] text-white/80">
                    <span>{edu.meta}</span>
                    <span className="text-[#a8aeb8]">&bull;</span>
                    <span className="text-[#a8aeb8]">{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Compact Metric Badge Row */}
          <div className="mt-8 flex flex-wrap gap-2 border-t border-[#1f1f1f] pt-6">
            {METRIC_BADGES.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-[#1f1f1f] bg-[#050505] px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.15em] text-white/85"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
