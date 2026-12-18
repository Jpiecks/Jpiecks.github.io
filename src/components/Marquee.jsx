import { MARQUEE } from '../data/site.js'

function Track({ direction = 1, duration = 34 }) {
  const items = [...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE]
  return (
    <div
      className="marquee-track flex w-max"
      style={{
        animation: `marquee-x ${duration}s linear infinite`,
        animationDirection: direction > 0 ? 'normal' : 'reverse',
      }}
    >
      {items.map((item, i) => (
        <span
          key={`${item}-${i}`}
          className="flex items-center gap-6 pr-6 font-display text-[clamp(1.1rem,2.6vw,2.1rem)] font-extrabold uppercase tracking-[-0.01em] whitespace-nowrap"
        >
          {item}
          <span className="text-[0.55em] opacity-70">//</span>
        </span>
      ))}
    </div>
  )
}

export default function Marquee() {
  return (
    <div className="relative overflow-clip border-y border-void/20 bg-acid py-3.5 text-void md:py-4">
      <style>{`
        @keyframes marquee-x { from { transform: translate3d(0,0,0) } to { transform: translate3d(-25%,0,0) } }
        /* The global reduced-motion reset freezes animations to 0.01ms, which parks the
           ticker mid-word. Keep it moving, but slow it to a crawl instead. */
        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation-duration: 240s !important;
            animation-iteration-count: infinite !important;
          }
        }
      `}</style>
      <Track />
    </div>
  )
}
