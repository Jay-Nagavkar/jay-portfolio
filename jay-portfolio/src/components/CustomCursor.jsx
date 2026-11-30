import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const [enabled] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const labelRef = useRef(null)

  useEffect(() => {
    if (!enabled) {
      return undefined
    }

    let rafId = null
    let disposed = false
    let visible = false
    let hiddenByTarget = false
    let activeLabel = ''

    const target = { x: -100, y: -100 }
    const ringPos = { x: -100, y: -100 }

    const applyPillState = (label) => {
      if (label === activeLabel) return
      activeLabel = label
      const ringEl = ringRef.current
      const labelEl = labelRef.current
      const dotEl = dotRef.current
      if (!ringEl || !labelEl || !dotEl) return

      if (label) {
        labelEl.textContent = label
        ringEl.className =
          'pointer-events-none fixed left-0 top-0 z-[110] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d2cabf] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#050505] shadow-lg transition-[opacity,background-color,padding] duration-150'
        labelEl.style.display = 'inline'
        dotEl.style.opacity = '0'
      } else {
        labelEl.textContent = ''
        labelEl.style.display = 'none'
        ringEl.className =
          'pointer-events-none fixed left-0 top-0 z-[110] h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/40 transition-[opacity,background-color,width,height] duration-150'
        dotEl.style.opacity = visible && !hiddenByTarget ? '1' : '0'
      }
    }

    const handleMouseMove = (e) => {
      target.x = e.clientX
      target.y = e.clientY

      if (!visible) {
        visible = true
        ringPos.x = target.x
        ringPos.y = target.y
      }

      const el = e.target instanceof Element ? e.target : null
      const hideTarget = el?.closest('input, textarea, select, [data-cursor-hide="true"]')
      hiddenByTarget = Boolean(hideTarget)

      if (hiddenByTarget) {
        applyPillState('')
        if (dotRef.current) dotRef.current.style.opacity = '0'
        if (ringRef.current) ringRef.current.style.opacity = '0'
        return
      }

      const cursorTarget = el?.closest('[data-cursor]')
      const nextLabel = cursorTarget?.getAttribute('data-cursor') || ''
      applyPillState(nextLabel)

      if (dotRef.current) {
        dotRef.current.style.opacity = nextLabel ? '0' : '1'
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = '1'
      }
    }

    const handleMouseLeave = () => {
      visible = false
      if (dotRef.current) dotRef.current.style.opacity = '0'
      if (ringRef.current) ringRef.current.style.opacity = '0'
    }

    const tick = () => {
      if (disposed) return

      ringPos.x += (target.x - ringPos.x) * 0.18
      ringPos.y += (target.y - ringPos.y) * 0.18

      if (ringRef.current && visible && !hiddenByTarget) {
        ringRef.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`
      }

      rafId = window.requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', handleMouseLeave)
    rafId = window.requestAnimationFrame(tick)

    return () => {
      disposed = true
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', handleMouseMove)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none fixed left-0 top-0 z-[110] h-1.5 w-1.5 rounded-full bg-white transition-opacity duration-150"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none fixed left-0 top-0 z-[110] h-7 w-7 rounded-full border border-white/40 transition-[opacity,background-color,width,height] duration-150"
      >
        <span ref={labelRef} style={{ display: 'none' }} />
      </div>
    </>
  )
}
