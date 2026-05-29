'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Trophy, Zap, BookOpen } from 'lucide-react'

const education = [
  {
    degree: 'Master of Science in Computer Science',
    school: 'City University of Seattle, WA',
    period: 'Sep 2024 – Jun 2026',
    gpa: '4.0 / 4.0',
    capstone: 'Agentic AI Systems in Digital Health',
    courses: ['Cloud Computing (AWS)', 'AI for Data Science', 'Machine Learning', 'System Design', 'Full-Stack Dev'],
    featured: true,
  },
  {
    degree: 'B.Tech in Information Science & Engineering',
    school: 'Bangalore Institute of Technology, India',
    period: 'Aug 2014 – May 2018',
    gpa: '6.2 / 10.0',
    capstone: null,
    courses: ['Software Engineering', 'Data Structures & Algorithms', 'Operating Systems', 'Computer Networks'],
    featured: false,
  },
]

const community = [
  {
    Icon: Trophy,
    title: 'Insforge × Qoder AI Agent Hackathon',
    sub: 'Competitive AI agent development challenge',
    cls: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  },
  {
    Icon: Zap,
    title: 'Agentic AI Intensive Program',
    sub: 'Deep-dive into multi-agent systems & LLM orchestration',
    cls: 'text-violet-400 bg-violet-400/10 border-violet-400/20',
  },
  {
    Icon: BookOpen,
    title: 'Student Assistant — AWS Cloud & MERN',
    sub: 'Teaching graduate-level AI & cloud labs · City University of Seattle',
    cls: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
  },
]

const metrics = [
  { value: '5', label: 'Companies' },
  { value: '4.0', label: 'MS GPA' },
  { value: '2×', label: 'MS Certified' },
  { value: '130+', label: 'Clients Served' },
]

export default function Academic() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-8%' })

  return (
    <section ref={ref} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4 }}
          className="mb-12"
        >
          <p className="text-[11px] font-medium tracking-[0.15em] uppercase text-cyan-400 mb-3">Background</p>
          <h2 className="text-3xl font-bold tracking-tight text-white">Academic &amp; Community Footprint</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Education */}
          <div>
            <p className="text-[10px] text-slate-600 uppercase tracking-widest font-medium mb-5">Education</p>
            <div className="space-y-4">
              {education.map((edu, i) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className={`rounded-2xl border p-6 ${
                    edu.featured
                      ? 'border-cyan-500/15 bg-gradient-to-br from-cyan-500/[0.05] to-transparent'
                      : 'border-white/[0.07] bg-white/[0.02]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <p className="font-semibold text-white text-sm leading-snug">{edu.degree}</p>
                      <p className="text-slate-500 text-xs mt-1">{edu.school}</p>
                    </div>
                    <span className="text-[10px] text-slate-600 font-mono whitespace-nowrap flex-shrink-0">
                      {edu.period}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="text-[10px] px-2 py-1 rounded bg-emerald-400/10 border border-emerald-400/20 text-emerald-400 font-medium">
                      GPA {edu.gpa}
                    </span>
                    {edu.capstone && (
                      <span className="text-[10px] text-slate-600 font-mono">
                        Capstone: {edu.capstone}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.courses.map((c) => (
                      <span key={c} className="text-[10px] px-2 py-0.5 rounded bg-white/[0.04] text-slate-600">
                        {c}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Community + Metrics */}
          <div>
            <p className="text-[10px] text-slate-600 uppercase tracking-widest font-medium mb-5">
              Community &amp; Training
            </p>
            <div className="space-y-3">
              {community.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-start gap-4 rounded-xl border border-white/[0.07] bg-white/[0.02] p-5"
                >
                  <div className={`p-2 rounded-lg border flex-shrink-0 ${item.cls}`}>
                    <item.Icon size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{item.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{item.sub}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Career metrics mini-grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="mt-4 rounded-2xl border border-white/[0.07] bg-gradient-to-br from-white/[0.02] to-transparent p-6"
            >
              <p className="text-[10px] text-slate-600 font-mono mb-5">$ career --summary</p>
              <div className="grid grid-cols-4 gap-4">
                {metrics.map(({ value, label }) => (
                  <div key={label}>
                    <p className="text-2xl font-bold text-white">{value}</p>
                    <p className="text-[10px] text-slate-500 mt-0.5">{label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}