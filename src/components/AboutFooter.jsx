import { motion, useInView } from 'motion/react'
import { useRef, useState } from 'react'
import { CONTACT_EMAIL, NAV, BIO } from '../data/site.js'
import { useMagnetic, scrollToTop, scrollToHash } from '../lib/hooks.js'

const ease = [0.16, 1, 0.3, 1]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" ref={ref} className="relative border-b border-white/10 py-16 md:py-24">
      <div className="grid grid-cols-1 gap-10 px-5 md:grid-cols-12 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease }}
          className="flex flex-col gap-4 md:col-span-4"
        >
          <span className="label flex items-center gap-2 text-acid">
            <span className="inline-block h-px w-6 bg-acid" /> 0x00 // OPERATOR
          </span>
          <h2 className="font-display text-[clamp(1.5rem,3.6vw,3.4rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em]">
            Jpieck.s
          </h2>
          <div className="label flex flex-col gap-1.5 text-white/35">
            <span>ROLE: NETWORK / SECURITY</span>
            <span>FOCUS: NETWORKING / MALWARE</span>
            <span>ENV: x64_DBG / KVM / WIRESHARK</span>
            <span className="text-acid">STATUS: ONLINE</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease, delay: 0.1 }}
          className="md:col-span-8"
        >
          <p className="max-w-[48ch] text-[1.05rem] leading-[1.6] text-white/80 md:text-[1.35rem] md:leading-[1.5]">
            {BIO}
          </p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-5">
            <span className="label text-white/35">DOMAINS</span>
            <span className="label text-white/70">NETWORKING</span>
            <span className="label text-white/70">SYSTEMS / INFRA</span>
            <span className="label text-white/70">MALWARE ANALYSIS</span>
            <span className="label text-white/70">CTF</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export function ContactCTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const magnetic = useMagnetic(30)
  const [hover, setHover] = useState(false)

  return (
    <section id="contact" ref={ref} className="relative overflow-clip border-b border-white/10">
      <div className="px-5 pt-16 pb-10 md:px-10 md:pt-24">
        <div className="mb-6 flex items-center justify-between gap-4">
          <span className="label text-acid">0x07 // TRANSMIT</span>
          <span className="label text-white/30">SECURE CHANNEL READY</span>
        </div>

        <motion.a
          ref={magnetic.ref}
          href={`mailto:${CONTACT_EMAIL}`}
          data-cursor="SEND MAIL"
          onPointerMove={magnetic.onPointerMove}
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => {
            setHover(false)
            magnetic.reset()
          }}
          className="group relative block"
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease }}
        >
          <motion.span style={{ x: magnetic.x, y: magnetic.y }} className="block">
            <span
              className="block text-cta font-display font-extrabold uppercase leading-[0.8] tracking-[-0.045em] transition-colors duration-500"
              style={{ color: hover ? '#D2FF00' : '#FFFFFF' }}
            >
              GET IN
            </span>
            <span
              className="block text-cta font-display font-extrabold uppercase leading-[0.8] tracking-[-0.045em] transition-colors duration-500"
              style={{ color: hover ? '#D2FF00' : 'transparent', WebkitTextStroke: hover ? '0' : '1.4px rgba(255,255,255,0.85)' }}
            >
              TOUCH
            </span>
          </motion.span>

          <span className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
            <span className="label text-white/55 transition-colors group-hover:text-acid">
              {CONTACT_EMAIL}
            </span>
            <span className="label flex items-center gap-2 text-white/45">
              OPEN MAIL CLIENT <span className="text-acid">-&gt;</span>
            </span>
          </span>
        </motion.a>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="relative bg-void px-5 pb-6 pt-6 md:px-10">
      <div className="flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-5 md:flex-row md:items-center">
        <span className="label text-white/40">© 2026 JPIECK.S</span>

        <nav className="flex flex-wrap items-center gap-5" aria-label="Footer">
          {NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                e.preventDefault()
                scrollToHash(item.href)
              }}
              className="label text-white/50 transition-colors hover:text-acid"
            >
              {item.label.toUpperCase()}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={scrollToTop}
          className="label group flex items-center gap-2 text-white/50 transition-colors hover:text-acid"
        >
          BACK TO TOP
          <span className="transition-transform duration-300 group-hover:-translate-y-1">↑</span>
        </button>
      </div>
    </footer>
  )
}
