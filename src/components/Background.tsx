'use client'

import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useEffect } from 'react'

// Subtle film grain so the big gradients don't band.
const noise =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

export function Background() {
  const { scrollY } = useScroll()
  // Blobs drift at different speeds while scrolling.
  const y1 = useTransform(scrollY, [0, 4000], [0, -500])
  const y2 = useTransform(scrollY, [0, 4000], [0, 350])
  const y3 = useTransform(scrollY, [0, 4000], [0, -250])

  // Soft spotlight that follows the cursor (fine pointers only).
  const mx = useMotionValue(-1000)
  const my = useMotionValue(-1000)
  const sx = useSpring(mx, { stiffness: 90, damping: 22 })
  const sy = useSpring(my, { stiffness: 90, damping: 22 })

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const move = (e: PointerEvent) => {
      mx.set(e.clientX - 300)
      my.set(e.clientY - 300)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [mx, my])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-20 overflow-hidden bg-[#07070b]"
    >
      {/* Base tint */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(124,58,237,0.28),transparent_70%)]" />

      {/* Aurora blobs */}
      <motion.div style={{ y: y1 }} className="absolute inset-0">
        <div className="absolute -left-[10%] top-[-5%] h-[55vmax] w-[55vmax] animate-[blob1_22s_ease-in-out_infinite] rounded-full bg-violet-600/40 blur-[80px] sm:blur-[130px]" />
      </motion.div>
      <motion.div style={{ y: y2 }} className="absolute inset-0">
        <div className="absolute -right-[15%] top-[15%] h-[50vmax] w-[50vmax] animate-[blob2_26s_ease-in-out_infinite] rounded-full bg-fuchsia-600/30 blur-[80px] sm:blur-[130px]" />
      </motion.div>
      <motion.div style={{ y: y3 }} className="absolute inset-0">
        <div className="absolute bottom-[-20%] left-[20%] h-[50vmax] w-[50vmax] animate-[blob3_30s_ease-in-out_infinite] rounded-full bg-cyan-500/25 blur-[90px] sm:blur-[140px]" />
        <div className="absolute right-[10%] top-[55%] h-[35vmax] w-[35vmax] animate-[blob1_28s_ease-in-out_infinite_reverse] rounded-full bg-blue-600/25 blur-[80px] sm:blur-[120px]" />
      </motion.div>

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage:
            'radial-gradient(ellipse 90% 70% at 50% 35%, #000 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 90% 70% at 50% 35%, #000 30%, transparent 100%)',
        }}
      />

      {/* Cursor spotlight */}
      <motion.div
        style={{ x: sx, y: sy }}
        className="absolute left-0 top-0 hidden h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.16),transparent_65%)] [@media(pointer:fine)]:block"
      />

      {/* Grain + vignette */}
      <div
        className="absolute inset-0 opacity-[0.06] mix-blend-overlay"
        style={{ backgroundImage: noise }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.55)_100%)]" />
    </div>
  )
}
