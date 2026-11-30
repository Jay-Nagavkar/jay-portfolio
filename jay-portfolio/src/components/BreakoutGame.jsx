import { useCallback, useEffect, useRef, useState } from 'react'
import { playBrickHit, playPaddleBounce } from '../utils/soundEngine'

const FONT_5X5 = {
  H: [
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
  ],
  E: [
    [1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0],
    [1, 1, 1, 1, 0],
    [1, 0, 0, 0, 0],
    [1, 1, 1, 1, 1],
  ],
  L: [
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 1, 1, 1, 1],
  ],
  O: [
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  W: [
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 1, 0, 1],
    [1, 1, 0, 1, 1],
    [1, 0, 0, 0, 1],
  ],
  R: [
    [1, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 0],
    [1, 0, 1, 0, 0],
    [1, 0, 0, 1, 0],
  ],
  D: [
    [1, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 0],
  ],
}

const TOTAL_COLS = 29 // 5 letters * 5 cols + 4 gaps of 1 col
const TOTAL_ROWS = 12 // 5 rows + 2 gap rows + 5 rows

function buildBrickTemplates() {
  const words = [
    { text: 'HELLO', rowOffset: 0, color: '#f5f5f5' },
    { text: 'WORLD', rowOffset: 7, color: '#d2cabf' },
  ]
  const list = []

  words.forEach(({ text, rowOffset, color }) => {
    for (let li = 0; li < text.length; li++) {
      const glyph = FONT_5X5[text[li]]
      const colOffset = li * 6
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          if (glyph[r][c] === 1) {
            list.push({
              col: colOffset + c,
              row: rowOffset + r,
              color,
              alive: true,
              x: 0,
              y: 0,
              w: 0,
              h: 0,
            })
          }
        }
      }
    }
  })

  return list
}

const INITIAL_BRICK_COUNT = buildBrickTemplates().length

