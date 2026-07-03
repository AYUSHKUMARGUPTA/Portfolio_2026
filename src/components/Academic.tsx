'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Zap, Network, Database } from 'lucide-react'

const education = [
  {
    degree: 'Master of Computer Science',
    school: 'City University of Seattle, Washington, USA',
    period: 'Jun 2026',
    featured: true,
  },
  {
    degree: 'Post-Graduation Diploma in Data Science',
    school: 'International Institute of Information Technology, Bangalore, India',
    period: 'Apr 2023',
    featured: false,
  },
  {
    degree: 'Bachelor of Technology in Information Science & Engineering',
    school: 'Bangalore Institute of Technology, Bangalore, India',
    period: 'May 2018',
    featured: false,
  },
]

const highlights = [
  {
    Icon: Zap,
    title: '12M+ Monthly API Requests',
    sub: 'FastAPI + GraphQL services engineered at ServiceNow',
    cls: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
  },
  {
    Icon: Network,
    title: '1.5M+ Daily Events Processed',
    sub: 'Kafka-driven logistics microservices at Infinite Infolab',
    cls: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  },
  {
    Icon: Database,
    title: '10M+ Daily Records Ingested',
    sub: 'Serverless AWS Lambda + S3 pipelines at Space Infolab',
    cls: 'text-violet-400 bg-violet-400/10 border-violet-400/20',
  },
]

const metrics = [
  { value: '6+', label: 'Years Experience' },
  { value: '3', label: 'Companies' },
  { value: '3', label: 'Certifications' },
  { value: '60%', label: 'Peak Latency Cut' },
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
          <h2 className="text-3xl font-bold tracking-tight text-white">Academic &amp; Career Footprint</h2>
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
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-white text-sm leading-snug">{edu.degree}</p>
                      <p className="text-slate-500 text-xs mt-1">{edu.school}</p>
                    </div>
                    <span className="text-[10px] text-slate-600 font-mono whitespace-nowrap flex-shrink-0">
                      {edu.period}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Community + Metrics */}
          <div>
            <p className="text-[10px] text-slate-600 uppercase tracking-widest font-medium mb-5">
              Scale &amp; Impact
            </p>
            <div className="space-y-3">
              {highlights.map((item, i) => (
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