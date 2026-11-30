import { useEffect, useRef, useState } from 'react'
import { ArrowDownRight } from 'lucide-react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { services } from '../data/portfolioData'

export default function ServicesAccordion({ lenisRef }) {
  const [openIndex, setOpenIndex] = useState(0)
  const refreshTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (refreshTimerRef.current) {
        window.clearTimeout(refreshTimerRef.current)
      }
    }
  }, [])

  const handleToggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx))

    if (refreshTimerRef.current) {
      window.clearTimeout(refreshTimerRef.current)
    }
    refreshTimerRef.current = window.setTimeout(() => {
      ScrollTrigger.refresh()
    }, 320)
  }

  const scrollToProjects = () => {
    const target = document.getElementById('projects')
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
    <section id="services" className="py-24 md:py-32">
      {/* Right-Aligned Massive Stacked Heading */}
      <div className="mx-auto mb-12 max-w-7xl px-6">
        <p className="mb-4 text-right font-mono text-xs uppercase tracking-[0.2em] text-[#8a8f98]">
          02 // CAPABILITIES
        </p>
        <h2 className="text-metallic text-right font-sans text-5xl font-extrabold uppercase tracking-tighter leading-[0.9] sm:text-7xl md:text-8xl">
          <span className="block">WHAT I</span>
          <span className="block">CAN DO</span>
        </h2>
      </div>

      {/* Full-Bleed Edge-to-Edge Architectural Rows */}
      <div className="w-full">
        {services.map((service, idx) => {
          const isOpen = openIndex === idx

          return (
            <div
              key={service.index}
              className={`w-full border-t border-[#1f1f1f] transition-colors duration-300 last:border-b ${
                isOpen
                  ? 'bg-[#d2cabf] text-[#0a0a0a]'
                  : 'bg-[#050505] text-white hover:bg-[#2a2926]'
              }`}
            >
              <div className="mx-auto max-w-7xl px-6">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => handleToggle(idx)}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left sm:py-7"
                >
                  <div className="flex items-baseline gap-4 sm:gap-8">
                    <span
                      className={`font-mono text-xs tracking-[0.2em] transition-colors ${
                        isOpen ? 'text-[#0a0a0a]/65' : 'text-[#8a8f98]'
                      }`}
                    >
                      {service.index}
                    </span>
                    <span className="font-sans text-xl font-bold uppercase tracking-tight sm:text-3xl">
                      {service.title}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                      isOpen
                        ? 'border-[#0a0a0a]/25 bg-[#0a0a0a]/10 text-[#0a0a0a]'
                        : 'border-[#1f1f1f] bg-[#0f0f0f] text-white'
                    }`}
                  >
                    <ArrowDownRight
                      className={`h-4 w-4 transition-transform duration-300 ${
                        isOpen ? '-rotate-45' : 'rotate-0'
                      }`}
                    />
                  </span>
                </button>

                {/* Smooth Grid Height Transition */}
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="grid grid-cols-1 gap-8 border-t border-[#0a0a0a]/15 pb-8 pt-6 md:grid-cols-12">
                      {/* Left Column: Vertical Capability List */}
                      <div className="md:col-span-6">
                        {service.bullets && service.bullets.length > 0 && (
                          <ul className="space-y-3">
                            {service.bullets.map((bullet) => (
                              <li
                                key={bullet}
                                className="flex items-start gap-3 text-sm font-medium text-[#0a0a0a]/90 sm:text-base"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0a0a0a]"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      {/* Right Column: Description + Full-Width View Projects CTA */}
                      <div className="flex flex-col justify-between md:col-span-6">
                        <p className="text-sm leading-relaxed text-[#0a0a0a]/85 sm:text-base">
                          {service.description}
                        </p>

                        <button
                          type="button"
                          onClick={scrollToProjects}
                          className="mt-6 flex w-full items-center gap-2 bg-[#0a0a0a] px-5 py-3.5 font-mono text-xs uppercase tracking-widest text-white transition-colors hover:bg-[#1a1a1a]"
                        >
                          <span>&#8627; VIEW PROJECTS</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
