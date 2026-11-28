// Decorative abstract shapes scattered down the page, behind the content.
// Purely visual: aria-hidden and pointer-events-none.

function Sphere({ className = '' }: { className?: string }) {
  return (
    <div
      className={`rounded-full animate-float ${className}`}
      style={{
        background:
          'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.55), rgba(217,70,239,0.55) 22%, rgba(124,58,237,0.5) 55%, rgba(34,211,238,0.35) 100%)',
        boxShadow:
          'inset -12px -16px 40px rgba(0,0,0,0.45), 0 20px 80px rgba(139,92,246,0.35)',
      }}
    />
  )
}

function Rings({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      className={`animate-[spin_60s_linear_infinite] ${className}`}
    >
      <circle cx="100" cy="100" r="96" stroke="url(#ringg)" strokeWidth="1" strokeDasharray="2 8" />
      <circle cx="100" cy="100" r="74" stroke="url(#ringg)" strokeWidth="1.2" />
      <circle cx="100" cy="100" r="52" stroke="url(#ringg)" strokeWidth="1" strokeDasharray="14 10" />
      <circle cx="100" cy="100" r="30" stroke="url(#ringg)" strokeWidth="1.5" />
      <circle cx="100" cy="4" r="4" fill="#d946ef" />
      <circle cx="26" cy="100" r="3" fill="#22d3ee" />
    </svg>
  )
}

function Dots({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className}>
      {Array.from({ length: 36 }).map((_, i) => (
        <circle
          key={i}
          cx={10 + (i % 6) * 20}
          cy={10 + Math.floor(i / 6) * 20}
          r="2"
          fill="currentColor"
        />
      ))}
    </svg>
  )
}

function Plus({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={`animate-[spin_30s_linear_infinite] ${className}`}>
      <path d="M20 4v32M4 20h32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function AbstractShapes() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Shared gradients (kept in a visible 0x0 svg so every shape can use them) */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="ringg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#a78bfa" />
            <stop offset="1" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
      </svg>
      {/* About */}
      <Sphere className="absolute -right-10 top-[15%] h-28 w-28 opacity-80 sm:h-40 sm:w-40 lg:-right-12 lg:h-52 lg:w-52" />
      <Dots className="absolute left-[2%] top-[22%] h-24 w-24 text-violet-300/25 sm:h-32 sm:w-32" />

      {/* Skills */}
      <div className="absolute -left-12 top-[34%] hidden h-40 w-40 rotate-12 rounded-[2.5rem] border border-violet-400/30 animate-[spin_50s_linear_infinite] sm:block sm:h-56 sm:w-56" />

      {/* Projects */}
      <Rings className="absolute -right-32 top-[44%] h-72 w-72 opacity-30 sm:-right-24 sm:h-[26rem] sm:w-[26rem]" />
      <Sphere className="absolute -left-8 top-[56%] h-20 w-20 opacity-70 sm:left-[2%] sm:h-32 sm:w-32" />
      <svg
        viewBox="0 0 100 100"
        fill="none"
        className="absolute right-[6%] top-[62%] hidden h-24 w-24 animate-float-slow text-cyan-300/50 sm:block"
      >
        <path d="M50 8 L92 86 H8 Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>

      {/* Resume */}
      <Dots className="absolute right-[3%] top-[72%] h-28 w-28 text-fuchsia-300/25" />
      <Plus className="absolute left-[6%] top-[84%] h-6 w-6 text-cyan-300/60" />

      {/* Contact */}
      <Sphere className="absolute -right-8 top-[90%] h-24 w-24 opacity-70 sm:right-[4%] sm:h-36 sm:w-36" />
      <Rings className="absolute -left-24 top-[93%] h-64 w-64 opacity-30 sm:h-80 sm:w-80" />
    </div>
  )
}
