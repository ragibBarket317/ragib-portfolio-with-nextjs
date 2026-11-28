'use client'

import { motion } from 'framer-motion'
import {
  Bot,
  Braces,
  Code2,
  Database,
  Palette,
  Server,
  Wrench,
} from 'lucide-react'
import { skills } from '@/lib/data'
import { SectionHeading } from './SectionHeading'

type Meta = { icon: typeof Code2; span: string; accent: string; big?: boolean }

// Bento layout: spans are written out in full so Tailwind can see them.
const meta: Record<string, Meta> = {
  frontend: {
    icon: Code2,
    span: 'md:col-span-2 lg:col-span-7',
    accent: 'from-violet-500/25',
    big: true,
  },
  backend: {
    icon: Server,
    span: 'lg:col-span-5',
    accent: 'from-fuchsia-500/20',
    big: true,
  },
  languages: {
    icon: Braces,
    span: 'lg:col-span-4',
    accent: 'from-cyan-400/20',
  },
  database: {
    icon: Database,
    span: 'lg:col-span-4',
    accent: 'from-emerald-400/15',
  },
  'UI/UX': {
    icon: Palette,
    span: 'lg:col-span-4',
    accent: 'from-pink-400/20',
  },
  tools: {
    icon: Wrench,
    span: 'md:col-span-2 lg:col-span-8',
    accent: 'from-violet-500/20',
  },
  'AI tools': {
    icon: Bot,
    span: 'md:col-span-2 lg:col-span-4',
    accent: 'from-cyan-400/20',
  },
}

// Fixed order so each desktop row adds up to 12 columns.
const order = [
  'frontend',
  'backend',
  'languages',
  'database',
  'UI/UX',
  'tools',
  'AI tools',
]

const marquee = [
  'React.js',
  'Next.js',
  'Node.js',
  'TypeScript',
  'Tailwind CSS',
  'MongoDB',
  'Express.js',
  'Redux Toolkit',
  'TanStack Query',
  'MySQL',
  'Figma',
  'Git',
]

export function Skills() {
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.04, delayChildren: 0.1 } },
  }
  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 mx-auto h-72 max-w-3xl rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="container">
        <SectionHeading eyebrow="What I work with" title="My Skills" />
      </div>

      {/* Marquee */}
      <div
        className="mb-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)] sm:mb-16"
        aria-hidden="true"
      >
        <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
          {[...marquee, ...marquee].map((name, i) => (
            <span
              key={i}
              className="whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-5 py-2 text-sm font-medium text-gray-300"
            >
              {name}
            </span>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-12">
          {order.map((category) => {
            const items = skills[category as keyof typeof skills]
            const m = meta[category]
            const Icon = m?.icon ?? Code2
            return (
              <motion.div
                key={category}
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-60px' }}
                className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-violet-400/40 sm:p-7 ${m?.span ?? ''}`}
              >
                {/* Hover glow */}
                <div
                  className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${m?.accent ?? 'from-violet-500/20'} to-transparent opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
                />

                <div className="relative mb-6 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-violet-300 transition-transform duration-300 group-hover:scale-110 group-hover:text-fuchsia-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-semibold first-letter:uppercase sm:text-xl">
                      {category}
                    </h3>
                  </div>
                  <span className="rounded-full bg-white/5 px-2.5 py-1 text-xs tabular-nums text-gray-500">
                    {String(items.length).padStart(2, '0')}
                  </span>
                </div>

                <div className="relative flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <motion.span
                      key={skill}
                      variants={item}
                      className={`rounded-xl border border-white/10 bg-white/[0.04] text-gray-300 transition-colors hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-white ${
                        m?.big ? 'px-3.5 py-2 text-sm' : 'px-3 py-1.5 text-sm'
                      }`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
