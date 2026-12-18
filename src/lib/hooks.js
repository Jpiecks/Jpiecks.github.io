import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { useMotionValue, useSpring } from 'motion/react'

let lenisInstance = null

export function useSmoothScroll({ enabled = true } = {}) {
  useEffect(() => {
    if (!enabled) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      duration: 1.15,
      lerp: 0.085,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
    })
    lenisInstance = lenis

    let frame
    const raf = (time) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
      lenisInstance = null
    }
  }, [enabled])
}

export function lockScroll(locked) {
  if (!lenisInstance) {
    document.documentElement.style.overflow = locked ? 'hidden' : ''
    return
  }
  if (locked) lenisInstance.stop()
  else lenisInstance.start()
}

export function scrollToHash(hash) {
  const target = document.querySelector(hash)
  if (!target) return
  if (lenisInstance) lenisInstance.scrollTo(target, { offset: -1, duration: 1.3 })
  else target.scrollIntoView({ behavior: 'smooth' })
}

export function scrollToTop() {
  if (lenisInstance) lenisInstance.scrollTo(0, { duration: 1.4 })
  else window.scrollTo({ top: 0, behavior: 'smooth' })
}

export function useAnchorScroll() {
  return (event, hash) => {
    event.preventDefault()
    scrollToHash(hash)
    history.replaceState(null, '', hash)
  }
}

/** Pointer position in -0.5..0.5 units, spring-damped, for parallax. */
export function useParallax(stiffness = 90, damping = 22) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness, damping, mass: 0.4 })
  const sy = useSpring(y, { stiffness, damping, mass: 0.4 })

  const onPointerMove = (event) => {
    x.set(event.clientX / window.innerWidth - 0.5)
    y.set(event.clientY / window.innerHeight - 0.5)
  }

  return { sx, sy, onPointerMove }
}

/** True when the primary input is a precise pointer (no touch). */
export function useFinePointer() {
  const [fine, setFine] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setFine(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return fine
}

export function useCountUp(target, duration = 1900, active = true) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target)
      return
    }
    let frame
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(Math.round(eased * target))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, duration, active])

  return value
}

/** Magnetic pull: returns a ref and motion values for an inner element. */
export function useMagnetic(strength = 26) {
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 160, damping: 18, mass: 0.5 })
  const y = useSpring(my, { stiffness: 160, damping: 18, mass: 0.5 })

  const onPointerMove = (event) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const dx = (event.clientX - (rect.left + rect.width / 2)) / rect.width
    const dy = (event.clientY - (rect.top + rect.height / 2)) / rect.height
    mx.set(dx * strength)
    my.set(dy * strength)
  }

  const reset = () => {
    mx.set(0)
    my.set(0)
  }

  return { ref, x, y, onPointerMove, reset }
}