export default function BreakoutGame() {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const [score, setScore] = useState(0)
  const [bricksLeft, setBricksLeft] = useState(INITIAL_BRICK_COUNT)
  const [gameState, setGameState] = useState('idle') // 'idle' | 'playing' | 'won' | 'lost'
  const [reducedMotion, setReducedMotion] = useState(false)

  const stateRef = useRef({
    status: 'idle',
    score: 0,
    bricks: buildBrickTemplates(),
    sparks: [],
    trail: [],
    width: 0,
    height: 0,
    paddle: { x: 0, y: 0, w: 96, h: 10 },
    ball: { x: 0, y: 0, vx: 0, vy: 0, r: 6, speed: 5.4 },
    keys: { left: false, right: false },
    combo: 0,
  })

  const layoutEntities = useCallback((width, height, resetPositions) => {
    const s = stateRef.current
    s.width = width
    s.height = height

    const brickUnit = Math.min((width * 0.78) / TOTAL_COLS, (height * 0.44) / TOTAL_ROWS)
    const gap = Math.max(1.5, brickUnit * 0.22)
    const cellW = brickUnit
    const cellH = brickUnit * 0.85
    const gridW = TOTAL_COLS * cellW
    const startX = (width - gridW) * 0.5
    const startY = Math.max(24, height * 0.1)

    for (let i = 0; i < s.bricks.length; i++) {
      const b = s.bricks[i]
      b.x = startX + b.col * cellW + gap * 0.5
      b.y = startY + b.row * cellH + gap * 0.5
      b.w = Math.max(4, cellW - gap)
      b.h = Math.max(4, cellH - gap)
    }

    s.paddle.w = Math.max(72, Math.min(120, width * 0.14))
    s.paddle.h = 10
    s.paddle.y = height - 26
    s.ball.r = width < 640 ? 5 : 6
    s.ball.speed = width < 640 ? 4.4 : 5.5

    if (resetPositions || s.status === 'idle') {
      s.paddle.x = (width - s.paddle.w) * 0.5
      s.ball.x = s.paddle.x + s.paddle.w * 0.5
      s.ball.y = s.paddle.y - s.ball.r - 1
    } else {
      s.paddle.x = Math.max(0, Math.min(width - s.paddle.w, s.paddle.x))
    }
  }, [])

  const resetGame = useCallback(() => {
    const s = stateRef.current
    s.status = 'idle'
    s.score = 0
    s.bricks = buildBrickTemplates()
    s.sparks = []
    s.trail = []
    layoutEntities(s.width, s.height, true)
    setScore(0)
    setBricksLeft(s.bricks.length)
    setGameState('idle')
  }, [layoutEntities])

  const launchBall = useCallback(() => {
    const s = stateRef.current
    if (s.status !== 'idle') return
    const angle = -Math.PI * 0.5 + (Math.random() - 0.5) * 0.45
    s.ball.vx = Math.cos(angle) * s.ball.speed
    s.ball.vy = Math.sin(angle) * s.ball.speed
    s.status = 'playing'
    setGameState('playing')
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

    let dpr = 1
    let rafId = null
    let isInView = true
    let disposed = false

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect()
      const w = Math.max(1, Math.floor(rect.width))
      const h = Math.max(1, Math.floor(rect.height))
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      layoutEntities(w, h, stateRef.current.status === 'idle')
    }

    const drawRoundedRect = (x, y, w, h, r) => {
      const radius = Math.min(r, w * 0.5, h * 0.5)
      ctx.beginPath()
      ctx.roundRect(x, y, w, h, radius)
      ctx.fill()
    }

    const spawnSparks = (x, y, color) => {
      const s = stateRef.current
      for (let i = 0; i < 6; i++) {
        const angle = Math.random() * Math.PI * 2
        const speed = 1.2 + Math.random() * 2.4
        s.sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          color,
        })
      }
    }

    const updatePhysics = () => {
      const s = stateRef.current
      const { width, height, paddle, ball, keys } = s

      if (keys.left) {
        paddle.x = Math.max(0, paddle.x - 7)
      }
      if (keys.right) {
        paddle.x = Math.min(width - paddle.w, paddle.x + 7)
      }

      if (s.status === 'idle') {
        ball.x = paddle.x + paddle.w * 0.5
        ball.y = paddle.y - ball.r - 1
        return
      }

      // Update sparks
      for (let i = s.sparks.length - 1; i >= 0; i--) {
        const sp = s.sparks[i]
        sp.x += sp.vx
        sp.y += sp.vy
        sp.life -= 0.045
        if (sp.life <= 0) {
          s.sparks.splice(i, 1)
        }
      }

      if (s.status !== 'playing') return

      // Trail
      s.trail.push({ x: ball.x, y: ball.y })
      if (s.trail.length > 6) s.trail.shift()

      ball.x += ball.vx
      ball.y += ball.vy

      // Wall collisions with clamp
      if (ball.x - ball.r <= 0) {
        ball.x = ball.r
        ball.vx = Math.abs(ball.vx)
      } else if (ball.x + ball.r >= width) {
        ball.x = width - ball.r
        ball.vx = -Math.abs(ball.vx)
      }

      if (ball.y - ball.r <= 0) {
        ball.y = ball.r
        ball.vy = Math.abs(ball.vy)
      }

      // Paddle collision
      if (
        ball.vy > 0 &&
        ball.y + ball.r >= paddle.y &&
        ball.y - ball.r <= paddle.y + paddle.h &&
        ball.x + ball.r >= paddle.x &&
        ball.x - ball.r <= paddle.x + paddle.w
      ) {
        ball.y = paddle.y - ball.r
        const hitOffset =
          (ball.x - (paddle.x + paddle.w * 0.5)) / (paddle.w * 0.5)
        const clampedOffset = Math.max(-1, Math.min(1, hitOffset))
        const bounceAngle = clampedOffset * (Math.PI * 0.36)
        ball.vx = Math.sin(bounceAngle) * ball.speed
        ball.vy = -Math.cos(bounceAngle) * ball.speed
        s.combo = 0
        playPaddleBounce()
      }

      // AABB Brick collisions
      let remaining = 0
      let hitThisFrame = false
      for (let i = 0; i < s.bricks.length; i++) {
        const b = s.bricks[i]
        if (!b.alive) continue

        if (!hitThisFrame) {
          const closestX = Math.max(b.x, Math.min(ball.x, b.x + b.w))
          const closestY = Math.max(b.y, Math.min(ball.y, b.y + b.h))
          const dx = ball.x - closestX
          const dy = ball.y - closestY

          if (dx * dx + dy * dy <= ball.r * ball.r) {
            b.alive = false
            hitThisFrame = true

            const overlapLeft = ball.x + ball.r - b.x
            const overlapRight = b.x + b.w - (ball.x - ball.r)
            const overlapTop = ball.y + ball.r - b.y
            const overlapBottom = b.y + b.h - (ball.y - ball.r)
            const minOverlapX = Math.min(overlapLeft, overlapRight)
            const minOverlapY = Math.min(overlapTop, overlapBottom)

            if (minOverlapX < minOverlapY) {
              ball.vx = -ball.vx
            } else {
              ball.vy = -ball.vy
            }

            s.score += 10
            s.combo += 1
            playBrickHit(s.combo)
            setScore(s.score)
            spawnSparks(b.x + b.w * 0.5, b.y + b.h * 0.5, b.color)
            continue
          }
        }
        remaining++
      }

      if (hitThisFrame) {
        setBricksLeft(remaining)
        if (remaining === 0) {
          s.status = 'won'
          setGameState('won')
          return
        }
      }

      // Bottom out check
      if (ball.y - ball.r > height) {
        s.status = 'lost'
        setGameState('lost')
      }
    }

    const render = () => {
      const s = stateRef.current
      const { width, height, bricks, paddle, ball, trail, sparks } = s

      ctx.clearRect(0, 0, width, height)

      // Subtle arena dot-grid ambiance
      ctx.fillStyle = 'rgba(255, 255, 255, 0.025)'
      const gridStep = 28
      for (let gx = gridStep; gx < width; gx += gridStep) {
        for (let gy = gridStep; gy < height; gy += gridStep) {
          ctx.fillRect(gx, gy, 1, 1)
        }
      }

      // Bricks
      for (let i = 0; i < bricks.length; i++) {
        const b = bricks[i]
        if (!b.alive) continue
        ctx.fillStyle = b.color
        drawRoundedRect(b.x, b.y, b.w, b.h, 3)
      }

      // Sparks
      for (let i = 0; i < sparks.length; i++) {
        const sp = sparks[i]
        ctx.globalAlpha = Math.max(0, sp.life)
        ctx.fillStyle = sp.color
        ctx.fillRect(sp.x - 1.5, sp.y - 1.5, 3, 3)
      }
      ctx.globalAlpha = 1

      // Ball trail
      for (let i = 0; i < trail.length; i++) {
        const pt = trail[i]
        const ratio = (i + 1) / trail.length
        ctx.fillStyle = `rgba(255, 255, 255, ${(ratio * 0.28).toFixed(2)})`
        ctx.beginPath()
        ctx.arc(pt.x, pt.y, ball.r * (0.45 + ratio * 0.45), 0, Math.PI * 2)
        ctx.fill()
      }

      // Ball
      ctx.save()
      ctx.shadowColor = 'rgba(255, 255, 255, 0.75)'
      ctx.shadowBlur = 12
      ctx.fillStyle = '#ffffff'
      ctx.beginPath()
      ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      // Paddle
      ctx.fillStyle = '#f5f5f5'
      drawRoundedRect(paddle.x, paddle.y, paddle.w, paddle.h, paddle.h * 0.5)
    }

    const tick = () => {
      if (disposed || !isInView || document.hidden) {
        rafId = null
        return
      }
      updatePhysics()
      render()
      rafId = window.requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (prefersReduced) {
        render()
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

    const movePaddleToClientX = (clientX) => {
      const rect = canvas.getBoundingClientRect()
      const relX = clientX - rect.left
      const s = stateRef.current
      s.paddle.x = Math.max(
        0,
        Math.min(s.width - s.paddle.w, relX - s.paddle.w * 0.5)
      )
    }

    const handlePointerMove = (e) => {
      movePaddleToClientX(e.clientX)
    }

    const handleTouchMove = (e) => {
      if (!e.touches || e.touches.length === 0) return
      movePaddleToClientX(e.touches[0].clientX)
    }

    const handlePointerDown = () => {
      if (prefersReduced) return
      if (stateRef.current.status === 'idle') {
        launchBall()
      }
    }

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') stateRef.current.keys.left = true
      if (e.key === 'ArrowRight') stateRef.current.keys.right = true
    }

    const handleKeyUp = (e) => {
      if (e.key === 'ArrowLeft') stateRef.current.keys.left = false
      if (e.key === 'ArrowRight') stateRef.current.keys.right = false
    }

    resizeCanvas()

    const resizeObserver = new ResizeObserver(() => {
      if (disposed) return
      resizeCanvas()
      if (prefersReduced) render()
    })
    resizeObserver.observe(canvas)

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isInView = Boolean(entries[0]?.isIntersecting)
        if (isInView) {
          startLoop()
        } else {
          stopLoop()
        }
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

    canvas.addEventListener('pointermove', handlePointerMove)
    canvas.addEventListener('touchmove', handleTouchMove, { passive: true })
    canvas.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    document.addEventListener('visibilitychange', handleVisibilityChange)

    startLoop()

    return () => {
      disposed = true
      stopLoop()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      canvas.removeEventListener('pointermove', handlePointerMove)
      canvas.removeEventListener('touchmove', handleTouchMove)
      canvas.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [launchBall, layoutEntities])

  return (
    <section ref={sectionRef} className="mx-auto max-w-6xl px-6 pt-28 pb-20">
      {/* Compact Top Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[#a8aeb8]">
            05 // INTERACTIVE BREAK
          </p>
          <h2 className="font-display text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
            PLAY{' '}
            <span className="font-serif font-normal italic lowercase text-[#a8aeb8]">
              breakout
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-[0.18em]">
          <span className="text-white/90">
            SCORE: {String(score).padStart(3, '0')}
          </span>
          <span className="text-[#a8aeb8]">
            BRICKS: {String(bricksLeft).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={resetGame}
            className="rounded-full border border-[#262626] px-4 py-1.5 font-mono text-xs uppercase text-white/85 transition-colors hover:border-white/50 hover:text-white"
          >
            RESET
          </button>
        </div>
      </div>

      {/* Centered Tagline */}
      <p className="mb-4 text-center font-mono text-xs tracking-[0.16em] text-[#a8aeb8]">
        Break it if you can. It still ships.
      </p>

      {/* Seamless DPR-Aware Canvas Arena */}
      <div
        data-cursor-hide="true"
        className="relative aspect-[16/9] min-h-[340px] max-h-[520px] w-full select-none touch-none overflow-hidden bg-[#050505] sm:aspect-[21/9]"
      >
        <canvas
          ref={canvasRef}
          aria-label="Playable Hello World pixel brick-breaker game"
          className="h-full w-full cursor-pointer"
        />

        {/* Idle Launch Prompt */}
        {gameState === 'idle' && (
          <button
            type="button"
            onClick={() => {
              if (!reducedMotion) launchBall()
            }}
            className="pointer-events-auto absolute bottom-12 left-1/2 -translate-x-1/2 rounded-full border border-[#262626] bg-[#050505]/90 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-white/90 backdrop-blur-sm transition-colors hover:border-white/50"
          >
            {reducedMotion
              ? 'STATIC VIEW • REDUCED MOTION ENABLED'
              : 'CLICK OR TAP TO PLAY • MOVE TO STEER'}
          </button>
        )}

        {/* Win / Lose Overlay */}
        {(gameState === 'won' || gameState === 'lost') && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#050505]/80 p-6 text-center backdrop-blur-sm">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#d2cabf]">
              {gameState === 'won'
                ? 'ALL CLEAR! • YOU BROKE HELLO WORLD'
                : `GAME OVER • SCORE ${String(score).padStart(3, '0')}`}
            </p>
            <button
              type="button"
              onClick={resetGame}
              className="rounded-full bg-white px-5 py-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#050505] transition-colors hover:bg-neutral-200"
            >
              PLAY AGAIN
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
