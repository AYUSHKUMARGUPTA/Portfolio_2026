'use client'

import { motion } from 'framer-motion'
import { Download, Github, Linkedin, Mail, ArrowDown } from 'lucide-react'
import Image from 'next/image'
import TerminalWidget from './TerminalWidget'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay, ease: [0.25, 0.46, 0.45, 0.94] as const },
})

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 pb-12 overflow-hidden">
      {/* Background glows */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-cyan-500/[0.04] rounded-full blur-[120px]" />
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-emerald-500/[0.04] rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-16 xl:gap-24 items-center">

          {/* Left: Content */}
          <div className="space-y-7">
            <motion.div {...fadeUp(0.05)}>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border border-cyan-500/25 bg-cyan-500/[0.08] text-cyan-400">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                Open to Senior SWE &amp; AI Engineering Roles · Seattle, WA
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.12)}
              className="text-[clamp(2.4rem,5vw,3.6rem)] font-bold leading-[1.08] tracking-[-0.02em] text-white"
            >
              Building{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-cyan-300 to-emerald-400">
                High‑Throughput
              </span>
              <br />
              Distributed Systems{' '}
              <span className="text-slate-600">&amp;</span>
              <br />
              Data Pipelines.
            </motion.h1>

            <motion.p
              {...fadeUp(0.2)}
              className="text-slate-400 text-lg leading-relaxed max-w-[520px]"
            >
              Software Engineer with{' '}
              <span className="text-slate-200 font-medium">6+ years</span> of experience
              designing, scaling, and modernizing high-throughput distributed microservices
              and data pipelines — cutting API latencies by up to 60% and migrating legacy
              monoliths into event-driven architectures handling millions of daily requests.
            </motion.p>

            <motion.div {...fadeUp(0.27)} className="flex flex-wrap gap-3">
              <a
                href="#work"
                className="px-6 py-3 bg-cyan-500 text-slate-950 font-semibold rounded-lg hover:bg-cyan-400 active:scale-95 transition-all duration-150 text-sm"
              >
                View Selected Work
              </a>
              <a
                href="/resume.pdf"
                download
                className="flex items-center gap-2 px-6 py-3 border border-white/10 text-slate-300 rounded-lg hover:bg-white/5 hover:border-white/20 active:scale-95 transition-all duration-150 text-sm"
              >
                <Download size={14} />
                Download Resume
              </a>
            </motion.div>

            <motion.div {...fadeUp(0.34)} className="flex items-center gap-1 pt-1">
              {[
                { icon: Github, href: 'https://github.com/AYUSHKUMARGUPTA', label: 'GitHub' },
                { icon: Linkedin, href: 'https://linkedin.com/in/ayushkgupta', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:ayushkg97@gmail.com', label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2.5 text-slate-500 hover:text-white rounded-lg hover:bg-white/5 transition-all duration-150"
                >
                  <Icon size={18} />
                </a>
              ))}
              <span className="text-xs text-slate-600 ml-3 font-mono">ayushkg97@gmail.com</span>
            </motion.div>
          </div>

          {/* Right: Photo + Terminal */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
            className="flex flex-col gap-4"
          >
            {/* Profile image */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 blur-2xl rounded-3xl pointer-events-none" />
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.10] w-full h-60">
                <Image
                  src="/profile.jpg"
                  alt="Ayush Kumar Gupta"
                  fill
                  className="object-cover object-top"
                  priority
                  sizes="(max-width: 1024px) 90vw, 360px"
                />
                <div className="absolute bottom-0 left-0 right-0 px-5 py-4 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/60 to-transparent">
                  <p className="text-sm font-semibold text-white">Ayush Kumar Gupta</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Seattle, WA · Software Engineer</p>
                </div>
              </div>
            </div>

            <TerminalWidget />
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-slate-700"
        >
          <span className="text-[10px] font-mono tracking-widest uppercase">scroll</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          >
            <ArrowDown size={13} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}