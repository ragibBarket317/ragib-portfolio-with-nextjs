'use client'

import { motion } from 'framer-motion'
import {
  GraduationCap,
  Layers,
  LayoutDashboard,
  Radio,
  ShoppingCart,
} from 'lucide-react'
import { type MouseEvent } from 'react'
import { SectionHeading } from './SectionHeading'

const services = [
  {
    Icon: Layers,
    title: 'Full Stack Web Apps',
    text: 'End-to-end applications with React.js and Next.js on the front, Node.js, Express and MongoDB behind them, with REST APIs and JWT authentication.',
    tags: ['React.js', 'Next.js', 'Node.js'],
  },
  {
    Icon: LayoutDashboard,
    title: 'Dashboards & Analytics',
    text: 'Data-heavy admin and review dashboards with server-side filtering, pagination, debounced search, charts and CSV export.',
    tags: ['Charts', 'Filtering', 'CSV export'],
  },
  {
    Icon: Radio,
    title: 'IoT Solutions',
    text: 'Node.js telemetry pipelines for LoRa sensor data with cron jobs and state management, plus monitoring dashboards with downtime analytics and interactive maps.',
    tags: ['LoRa', 'Node.js', 'Maps'],
  },
  {
    Icon: ShoppingCart,
    title: 'E-commerce & SaaS',
    text: 'Customer-facing storefronts and SaaS platforms using SSR, CSR and SSG for speed and SEO, with payments and analytics tracking.',
    tags: ['SSR/SSG', 'SEO', 'Payments'],
  },
]

const facts = [
  { value: '2+', label: 'Years experience' },
  { value: '4', label: 'Companies' },
  { value: '22k+', label: 'Records managed' },
]

function spotlight(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
}

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute right-0 top-1/4 -z-10 h-80 w-80 rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="container">
        <SectionHeading eyebrow="About me" title="What I Do" />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          {/* About card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-500/50 via-white/10 to-cyan-400/40 p-px lg:col-span-5"
          >
            <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-1px)] bg-[#0b0b12] p-6 sm:p-8">
              <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-violet-600/25 blur-[90px]" />

              <h3 className="relative font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                A software engineer who{' '}
                <span className="gradient-text">ships end to end.</span>
              </h3>
              <p className="relative mt-4 leading-relaxed text-gray-400">
                I build scalable web applications, dashboards and IoT solutions
                with React.js, Next.js and Node.js. I am skilled in REST API
                integration and performance optimization, and I have worked on
                both customer-facing products and internal enterprise
                platforms.
              </p>

              <dl className="relative mt-7 grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="font-display text-2xl font-bold sm:text-3xl">
                      {f.value}
                    </dt>
                    <dd className="mt-1 text-xs text-gray-500">{f.label}</dd>
                  </div>
                ))}
              </dl>

              <div className="relative mt-auto pt-7">
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium">
                      B.Sc. in Computer Science &amp; Engineering
                    </p>
                    <p className="text-xs text-gray-500">
                      Prime University, 2022 – 2026
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Services */}
          <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7 lg:gap-6">
            {services.map(({ Icon, title, text, tags }, i) => (
              <motion.div
                key={title}
                onMouseMove={spotlight}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-violet-400/40 sm:p-7"
              >
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:radial-gradient(320px_circle_at_var(--x,50%)_var(--y,50%),rgba(139,92,246,0.16),transparent_65%)]" />

                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/30 to-fuchsia-500/20 text-violet-200 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="relative mt-5 font-display text-lg font-semibold sm:text-xl">
                  {title}
                </h3>
                <p className="relative mt-2 flex-1 text-sm leading-relaxed text-gray-400">
                  {text}
                </p>

                <ul className="relative mt-5 flex flex-wrap gap-2">
                  {tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-gray-300"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
