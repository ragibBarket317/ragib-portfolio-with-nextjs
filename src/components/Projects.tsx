'use client'

import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { ArrowUpRight, Github, Sparkles } from 'lucide-react'
import Image from 'next/image'
import { type MouseEvent, useRef } from 'react'
import { projects } from '@/lib/data'
import { SectionHeading } from './SectionHeading'

type Project = (typeof projects)[number]

function hostname(url: string) {
  try {
    return new URL(url).hostname
  } catch {
    return url
  }
}

function ProjectCard({
  project,
  index,
  count,
  progress,
}: {
  project: Project
  index: number
  count: number
  progress: MotionValue<number>
}) {
  const reversed = index % 2 === 1

  // As later cards slide over this one, it shrinks and dims slightly.
  const scale = useTransform(
    progress,
    [index / count, 1],
    [1, 1 - (count - 1 - index) * 0.05]
  )
  const dim = useTransform(
    progress,
    [index / count, 1],
    [1, 1 - (count - 1 - index) * 0.18]
  )

  // Mouse-follow spotlight: write cursor position into CSS variables.
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  return (
    <article
      // Desktop: each card sticks under the navbar so the next one slides over it.
      style={{ top: `${88 + index * 20}px`, zIndex: index + 1 }}
      className="lg:sticky"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        style={{ scale, opacity: dim, transformOrigin: 'top center' }}
      >
      <div
        onMouseMove={onMove}
        className="group relative overflow-hidden rounded-[1.75rem] bg-white/10 p-px shadow-2xl shadow-black/40"
      >
        {/* Animated gradient border */}
        <div className="absolute -inset-[100%] animate-[spin_6s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,#8b5cf6_90deg,#d946ef_180deg,#22d3ee_270deg,transparent_360deg)] opacity-30 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="relative overflow-hidden rounded-[calc(1.75rem-1px)] bg-[#0b0b12]">
          {/* Spotlight */}
          <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:radial-gradient(500px_circle_at_var(--x,50%)_var(--y,50%),rgba(139,92,246,0.14),transparent_60%)]" />
          {/* Corner glow */}
          <div
            className={`pointer-events-none absolute -top-24 h-64 w-64 rounded-full bg-fuchsia-600/20 blur-[90px] ${
              reversed ? '-left-24' : '-right-24'
            }`}
          />

          <div className="relative grid grid-cols-1 items-center gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:gap-8 lg:p-8">
            {/* Mockup */}
            <div
              className={`lg:col-span-7 [perspective:1400px] ${
                reversed ? 'lg:order-2' : ''
              }`}
            >
              <a
                href={project.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live demo`}
                className={`block overflow-hidden rounded-xl border border-white/15 bg-[#0d0d14] shadow-[0_30px_80px_-20px_rgba(139,92,246,0.45)] transition-transform duration-700 ease-out lg:group-hover:[transform:rotateY(0deg)_rotateX(0deg)_scale(1.02)] ${
                  reversed
                    ? 'lg:[transform:rotateY(8deg)_rotateX(2deg)]'
                    : 'lg:[transform:rotateY(-8deg)_rotateX(2deg)]'
                }`}
              >
                <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
                  </div>
                  <div className="min-w-0 flex-1 truncate rounded-md bg-white/5 px-3 py-1 text-center text-[11px] text-gray-500 sm:text-xs">
                    {hostname(project.demoLink)}
                  </div>
                </div>
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={project.image || '/placeholder.svg'}
                    alt={`${project.title} screenshot`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 640px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b12]/50 via-transparent to-transparent" />
                </div>
              </a>
            </div>

            {/* Details */}
            <div className="min-w-0 lg:col-span-5">
              <div className="flex items-center justify-between gap-4">
                <span className="font-display text-6xl font-bold leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.18)] sm:text-7xl">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {index === 0 && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-3 py-1 text-xs font-medium text-fuchsia-200">
                    <Sparkles className="h-3.5 w-3.5" />
                    Featured
                  </span>
                )}
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                <span className="gradient-text">{project.title}</span>
              </h3>
              <p className="mt-4 leading-relaxed text-gray-400">
                {project.description}
              </p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-gray-300 transition-colors hover:border-violet-400/50 hover:text-white"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={project.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Live Demo
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={project.sourceLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  <Github className="h-4 w-4" />
                  Source Code
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      </motion.div>
    </article>
  )
}

export function Projects() {
  const listRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 mx-auto h-96 max-w-4xl rounded-full bg-violet-600/10 blur-[140px]" />

      <div className="container">
        <SectionHeading eyebrow="Selected work" title="Projects" />

        <div ref={listRef} className="space-y-8 sm:space-y-12 lg:space-y-24">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              count={projects.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
