'use client'

import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Facebook,
  Github,
  Linkedin,
} from 'lucide-react'
import Image from 'next/image'

const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/ragibBarket317',
    Icon: Github,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ragib-barket-a6b675215',
    Icon: Linkedin,
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/rb.ragib',
    Icon: Facebook,
  },
]

const stats = [
  { value: '2+', label: 'Years experience' },
  { value: '4', label: 'Companies' },
  { value: '22k+', label: 'Records managed' },
]

const techChips = [
  { label: 'React', className: 'left-[2%] top-[14%] animate-float' },
  { label: 'Next.js', className: 'right-[0%] top-[12%] animate-float-slow' },
  { label: 'Node.js', className: 'left-[-2%] bottom-[22%] animate-float-slow' },
  { label: 'MongoDB', className: 'bottom-[2%] left-[28%] animate-float' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-0 lg:pt-24"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
      </div>

      <div className="container grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
        {/* Text */}
        <motion.div
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.1 }}
          className="order-2 text-center lg:order-1 lg:text-left"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-gray-300 sm:text-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping2 rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for new opportunities
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-6 font-display text-[2.5rem] font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-[3.4rem] xl:text-7xl"
          >
            Hi, I&apos;m <span className="gradient-text">Ragib Barket</span>
            <span className="mt-2 block text-[1.6rem] font-semibold text-gray-300 sm:text-4xl lg:text-4xl xl:text-5xl">
              Software Engineer
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg lg:mx-0"
          >
            Building scalable web applications, dashboards and IoT solutions with React.js, Next.js and Node.js. Skilled in REST API integration, performance optimization and customer-facing and enterprise platforms.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start"
          >
            <a href="#projects" className="btn-primary">
              View my work
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="https://docs.google.com/document/d/11myWxdJk56IH0uZuSVarwhB8TYtIAyptoSDcGBcdPG8/edit?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <Download className="h-4 w-4" />
              My Resume
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex items-center justify-center gap-3 lg:justify-start"
          >
            {socials.map(({ label, href, Icon }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.92 }}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition-colors hover:border-violet-400/50 hover:text-white"
              >
                <Icon className="h-5 w-5" />
              </motion.a>
            ))}
          </motion.div>

          <motion.dl
            variants={fadeUp}
            className="mx-auto mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-6 lg:mx-0"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-2xl font-bold sm:text-3xl">
                  {s.value}
                </dt>
                <dd className="mt-1 text-xs text-gray-500 sm:text-sm">
                  {s.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative order-1 mx-auto aspect-square w-full max-w-[260px] sm:max-w-[320px] lg:order-2 lg:max-w-[400px] xl:max-w-[440px]"
        >
          {/* Soft glow */}
          <div className="absolute inset-[8%] rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 opacity-50 blur-3xl" />

          {/* Orbit rings */}
          <div className="absolute inset-0 rounded-full border border-dashed border-white/15 animate-[spin_40s_linear_infinite]" />
          <div className="absolute inset-[7%] rounded-full border border-white/10" />

          {/* Rotating gradient ring + photo */}
          <div className="absolute inset-[12%]">
            <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#8b5cf6,#d946ef,#22d3ee,#8b5cf6)] animate-[spin_8s_linear_infinite]" />
            <div className="absolute inset-[3px] overflow-hidden rounded-full bg-[#0d0d14] sm:inset-1">
              <Image
                src="/rbm.png"
                alt="Portrait of Ragib Barket"
                fill
                priority
                sizes="(max-width: 640px) 220px, (max-width: 1024px) 280px, 340px"
                className="rounded-full object-cover object-top"
              />
              <div className="absolute inset-0 rounded-full bg-gradient-to-t from-[#07070b]/40 via-transparent to-transparent" />
            </div>
          </div>

          {/* Floating chips */}
          {techChips.map((c) => (
            <span
              key={c.label}
              className={`absolute z-10 rounded-full border border-white/15 bg-[#12121c]/80 px-2.5 py-1 text-[11px] font-medium shadow-xl backdrop-blur sm:px-3.5 sm:py-1.5 sm:text-xs ${c.className}`}
            >
              {c.label}
            </span>
          ))}

          {/* Experience badge */}
          <div className="absolute -bottom-2 right-0 z-10 rounded-2xl border border-white/15 bg-[#12121c]/80 px-4 py-2.5 shadow-xl backdrop-blur sm:bottom-2 sm:right-[-4%]">
            <p className="font-display text-xl font-bold leading-none sm:text-2xl">
              2+ <span className="gradient-text">yrs</span>
            </p>
            <p className="mt-1 text-[10px] text-gray-400 sm:text-xs">
              Building for the web
            </p>
          </div>
        </motion.div>
      </div>

      <a
        href="#skills"
        aria-label="Scroll to skills"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-gray-500 transition-colors hover:text-white lg:block"
      >
        <ArrowDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  )
}
