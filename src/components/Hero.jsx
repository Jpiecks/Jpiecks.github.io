import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { ArrowDown } from 'lucide-react'
import { SUBTITLE, HERO_META_LEFT } from '../data/site.js'
import { useParallax } from '../lib/hooks.js'

const ease = [0.16, 1, 0.3, 1]

export default function Hero({ ready }) {
  const { sx, sy, onPointerMove } = useParallax(70, 20)
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const typeY = useTransform(scrollYProgress, [0, 1], ['0%', '26%'])
  const visorY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%'])
  const visorScale = useTransform(scrollYProgress, [0, 1], [1, 1.06])
  const fade = useTransform(scrollYProgress, [0, 0.9], [1, 0])

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onPointerMove}
      className="relative flex min-h-[100svh] flex-col overflow-clip pt-16 md:pt-[72px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '25% 100%, 100% 25%',
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-white/[0.07]" />

      {/* stage */}
      <div className="relative flex flex-1 flex-col items-center justify-center">
        <div className="relative flex w-full items-center justify-center">
          {/* stacked wordmark */}
          <motion.div
            className="pointer-events-none absolute inset-0 -translate-y-0 px-2"
            style={{ y: typeY }}
            aria-hidden="true"
          >
            <motion.div
              initial={{ y: '45%', opacity: 0 }}
              animate={ready ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 1.1, ease, delay: 0.1 }}
              className="flex h-full flex-col items-center justify-center"
            >
              <span className="text-massive block w-full whitespace-nowrap text-center font-display font-extrabold uppercase leading-[0.78] tracking-[-0.055em] text-white">
                JPIECK.S
              </span>
              <span className="text-massive block w-full whitespace-nowrap text-center font-display font-extrabold uppercase leading-[0.78] tracking-[-0.055em] outline-type">
                JPIECK.S
              </span>
            </motion.div>
          </motion.div>

          {/* visor */}
          <motion.div
            className="relative z-10 w-[min(74vw,430px)] md:w-[min(44vw,560px)]"
            style={{ y: visorY, scale: visorScale }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.93 }}
              animate={ready ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1.2, ease, delay: 0.3 }}
            >
              <motion.div
                style={{ x: sx, y: sy }}
                animate={{ translateY: [0, -9, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                className="relative"
              >
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 h-[58%] w-[58%] -translate-x-1/2 -translate-y-1/2 bg-acid/20 blur-[80px]"
                />
                <img
                  src="./brand/visor.png"
                  alt="Jpieck.s mecha visor emblem"
                  className="relative z-10 w-full select-none drop-shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
                  draggable="false"
                  width={1400}
                  height={1400}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        <motion.p
          className="label relative z-20 mt-6 max-w-[92vw] px-5 text-center text-white/60 md:mt-8"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ delay: 0.85, duration: 0.8 }}
        >
          {SUBTITLE.toUpperCase()}
        </motion.p>
      </div>

      {/* metadata rail */}
      <motion.div
        className="relative z-20 grid grid-cols-2 items-end gap-4 px-5 pb-5 md:grid-cols-3 md:px-10 md:pb-8"
        style={{ opacity: fade }}
      >
        <div className="flex flex-col gap-1.5">
          <span className="label flex items-center gap-2 text-acid">
            <span className="inline-block h-px w-6 bg-acid" /> SYS: ONLINE
          </span>
          {HERO_META_LEFT.map((line) => (
            <span key={line} className="label hidden text-white/35 sm:block">
              {line}
            </span>
          ))}
          <span className="label text-white/35 sm:hidden">{HERO_META_LEFT[0]}</span>
        </div>

        <a
          href="#projects"
          className="group hidden flex-col items-center gap-2 self-end justify-self-center md:flex"
          data-cursor="SCROLL"
        >
          <span className="label text-white/45">SCROLL // 0x01</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-8 w-8 items-center justify-center border border-white/20 text-acid transition-colors group-hover:border-acid"
          >
            <ArrowDown size={13} strokeWidth={2.4} />
          </motion.span>
        </a>

        <div className="flex flex-col items-end gap-1.5 text-right">
          <span className="label text-white/35">0x02 // ANTI-DEBUG</span>
          <span className="label text-white/35">0x03 // KVM EVASION</span>
          <span className="label text-acid">BUILD 2026.04</span>
        </div>
      </motion.div>

      <span className="pointer-events-none absolute left-5 top-1/2 hidden -translate-y-1/2 text-white/25 md:block">+</span>
      <span className="pointer-events-none absolute right-5 top-1/2 hidden -translate-y-1/2 text-white/25 md:block">+</span>
    </section>
  )
}
