import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Compass,
  Copy,
  Download,
  FolderGit2,
  Search,
  Sparkles,
} from 'lucide-react'
import { experience, profile, projects } from '../data/portfolioData'
import { playTick } from '../utils/soundEngine'

const ICON_MAP = {
  download: Download,
  copy: Copy,
  check: Check,
  external: ArrowUpRight,
  compass: Compass,
  project: FolderGit2,
}

function buildStaticCommands() {
  const quickActions = [
    {
      id: 'action-resume',
      group: 'Quick Actions',
      label: 'Download Resume (PDF)',
      hint: 'Resume.pdf',
      icon: 'download',
      type: 'resume',
    },
    {
      id: 'action-email',
      group: 'Quick Actions',
      label: `Copy Email (${profile.email})`,
      hint: 'Clipboard',
      icon: 'copy',
      type: 'copy-email',
    },
    {
      id: 'action-github',
      group: 'Quick Actions',
      label: 'Open GitHub (Jay-Nagavkar)',
      hint: 'External',
      icon: 'external',
      type: 'external',
      href: profile.github,
    },
  ]

  if (profile.linkedin && !profile.linkedin.endsWith('linkedin.com/in/')) {
    quickActions.push({
      id: 'action-linkedin',
      group: 'Quick Actions',
      label: 'Open LinkedIn Profile',
      hint: 'External',
      icon: 'external',
      type: 'external',
      href: profile.linkedin,
    })
  }

  if (profile.leetcode && !profile.leetcode.endsWith('leetcode.com/')) {
    quickActions.push({
      id: 'action-leetcode',
      group: 'Quick Actions',
      label: 'Open LeetCode Profile',
      hint: 'External',
      icon: 'external',
      type: 'external',
      href: profile.leetcode,
    })
  }

  const sections = [
    { id: 'sec-home', label: 'Home', target: 'home', hint: '#home' },
    { id: 'sec-about', label: 'Intro & Experience', target: 'about', hint: '#about' },
    { id: 'sec-services', label: 'Capabilities', target: 'services', hint: '#services' },
    { id: 'sec-projects', label: 'Selected Work', target: 'projects', hint: '#projects' },
    { id: 'sec-lab', label: 'The Shelf', target: 'lab', hint: '#lab' },
    { id: 'sec-breakout', label: 'Play Breakout', target: 'breakout', hint: 'Mini-Game' },
    { id: 'sec-contact', label: 'Contact', target: 'contact', hint: '#contact' },
  ].map((sec) => ({
    id: sec.id,
    group: 'Jump to Section',
    label: sec.label,
    hint: sec.hint,
    icon: 'compass',
    type: 'scroll',
    target: sec.target,
  }))

  const projectItems = projects.map((proj) => ({
    id: `proj-${proj.index}`,
    group: 'Featured Projects',
    label: `${proj.title} — ${proj.subtitle}`,
    hint: proj.index,
    icon: 'project',
    type: 'scroll',
    target: 'projects',
  }))

  return [...quickActions, ...sections, ...projectItems]
}

const STATIC_COMMANDS = buildStaticCommands()

