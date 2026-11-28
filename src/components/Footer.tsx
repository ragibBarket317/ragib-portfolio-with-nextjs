import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'

const nav = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Resume', href: '#resume' },
  { name: 'Contact', href: '#contact' },
]

const links = [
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
    label: 'Email',
    href: 'mailto:ragibrahman86317@gmail.com',
    Icon: Mail,
  },
]

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-black/20 backdrop-blur-sm">
      <div className="container py-10 sm:py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a
              href="#home"
              className="font-display text-2xl font-bold tracking-tight"
            >
              Ragib<span className="gradient-text">.</span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">
              Software Engineer building scalable web apps, dashboards and IoT
              solutions with React.js, Next.js and Node.js.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-3 gap-x-8 gap-y-3 text-sm sm:gap-x-10">
            {nav.map((n) => (
              <a
                key={n.name}
                href={n.href}
                className="text-gray-400 transition-colors hover:text-white"
              >
                {n.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {links.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition-colors hover:border-violet-400/50 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col-reverse items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-center text-sm text-gray-500">
            © {new Date().getFullYear()} Ragib Barket. All rights reserved.
          </p>
          <a
            href="#home"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300 transition hover:border-violet-400/50 hover:text-white"
          >
            Back to top
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
