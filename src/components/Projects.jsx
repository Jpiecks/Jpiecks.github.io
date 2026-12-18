import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { ArrowUpRight, Crosshair } from 'lucide-react'
import { PROJECTS } from '../data/site.js'

const ease = [0.16, 1, 0.3, 1]

function SectionHead({ index, title, kicker }) {
  return (
    <div className="mb-10 flex items-end justify-between gap-6 px-5 md:mb-16 md:px-10">
      <div className="flex min-w-0 flex-col gap-3">
        <span className="label flex items-center gap-2 text-acid">
          <Crosshair size={12} strokeWidth={2.4} /> {kicker}
        </span>
        <h2 className="text-section font-display font-extrabold uppercase text-white">
          {title}
          <span className="ml-3 align-super font-mono text-[0.22em] tracking-normal text-acid">
            [{index}]
          </span>
        </h2>
      </div>
      <span className="label hidden shrink-0 pb-2 text-right text-white/30 lg:block">
        0x0{index} // ARCHIVE
      </span>
    </div>
  )
}

function Card({ project, i, total }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const isExternal = /^https?:/i.test(project.href)

  const span =
    total <= 2
      ? i === 0
        ? 'lg:col-span-7'
        : 'lg:col-span-5'
      : i === 0
        ? 'lg:col-span-7'
        : i === 1
          ? 'lg:col-span-5'
          : 'lg:col-span-12'

  return (
    <motion.a
      ref={ref}
      href={project.href}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      data-cursor="VIEW SOURCE"
      data-cursor-kind="external"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease, delay: i * 0.08 }}
      className={`group relative flex flex-col justify-between overflow-hidden border border-white/12 bg-deep p-6 md:p-8 ${span}`}
    >
      {/* hover fill */}
      <span className="pointer-events-none absolute inset-0 translate-y-full bg-acid transition-transform duration-[600ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0" />

      {/* corner crosshairs appear on hover */}
      {['left-3 top-3', 'right-3 top-3', 'left-3 bottom-3', 'right-3 bottom-3'].map((pos) => (
        <span
          key={pos}
          className={`pointer-events-none absolute ${pos} text-void opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
        >
          +
        </span>
      ))}

      <div className="relative z-10 flex items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <span className="label text-white/40 transition-colors group-hover:text-void/60">
            PROJECT {project.index} //
          </span>
          <h3 className="font-display text-[clamp(1rem,4.6vw,1.9rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.03em] text-white transition-colors duration-300 group-hover:text-void lg:text-[clamp(1.1rem,1.9vw,2.6rem)]">
            {project.name}
          </h3>
        </div>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/20 text-acid transition-colors duration-300 group-hover:border-void group-hover:text-void">
          <ArrowUpRight size={15} strokeWidth={2.4} />
        </span>
      </div>

      <p className="relative z-10 mt-8 max-w-[52ch] text-[0.86rem] leading-[1.65] text-white/55 transition-colors duration-300 group-hover:text-void/80 md:text-[0.92rem]">
        {project.description}
      </p>

      <div className="relative z-10 mt-8 flex flex-wrap items-center gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="label border border-white/15 px-2.5 py-1.5 text-white/70 transition-colors duration-300 group-hover:border-void/30 group-hover:text-void"
          >
            [{tag}]
          </span>
        ))}
      </div>

      <div className="relative z-10 mt-8 flex items-center justify-between border-t border-white/10 pt-4 transition-colors duration-300 group-hover:border-void/25">
        <span className="label text-white/35 transition-colors group-hover:text-void/60">
          {project.credit ?? project.kind}
        </span>
        <span className="label flex items-center gap-1.5 text-acid transition-colors duration-300 group-hover:text-void">
          VIEW SOURCE
          <span className="transition-transform duration-300 group-hover:translate-x-1">-&gt;</span>
        </span>
      </div>
    </motion.a>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative border-b border-white/10 py-16 md:py-24">
      <SectionHead index="02" title="Projects" kicker="TOOLING // RESEARCH" />
      <div className="grid grid-cols-1 gap-4 px-5 md:gap-5 md:px-10 lg:grid-cols-12">
        {PROJECTS.map((project, i) => (
          <Card key={project.name} project={project} i={i} total={PROJECTS.length} />
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 px-5 md:px-10">
        <span className="label text-white/30">TOTAL BUILDS: 0{PROJECTS.length}</span>
        <span className="label text-white/30">STATUS: <span className="text-acid">ACTIVE</span></span>
      </div>
    </section>
  )
}