function CommandPaletteDialog({ onClose, lenisRef }) {
  const [query, setQuery] = useState('')
  const [activeIdx, setActiveIdx] = useState(0)
  const [copied, setCopied] = useState(false)
  const inputRef = useRef(null)
  const copyTimerRef = useRef(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return STATIC_COMMANDS
    return STATIC_COMMANDS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    )
  }, [query])

  const grouped = useMemo(() => {
    const groups = new Map()
    filtered.forEach((item, flatIdx) => {
      if (!groups.has(item.group)) groups.set(item.group, [])
      groups.get(item.group).push({ ...item, flatIdx })
    })
    return Array.from(groups.entries())
  }, [filtered])

  useEffect(() => {
    const lenis = lenisRef?.current
    lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 10)

    return () => {
      window.clearTimeout(focusTimer)
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
      document.documentElement.style.overflow = ''
      lenis?.start()
    }
  }, [lenisRef])

  const executeCommand = async (item) => {
    if (!item) return

    if (item.type === 'resume') {
      const link = document.createElement('a')
      link.href = '/Resume.pdf'
      link.download = 'Jay_Nagavkar_Resume.pdf'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      onClose()
      return
    }

    if (item.type === 'copy-email') {
      try {
        await navigator.clipboard.writeText(profile.email)
        setCopied(true)
        if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
        copyTimerRef.current = window.setTimeout(() => {
          onClose()
        }, 800)
      } catch {
        onClose()
      }
      return
    }

    if (item.type === 'external' && item.href) {
      window.open(item.href, '_blank', 'noopener,noreferrer')
      onClose()
      return
    }

    if (item.type === 'scroll' && item.target) {
      onClose()
      let target = document.getElementById(item.target)
      if (!target && item.target === 'breakout') {
        target = document
          .querySelector('canvas[aria-label*="brick-breaker"]')
          ?.closest('section')
      }
      if (!target) return

      window.requestAnimationFrame(() => {
        if (lenisRef?.current) {
          lenisRef.current.start()
          lenisRef.current.scrollTo(target, { offset: -64, duration: 1.1 })
        } else {
          target.scrollIntoView({ behavior: 'smooth' })
        }
      })
    }
  }

  const handleInputKeyDown = (e) => {
    if (filtered.length === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIdx((prev) => (prev + 1) % filtered.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIdx((prev) => (prev - 1 + filtered.length) % filtered.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      executeCommand(filtered[activeIdx])
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Recruiter Command Palette"
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-start justify-center bg-black/75 px-4 pt-[12vh] backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#242424] bg-[#0b0b0b]/95 shadow-2xl backdrop-blur-xl"
      >
        {/* Top Search Input */}
        <div className="flex items-center gap-3 border-b border-[#1f1f1f] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[#a8aeb8]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActiveIdx(0)
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Search sections, projects, or actions..."
            className="w-full bg-transparent font-sans text-sm text-white placeholder-[#a8aeb8] focus:outline-none"
          />
          <kbd className="rounded border border-[#262626] bg-[#141414] px-2 py-0.5 font-mono text-[11px] text-[#a8aeb8]">
            ESC
          </kbd>
        </div>

        {/* Recruiter Snapshot Bar */}
        <div className="flex items-center gap-2 border-b border-[#1f1f1f] bg-[#0f0f0f] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#d2cabf]">
          <Sparkles className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">
            CGPA 8.31 (MU) &bull; IIT MADRAS BS &bull; {experience.length} INTERNSHIPS &bull;{' '}
            {profile.availability === 'AVAILABLE FOR WORK'
              ? 'AVAILABLE'
              : profile.availability}
          </span>
        </div>

        {/* Grouped Command List */}
        <div className="max-h-[55vh] overflow-y-auto p-2">
          {grouped.length === 0 ? (
            <p className="px-4 py-8 text-center font-mono text-xs uppercase tracking-wider text-[#a8aeb8]">
              No matching commands
            </p>
          ) : (
            grouped.map(([groupName, items]) => (
              <div key={groupName} className="mb-2 last:mb-0">
                <p className="px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#a8aeb8]">
                  {groupName}
                </p>
                <div className="space-y-0.5">
                  {items.map((item) => {
                    const isCopy = item.type === 'copy-email'
                    const Icon =
                      isCopy && copied ? ICON_MAP.check : ICON_MAP[item.icon]
                    const hintText = isCopy && copied ? 'Copied!' : item.hint
                    const isSelected = item.flatIdx === activeIdx

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIdx(item.flatIdx)}
                        onClick={() => executeCommand(item)}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors ${
                          isSelected
                            ? 'bg-[#1a1a1a] text-white'
                            : 'text-[#a8aeb8] hover:bg-[#141414] hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-3 text-sm font-medium">
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              isCopy && copied
                                ? 'text-emerald-400'
                                : isSelected
                                  ? 'text-[#d2cabf]'
                                  : 'text-[#a8aeb8]'
                            }`}
                          />
                          <span>{item.label}</span>
                        </span>
                        <span
                          className={`font-mono text-[11px] uppercase tracking-wider ${
                            isCopy && copied
                              ? 'text-emerald-400'
                              : 'text-[#a8aeb8]'
                          }`}
                        >
                          {hintText}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default function CommandPalette({ open, onOpenChange, lenisRef }) {
  useEffect(() => {
    const handleGlobalKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        playTick()
        onOpenChange((prev) => !prev)
      } else if (e.key === 'Escape' && open) {
        e.preventDefault()
        onOpenChange(false)
      }
    }

    window.addEventListener('keydown', handleGlobalKey)
    return () => window.removeEventListener('keydown', handleGlobalKey)
  }, [onOpenChange, open])

  if (!open) return null

  return (
    <CommandPaletteDialog
      onClose={() => onOpenChange(false)}
      lenisRef={lenisRef}
    />
  )
}
