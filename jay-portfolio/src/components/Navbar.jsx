import { useEffect, useState } from 'react'
import { Menu, Volume2, VolumeX, X } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { navLinks, profile } from '../data/portfolioData'
import { isSoundEnabled, playTick, setSoundEnabled } from '../utils/soundEngine'

gsap.registerPlugin(ScrollTrigger)

export default function Navbar({ lenisRef, onOpenPalette }) {
  const [activeSection, setActiveSection] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [sfxOn, setSfxOn] = useState(() => isSoundEnabled())

  useEffect(() => {
    const ctx = gsap.context(() => {
      navLinks.forEach((link) => {
        const el = document.getElementById(link.id)
        if (!el) return

        ScrollTrigger.create({
          trigger: el,
          start: 'top 45%',
          end: 'bottom 45%',
          onEnter: () => setActiveSection(link.id),
          onEnterBack: () => setActiveSection(link.id),
        })
      })
    })

    return () => ctx.revert()
  }, [])

  const handleNavClick = (event, href, id) => {
    event.preventDefault()
    playTick()
    setMobileOpen(false)
    setActiveSection(id)

    const target = document.querySelector(href)
    if (!target) return

    if (lenisRef?.current) {
      lenisRef.current.scrollTo(target, {
        offset: -64,
        duration: 1.1,
      })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#1f1f1f] bg-[#050505]/80 backdrop-blur-md">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10"
      >
        {/* Brand Mark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home', 'home')}
          className="font-sans text-sm font-extrabold uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-80 sm:text-base"
        >
          {profile.name}
        </a>

        {/* Desktop Nav Links + Cmd+K Trigger */}
        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href, link.id)}
                    className={`relative py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                      isActive
                        ? 'text-white'
                        : 'text-[#a8aeb8] hover:text-white'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute bottom-0 left-0 h-[1.5px] w-full origin-left bg-white transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const next = setSoundEnabled(!sfxOn)
                setSfxOn(next)
                if (next) playTick()
              }}
              aria-label="Toggle UI sound effects"
              aria-pressed={sfxOn}
              className={`hidden sm:inline-flex items-center justify-center rounded-md border px-2 py-1 transition-colors ${
                sfxOn
                  ? 'border-[#d2cabf]/50 bg-[#181715] text-[#d2cabf]'
                  : 'border-[#242424] bg-[#111111] text-[#a8aeb8] hover:border-white/40 hover:text-white'
              }`}
            >
              {sfxOn ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                playTick()
                onOpenPalette?.()
              }}
              aria-label="Open command palette"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-[#242424] bg-[#111111] px-2.5 py-1 font-mono text-[11px] text-[#a8aeb8] transition-colors hover:border-white/40 hover:text-white"
            >
              <span>&#8984;K</span>
            </button>
          </div>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md border border-[#1f1f1f] bg-[#0f0f0f] p-2 text-white transition-colors hover:border-[#363a42] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="border-t border-[#1f1f1f] bg-[#050505]/95 backdrop-blur-md md:hidden">
          <ul className="flex flex-col px-6 py-4">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id
              return (
                <li
                  key={link.id}
                  className="border-b border-[#1f1f1f]/60 last:border-b-0"
                >
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href, link.id)}
                    className={`flex items-center justify-between py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                      isActive ? 'text-white' : 'text-[#a8aeb8]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </header>
  )
}
