'use client'

import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { type FormEvent, type ChangeEvent, useState } from 'react'
import { SectionHeading } from './SectionHeading'

const EMAIL = 'ragibrahman86317@gmail.com'

const info = [
  {
    Icon: Phone,
    label: 'Call me',
    value: '01774086317',
    href: 'tel:01774086317',
  },
  {
    Icon: MapPin,
    label: 'Based in',
    value: 'Mirpur-12, Dhaka',
    href: 'https://maps.google.com/?q=Mirpur-12,Dhaka',
  },
]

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
]

const fieldClass =
  'peer w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 pb-2.5 pt-6 text-sm text-white placeholder-transparent transition focus:border-violet-400/60 focus:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-violet-500/25'
const labelClass =
  'pointer-events-none absolute left-4 top-2 text-[11px] font-medium uppercase tracking-wider text-gray-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[11px] peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-violet-300'

export function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [copied, setCopied] = useState(false)

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  // No backend: open the visitor's mail app with the message pre-filled.
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const body = `${form.message}\n\n— ${form.name} (${form.email})`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      form.subject
    )}&body=${encodeURIComponent(body)}`
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="container">
        <SectionHeading eyebrow="Get in touch" title="Contact With Me" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-violet-500/50 via-white/10 to-cyan-400/40 p-px"
        >
          <div className="relative overflow-hidden rounded-[calc(2rem-1px)] bg-[#0b0b12]">
            {/* Glows */}
            <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-violet-600/25 blur-[110px]" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-cyan-500/15 blur-[110px]" />
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />

            <div className="relative grid grid-cols-1 gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:p-14">
              {/* Left */}
              <div className="min-w-0">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-gray-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping2 rounded-full bg-emerald-400" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  Open to new opportunities
                </span>

                <h3 className="mt-6 font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
                  Let&apos;s build something{' '}
                  <span className="gradient-text">great together.</span>
                </h3>
                <p className="mt-5 max-w-md leading-relaxed text-gray-400">
                  I am actively seeking new opportunities. Feel free to ask any
                  questions, and I will respond promptly!
                </p>

                {/* Email with copy */}
                <div className="mt-8 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3 pr-3 sm:p-4">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="flex min-w-0 flex-1 items-center gap-3"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/30 to-fuchsia-500/20 text-violet-200">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-gray-500">Mail me at</p>
                      <p className="truncate text-sm font-medium sm:text-base">
                        {EMAIL}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 transition hover:bg-white/10 hover:text-white"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {info.map(({ Icon, label, value, href }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3 transition-colors hover:border-violet-400/40 sm:p-4"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-violet-300">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-gray-500">{label}</p>
                        <p className="truncate text-sm">{value}</p>
                      </div>
                    </a>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <span className="text-sm text-gray-500">Find me on</span>
                  {socials.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300 transition hover:border-violet-400/50 hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                      {label}
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Form */}
              <form
                onSubmit={handleSubmit}
                className="min-w-0 space-y-4 rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-7"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="relative">
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      autoComplete="name"
                      required
                      className={fieldClass}
                    />
                    <label htmlFor="name" className={labelClass}>
                      Your Name
                    </label>
                  </div>
                  <div className="relative">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Your Email"
                      autoComplete="email"
                      required
                      className={fieldClass}
                    />
                    <label htmlFor="email" className={labelClass}>
                      Your Email
                    </label>
                  </div>
                </div>

                <div className="relative">
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Subject"
                    required
                    className={fieldClass}
                  />
                  <label htmlFor="subject" className={labelClass}>
                    Subject
                  </label>
                </div>

                <div className="relative">
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Your Message"
                    rows={6}
                    required
                    className={`${fieldClass} resize-none`}
                  />
                  <label htmlFor="message" className={labelClass}>
                    Your Message
                  </label>
                </div>

                <button type="submit" className="btn-primary w-full !py-3.5">
                  Send Message
                  <Send className="h-4 w-4" />
                </button>
                <p className="text-center text-xs text-gray-600">
                  Opens your email app with the message ready to send.
                </p>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
