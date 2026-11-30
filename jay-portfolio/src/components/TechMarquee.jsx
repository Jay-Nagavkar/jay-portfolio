import { techStackRows } from '../data/portfolioData'

const ROW_CONFIG = [
  { duration: '34s', reverse: false },
  { duration: '38s', reverse: true },
  { duration: '32s', reverse: false },
]

export default function TechMarquee() {
  return (
    <section
      aria-label="The Stack"
      className="relative overflow-hidden border-y border-[#1f1f1f] bg-[#050505] py-16 md:py-20"
    >
      <div className="mx-auto mb-8 max-w-7xl px-6">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#a8aeb8]">
          THE STACK
        </p>
      </div>

      <div className="relative flex flex-col gap-3.5">
        {/* Left & Right Horizontal Edge Fade Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 md:w-40"
          style={{
            background:
              'linear-gradient(to right, #050505 0%, rgba(5, 5, 5, 0) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 md:w-40"
          style={{
            background:
              'linear-gradient(to left, #050505 0%, rgba(5, 5, 5, 0) 100%)',
          }}
        />

        {techStackRows.map((items, rowIdx) => {
          const config = ROW_CONFIG[rowIdx] || ROW_CONFIG[0]
          const duplicated = [...items, ...items]

          return (
            <div key={`marquee-row-${rowIdx}`} className="w-full overflow-hidden">
              <div
                className="flex w-max items-center hover:[animation-play-state:paused] motion-reduce:animate-none"
                style={{
                  animation: `marquee-scroll ${config.duration} linear infinite`,
                  animationDirection: config.reverse ? 'reverse' : 'normal',
                }}
              >
                {duplicated.map((tech, itemIdx) => (
                  <div
                    key={`${tech}-${rowIdx}-${itemIdx}`}
                    className="flex items-center"
                  >
                    <span className="whitespace-nowrap rounded-lg border border-[#1a1a1a] bg-[#0c0c0c] px-4 py-2 font-sans text-sm font-medium text-white/80 transition-colors hover:border-white/35 hover:text-white">
                      {tech}
                    </span>
                    <span
                      aria-hidden="true"
                      className="mx-3 inline-block h-1 w-1 shrink-0 bg-white/25"
                    />
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
