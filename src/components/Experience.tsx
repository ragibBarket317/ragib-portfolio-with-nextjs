'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Briefcase, Calendar, CheckCircle2, GraduationCap } from 'lucide-react'
import { experiences, education } from '@/lib/data'
import { SectionHeading } from './SectionHeading'

type Tab = 'experience' | 'education'

type Item = {
  key: string
  title: string
  subtitle: string
  duration: string
  current: boolean
  points: string[]
}

const experienceItems: Item[] = experiences.map((e) => ({
  key: `${e.title}-${e.company}`,
  // In the list the company leads; the role is the secondary line.
  title: e.company,
  subtitle: e.title,
  duration: e.duration,
  current: /present/i.test(e.duration),
  points: e.description,
}))

const educationItems: Item[] = education.map((e) => ({
  key: e.institution,
  title: e.institution,
  subtitle: e.degree,
  duration: e.duration,
  current: /present/i.test(e.duration),
  points: [e.content],
}))

const tabs: { id: Tab; label: string; Icon: typeof Briefcase }[] = [
  { id: 'experience', label: 'Experience', Icon: Briefcase },
  { id: 'education', label: 'Education', Icon: GraduationCap },
]

function MasterDetail({
  items,
  icon: Icon,
  group,
}: {
  items: Item[]
  icon: typeof Briefcase
  group: string
}) {
  const [selected, setSelected] = useState(0)
  const item = items[selected]

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-8">
      {/* List: horizontal scroll on mobile, vertical on desktop */}
      <div
        role="tablist"
        aria-orientation="vertical"
        className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-7 sm:px-7 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((it, i) => {
          const active = i === selected
          return (
            <button
              key={it.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(i)}
              className={`group relative w-[78%] shrink-0 snap-start overflow-hidden rounded-2xl border p-4 text-left transition-colors sm:w-[55%] lg:w-full ${
                active
                  ? 'border-violet-400/40 bg-white/[0.06]'
                  : 'border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId={`${group}-bar`}
                  className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-violet-400 to-fuchsia-400"
                  transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                />
              )}
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-gray-500">{it.duration}</span>
                {it.current && (
                  <span className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Current
                  </span>
                )}
              </div>
              <p
                className={`mt-2 font-display font-semibold leading-snug transition-colors ${
                  active ? 'text-white' : 'text-gray-300'
                }`}
              >
                {it.title}
              </p>
              <p className="mt-0.5 text-sm text-gray-500">{it.subtitle}</p>
            </button>
          )
        })}
      </div>

      {/* Detail panel */}
      <div className="relative min-h-[320px] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-600/20 blur-[90px]" />
        <AnimatePresence mode="wait">
          <motion.div
            key={item.key}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.25 }}
            className="relative"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/30 to-fuchsia-500/20 text-violet-200">
                <Icon className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-2xl font-bold leading-tight sm:text-3xl">
                  <span className="gradient-text">{item.subtitle}</span>
                </h3>
                <p className="mt-1 text-gray-300">{item.title}</p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 text-xs text-gray-400">
                <Calendar className="h-3.5 w-3.5" />
                {item.duration}
              </span>
              {item.current && (
                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
                  Current
                </span>
              )}
              <span className="ml-auto text-xs tabular-nums text-gray-600">
                {String(selected + 1).padStart(2, '0')} /{' '}
                {String(items.length).padStart(2, '0')}
              </span>
            </div>

            <ul className="mt-6 space-y-3">
              {item.points.map((point, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.06 }}
                  className="flex gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-4 text-sm leading-relaxed text-gray-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                  <span>{point}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export function Experience() {
  const [activeTab, setActiveTab] = useState<Tab>('experience')

  return (
    <section id="resume" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute left-0 top-1/3 -z-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="container">
        <SectionHeading eyebrow="My journey" title="My Resume" />

        {/* Tabs with sliding indicator */}
        <div className="mb-8 flex justify-center sm:mb-10">
          <div
            className="relative inline-flex rounded-full border border-white/10 bg-white/5 p-1"
            role="tablist"
          >
            {tabs.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={activeTab === id}
                onClick={() => setActiveTab(id)}
                className={`relative z-10 inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                  activeTab === id ? 'text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                {activeTab === id && (
                  <motion.span
                    layoutId="resume-tab"
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 shadow-lg shadow-violet-500/30"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* key remounts the panel so selection resets when switching tabs */}
        {activeTab === 'experience' ? (
          <MasterDetail
            key="experience"
            items={experienceItems}
            icon={Briefcase}
            group="exp"
          />
        ) : (
          <MasterDetail
            key="education"
            items={educationItems}
            icon={GraduationCap}
            group="edu"
          />
        )}
      </div>
    </section>
  )
}
