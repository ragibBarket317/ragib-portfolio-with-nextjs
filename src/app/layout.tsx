import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import type React from 'react'
import type { Viewport } from 'next'
import { Background } from '@/components/Background'
import { Navbar } from '@/components/Navbar'
import { ScrollProgress } from '@/components/ScrollProgress'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const grotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-grotesk',
})

export const metadata = {
  title: 'Ragib Barket — Software Engineer',
  description:
    'Portfolio of Ragib Barket, a Software Engineer with 2+ years of experience building scalable web applications, dashboards and IoT solutions with React.js, Next.js and Node.js.',
  icons: '/online-resume.ico',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#07070b',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${grotesk.variable} font-sans bg-[#07070b] text-white`}
      >
        <Background />
        <ScrollProgress />
        <Navbar />
        {children}
      </body>
    </html>
  )
}
