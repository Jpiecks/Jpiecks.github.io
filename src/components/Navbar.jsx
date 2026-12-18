import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, X } from 'lucide-react'
import { CONTACT_EMAIL, NAV } from '../data/site.js'
import { scrollToHash, scrollToTop } from '../lib/hooks.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  const go = (event, href) => {
    if (href.startsWith('#')) {
      event.preventDefault()
      setOpen(false)
      scrollToHash(href)
    }
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] border-b transition-colors duration-300 ${
          scrolled
            ? 'border-white/10 bg-void/85 backdrop-blur-md'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="flex h-16 items-center justify-between px-5 md:h-[72px] md:px-10">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              scrollToTop()
            }}
            className="group flex items-center gap-2.5"
            data-cursor="TOP"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping bg-acid opacity-70" />
              <span className="relative h-2 w-2 bg-acid" />
            </span>
            <span className="font-display text-[1.05rem] font-extrabold tracking-[-0.02em] text-white">
              JPIECK.S
            </span>
          </a>

          <div className="label hidden items-center gap-3 text-white/40 lg:flex">
            <span className="text-acid">SYS: ONLINE</span>
            <span className="text-white/20">//</span>
            <span>x64_DBG</span>
            <span className="text-white/20">//</span>
            <span className="tabular-nums">{new Date().getFullYear()}</span>
          </div>

          <div className="hidden items-center gap-7 md:flex">
            <nav className="flex items-center gap-6" aria-label="Primary">
              {NAV.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => go(e, item.href)}
                  className="label relative text-white/70 transition-colors hover:text-white"
                  data-cursor="OPEN"
                >
                  {item.label.toUpperCase()}
                  <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-acid transition-all duration-300 group-hover:w-full hover:w-full" />
                </a>
              ))}
            </nav>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="label group flex items-center gap-2 bg-acid px-4 py-2.5 font-bold text-void transition-colors hover:bg-white"
              data-cursor="MAIL"
            >
              GET IN TOUCH
              <ArrowUpRight
                size={13}
                strokeWidth={2.6}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="label flex items-center gap-2 border border-white/20 px-3 py-2 text-white md:hidden"
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            {open ? 'CLOSE' : 'MENU'}
            <span className="flex flex-col gap-1">
              <span className="block h-px w-4 bg-current" />
              <span className="block h-px w-4 bg-current" />
            </span>
          </button>
        </div>
        <div className="h-px w-full bg-white/10" />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[99] flex flex-col justify-between bg-void px-5 pb-8 pt-24 md:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className="flex flex-col" aria-label="Mobile">
              {[...NAV, { label: 'Contact', href: '#contact' }].map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => go(e, item.href)}
                  className="group flex items-baseline justify-between border-b border-white/10 py-5"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.05, duration: 0.4 }}
                >
                  <span className="font-display text-4xl font-extrabold uppercase tracking-[-0.03em] text-white">
                    {item.label}
                  </span>
                  <span className="label text-white/30">
                    0x0{i + 1}
                  </span>
                </motion.a>
              ))}
            </nav>
            <div className="flex items-center justify-between">
              <a href={`mailto:${CONTACT_EMAIL}`} className="label text-acid">
                {CONTACT_EMAIL}
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="label flex items-center gap-2 text-white/50"
              >
                CLOSE <X size={12} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
