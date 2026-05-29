'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react'

const socials = [
  { Icon: Github, href: 'https://github.com/AYUSHKUMARGUPTA', label: 'GitHub' },
  { Icon: Linkedin, href: 'https://linkedin.com/in/ayushkgupta', label: 'LinkedIn' },
  { Icon: Mail, href: 'mailto:ayushkg97@gmail.com', label: 'Email' },
]

export default function Footer() {
  return (
    <footer id="contact" className="py-24 px-6 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-14 items-end">
          {/* Left CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <p className="text-[11px] font-medium tracking-[0.15em] uppercase text-cyan-400 mb-5">Contact</p>
            <h2 className="text-[clamp(2.2rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-white mb-6">
              Let&apos;s build something{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
                exceptional.
              </span>
            </h2>
            <p className="text-slate-500 text-sm max-w-md mb-8 leading-relaxed">
              Open to senior engineering roles focused on AI systems, full-stack architecture,
              or healthcare technology. Let&apos;s connect.
            </p>
            <a
              href="mailto:ayushkg97@gmail.com"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-cyan-500 text-slate-950 font-semibold rounded-xl hover:bg-cyan-400 active:scale-95 transition-all duration-150 text-sm"
            >
              Say Hello <ArrowUpRight size={15} />
            </a>
          </motion.div>

          {/* Right: social links */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="flex flex-col gap-3"
          >
            {socials.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="group flex items-center gap-3 px-5 py-3 rounded-xl border border-white/[0.08] bg-white/[0.02] text-sm text-slate-400 hover:text-white hover:border-white/15 hover:bg-white/[0.04] transition-all duration-150"
              >
                <Icon size={16} />
                <span>{label}</span>
                <ArrowUpRight size={12} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            ))}
            <div className="mt-3 text-center space-y-1">
              <p className="text-[10px] text-slate-700 font-mono">
                Ayush Kumar Gupta · Seattle, WA · +1-(425)-531-1549
              </p>
              <p className="text-[10px] text-slate-800">© 2025 · Engineered with precision</p>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}