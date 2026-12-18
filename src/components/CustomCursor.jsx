import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

/**
 * Neon dot + trailing ring. Expands into a labelled pill when it sits over an
 * element carrying [data-cursor]. Pointer-precise devices only.
 */
export default function CustomCursor({ enabled }) {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 260, damping: 26, mass: 0.35 })
  const ringY = useSpring(y, { stiffness: 260, damping: 26, mass: 0.35 })
  const dotX = useSpring(x, { stiffness: 900, damping: 40, mass: 0.2 })
  const dotY = useSpring(y, { stiffness: 900, damping: 40, mass: 0.2 })

  const [label, setLabel] = useState(null)
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('has-custom-cursor')

    const onMove = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)

      const target = e.target.closest?.('[data-cursor]')
      if (target) {
        setLabel({
          text: target.getAttribute('data-cursor') || 'VIEW',
          external: target.getAttribute('data-cursor-kind') === 'external',
        })
      } else {
        setLabel(null)
      }
    }
    const onLeave = () => setVisible(false)
    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.addEventListener('mouseleave', onLeave)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[150] hidden md:block" aria-hidden="true">
      <motion.div
        className="absolute left-0 top-0"
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.86 : 1,
        }}
        transition={{ duration: 0.2 }}
      >
        <motion.div
          className="flex items-center justify-center border border-acid/70"
          animate={
            label
              ? { width: 96, height: 32, marginLeft: -48, marginTop: -16, backgroundColor: 'rgba(210,255,0,1)' }
              : { width: 34, height: 34, marginLeft: -17, marginTop: -17, backgroundColor: 'rgba(210,255,0,0)' }
          }
          transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        >
          <motion.span
            className="label whitespace-nowrap font-bold text-void"
            animate={{ opacity: label ? 1 : 0, scale: label ? 1 : 0.7 }}
            transition={{ duration: 0.15 }}
          >
            {label?.text}
            {label?.external ? ' \u2197' : ''}
          </motion.span>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 bg-acid"
        style={{ x: dotX, y: dotY }}
        animate={{ opacity: label ? 0 : visible ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      />
    </div>
  )
}
