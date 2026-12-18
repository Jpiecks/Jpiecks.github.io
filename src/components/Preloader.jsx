import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useCountUp } from '../lib/hooks.js'

const BOOT = [
  'INIT_MODULE // JPIECK.S',
  '0x0000 MAP SEGMENTS ........ OK',
  '0x0041 LOAD PE HEADERS ...... OK',
  '0x00A6 RESOLVE IMPORTS ..... OK',
  '0x00C2 PEB PATCH ........... OK',
  '0x00F0 DBG ATTACH .......... READY',
]

export default function Preloader({ onDone }) {
  const [done, setDone] = useState(false)
  const [line, setLine] = useState(0)
  const percent = useCountUp(100, 1850, !done)

  useEffect(() => {
    if (done) return
    const id = setInterval(
      () => setLine((n) => Math.min(BOOT.length, n + 1)),
      260
    )
    return () => clearInterval(id)
  }, [done])

  useEffect(() => {
    if (percent < 100) return
    const t = setTimeout(() => setDone(true), 260)
    return () => clearTimeout(t)
  }, [percent])

  useEffect(() => {
    if (!done) return
    const t = setTimeout(onDone, 900)
    return () => clearTimeout(t)
  }, [done, onDone])

  const binary = Array.from({ length: 74 }, (_, i) =>
    ((i * 37 + percent * 3) % 2 ? '1' : '0') + (i % 8 === 7 ? ' ' : '')
  ).join('')

  return (
    <AnimatePresence>
      <motion.div
        key="preloader"
        className="fixed inset-0 z-[200] flex flex-col justify-between bg-void px-5 py-5 md:px-10 md:py-8"
        initial={{ clipPath: 'inset(0 0 0% 0)' }}
        animate={done ? { clipPath: 'inset(0 0 100% 0)' } : { clipPath: 'inset(0 0 0% 0)' }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        aria-live="polite"
      >
        <div className="flex items-start justify-between">
          <span className="label text-acid">INIT_MODULE // JPIECK.S</span>
          <span className="label text-white/40">SYS: x64_DBG</span>
        </div>

        <div className="flex items-end justify-between gap-6">
          <div className="hidden max-w-xl flex-col gap-1 md:flex">
            {BOOT.map((entry, i) => (
              <motion.span
                key={entry}
                className="label text-white/45"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: i < line ? 1 : 0.12, x: i < line ? 0 : -8 }}
                transition={{ duration: 0.25 }}
              >
                {entry}
              </motion.span>
            ))}
          </div>
          <span className="text-massive font-display font-extrabold tabular-nums text-white">
            {String(percent).padStart(3, '0')}
            <span className="text-acid">%</span>
          </span>
        </div>

        <div>
          <div className="mb-3 h-px w-full bg-white/15">
            <motion.div
              className="h-px bg-acid"
              style={{ width: `${percent}%` }}
              transition={{ ease: 'linear' }}
            />
          </div>
          <div className="flex items-center justify-between gap-6">
            <span className="label hidden truncate text-white/25 md:block">{binary}</span>
            <span className="label text-acid">DECRYPTING ARCHIVE</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
