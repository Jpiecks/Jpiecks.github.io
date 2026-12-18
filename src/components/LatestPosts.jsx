import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { ArrowUpRight, Crosshair } from 'lucide-react'
import { POSTS } from '../data/site.js'

const ease = [0.16, 1, 0.3, 1]

function Row({ post, i }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease, delay: i * 0.05 }}
    >
      <a
        href={post.href}
        target="_blank"
        rel="noreferrer noopener"
        data-cursor="READ"
        data-cursor-kind="external"
        className="group relative grid grid-cols-[auto_1fr_auto] items-start gap-x-4 gap-y-2 border-t border-white/12 px-5 py-5 transition-colors duration-300 hover:bg-acid md:grid-cols-[7rem_1fr_7rem_1.5rem] md:items-center md:gap-6 md:px-10 md:py-6"
      >
        {/* left date + index */}
        <span className="label tabular-nums text-white/40 transition-colors group-hover:text-void/70 md:order-1">
          {post.date}
        </span>

        {/* title + summary */}
        <span className="col-span-2 flex flex-col gap-1.5 md:order-2 md:col-span-1">
          <span className="font-display text-[1.15rem] font-bold uppercase leading-[1.08] tracking-[-0.02em] text-white transition-colors duration-300 group-hover:text-void md:text-[1.55rem]">
            {post.title}
          </span>
          <span className="max-w-[64ch] text-[0.78rem] leading-[1.55] text-white/40 transition-colors duration-300 group-hover:text-void/75">
            {post.summary}
          </span>
        </span>

        {/* tag */}
        <span className="label justify-self-end border border-white/15 px-2 py-1 text-white/60 transition-colors duration-300 group-hover:border-void/30 group-hover:text-void md:order-3 md:justify-self-start">
          [{post.tag}]
        </span>

        {/* arrow */}
        <span className="hidden justify-self-end text-acid transition-all duration-300 group-hover:translate-x-1 group-hover:text-void md:order-4 md:block">
          <ArrowUpRight size={16} strokeWidth={2.2} />
        </span>
      </a>
    </motion.li>
  )
}

export default function LatestPosts() {
  return (
    <section id="latest" className="relative border-b border-white/10 py-16 md:py-24">
      <div className="mb-10 flex items-end justify-between gap-6 px-5 md:mb-16 md:px-10">
        <div className="flex flex-col gap-3">
          <span className="label flex items-center gap-2 text-acid">
            <Crosshair size={12} strokeWidth={2.4} /> RESEARCH // WRITEUPS
          </span>
          <h2 className="text-section font-display font-extrabold uppercase text-white">
            Latest
            <span className="ml-3 align-super font-mono text-[0.22em] tracking-normal text-acid">
              [06]
            </span>
          </h2>
        </div>
        <span className="label hidden shrink-0 pb-2 text-right text-white/30 md:block">
          0x06 // LOG_STREAM
        </span>
      </div>

      <ul className="border-b border-white/12">
        {POSTS.map((post, i) => (
          <Row key={post.date + post.title} post={post} i={i} />
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 px-5 md:px-10">
        <span className="label text-white/30">SHOWING 06 // 06</span>
        <a
          href="https://jpiecks.github.io/Jpieck.s/"
          target="_blank"
          rel="noreferrer noopener"
          className="label group flex items-center gap-2 text-acid"
          data-cursor="ARCHIVE"
          data-cursor-kind="external"
        >
          OPEN FULL ARCHIVE
          <span className="transition-transform duration-300 group-hover:translate-x-1">-&gt;</span>
        </a>
      </div>
    </section>
  )
}
