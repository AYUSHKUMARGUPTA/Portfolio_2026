'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Building2, Brain, Award, Code2 } from 'lucide-react'

const techCategories = [
  {
    label: 'Languages',
    labelCls: 'text-blue-400',
    items: [
      { name: 'Python', cls: 'bg-blue-500/10 border-blue-500/20 text-blue-300' },
      { name: 'SQL', cls: 'bg-slate-500/10 border-slate-500/20 text-slate-300' },
      { name: 'JavaScript', cls: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-300' },
      { name: 'TypeScript', cls: 'bg-blue-500/10 border-blue-500/20 text-blue-300' },
    ],
  },
  {
    label: 'Backend & API',
    labelCls: 'text-emerald-400',
    items: [
      { name: 'FastAPI', cls: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' },
      { name: 'Django REST Framework', cls: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' },
      { name: 'GraphQL', cls: 'bg-pink-500/10 border-pink-500/20 text-pink-300' },
      { name: 'RESTful APIs', cls: 'bg-slate-500/10 border-slate-500/20 text-slate-300' },
      { name: 'Microservices Architecture', cls: 'bg-slate-500/10 border-slate-500/20 text-slate-300' },
    ],
  },
  {
    label: 'Frontend',
    labelCls: 'text-cyan-400',
    items: [
      { name: 'React', cls: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-300' },
      { name: 'Angular', cls: 'bg-red-500/10 border-red-500/20 text-red-300' },
      { name: 'Material UI', cls: 'bg-blue-500/10 border-blue-500/20 text-blue-300' },
      { name: 'HTML5 / CSS3', cls: 'bg-slate-500/10 border-slate-500/20 text-slate-300' },
    ],
  },
  {
    label: 'Data Engineering & ML',
    labelCls: 'text-violet-400',
    items: [
      { name: 'ETL Development', cls: 'bg-violet-500/10 border-violet-500/20 text-violet-300' },
      { name: 'Pandas', cls: 'bg-blue-500/10 border-blue-500/20 text-blue-300' },
      { name: 'NumPy', cls: 'bg-blue-500/10 border-blue-500/20 text-blue-300' },
      { name: 'Scikit-learn', cls: 'bg-violet-500/10 border-violet-500/20 text-violet-300' },
      { name: 'XGBoost', cls: 'bg-violet-500/10 border-violet-500/20 text-violet-300' },
      { name: 'Predictive Analytics', cls: 'bg-violet-500/10 border-violet-500/20 text-violet-300' },
    ],
  },
  {
    label: 'Distributed Systems & Messaging',
    labelCls: 'text-amber-400',
    items: [
      { name: 'Apache Kafka', cls: 'bg-amber-500/10 border-amber-500/20 text-amber-300' },
      { name: 'Celery', cls: 'bg-amber-500/10 border-amber-500/20 text-amber-300' },
      { name: 'Redis', cls: 'bg-red-500/10 border-red-500/20 text-red-300' },
      { name: 'Task Orchestration', cls: 'bg-slate-500/10 border-slate-500/20 text-slate-300' },
    ],
  },
  {
    label: 'Databases & ORM',
    labelCls: 'text-pink-400',
    items: [
      { name: 'PostgreSQL', cls: 'bg-violet-500/10 border-violet-500/20 text-violet-300' },
      { name: 'SQLAlchemy', cls: 'bg-pink-500/10 border-pink-500/20 text-pink-300' },
      { name: 'Django ORM', cls: 'bg-pink-500/10 border-pink-500/20 text-pink-300' },
      { name: 'Query Optimization', cls: 'bg-slate-500/10 border-slate-500/20 text-slate-300' },
    ],
  },
  {
    label: 'Cloud & DevOps',
    labelCls: 'text-orange-400',
    items: [
      { name: 'AWS Lambda / S3', cls: 'bg-orange-500/10 border-orange-500/20 text-orange-300' },
      { name: 'Docker', cls: 'bg-blue-500/10 border-blue-500/20 text-blue-300' },
      { name: 'Kubernetes', cls: 'bg-blue-500/10 border-blue-500/20 text-blue-300' },
      { name: 'Jenkins CI/CD', cls: 'bg-red-500/10 border-red-500/20 text-red-300' },
    ],
  },
  {
    label: 'Monitoring & Testing',
    labelCls: 'text-slate-400',
    items: [
      { name: 'ELK Stack', cls: 'bg-slate-500/10 border-slate-500/20 text-slate-300' },
      { name: 'AWS CloudWatch', cls: 'bg-orange-500/10 border-orange-500/20 text-orange-300' },
      { name: 'PyTest', cls: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' },
      { name: 'TDD', cls: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' },
    ],
  },
]

function BentoCard({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-8%' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 ${className}`}
    >
      {children}
    </motion.div>
  )
}

export default function BentoGrid() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-12"
        >
          <p className="text-[11px] font-medium tracking-[0.15em] uppercase text-cyan-400 mb-3">
            Executive Summary
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white">Core Competencies</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">

          {/* Experience — spans 2 cols */}
          <BentoCard
            className="lg:col-span-2 bg-gradient-to-br from-cyan-500/[0.06] to-transparent border-cyan-500/15"
            delay={0.05}
          >
            <div className="flex items-start justify-between mb-5">
              <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
                <Building2 size={18} className="text-cyan-400" />
              </div>
              <span className="text-[10px] text-slate-600 font-mono uppercase tracking-wider">Experience</span>
            </div>
            <p className="text-[3.5rem] font-bold text-white leading-none mb-1">6+</p>
            <p className="text-slate-500 text-sm">Years of Professional</p>
            <p className="text-lg font-semibold text-white mt-0.5">Software Engineering</p>
            <div className="mt-5 space-y-2.5">
              {[
                { company: 'ServiceNow', period: 'Mar 2026 – Current' },
                { company: 'Infinite Infolab', period: 'Jan 2022 – Sep 2024' },
                { company: 'Space Infolab', period: 'Oct 2018 – Dec 2021' },
              ].map(({ company, period }) => (
                <div key={company} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-slate-400">
                    <div className="w-1 h-1 rounded-full bg-cyan-400 flex-shrink-0" />
                    {company}
                  </div>
                  <span className="text-slate-600 font-mono">{period}</span>
                </div>
              ))}
            </div>
          </BentoCard>

          {/* Specialization */}
          <BentoCard
            className="bg-gradient-to-br from-emerald-500/[0.06] to-transparent border-emerald-500/15"
            delay={0.1}
          >
            <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 w-fit mb-5">
              <Brain size={18} className="text-emerald-400" />
            </div>
            <p className="text-[10px] text-slate-600 font-mono uppercase tracking-wider mb-4">Specialization</p>
            <p className="text-lg font-bold text-white leading-tight">
              Distributed Systems &amp; Data Engineering
            </p>
            <p className="text-sm text-slate-500 mt-3 leading-relaxed">
              Event-driven microservices, high-throughput APIs &amp; predictive analytics pipelines.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="text-[10px] px-2 py-1 rounded-md bg-emerald-400/10 border border-emerald-400/20 text-emerald-400">Apache Kafka</span>
              <span className="text-[10px] px-2 py-1 rounded-md bg-emerald-400/10 border border-emerald-400/20 text-emerald-400">Predictive Analytics</span>
            </div>
          </BentoCard>

          {/* Certifications */}
          <BentoCard
            className="bg-gradient-to-br from-violet-500/[0.06] to-transparent border-violet-500/15"
            delay={0.15}
          >
            <div className="p-2 rounded-xl bg-violet-500/10 border border-violet-500/20 w-fit mb-5">
              <Award size={18} className="text-violet-400" />
            </div>
            <p className="text-[10px] text-slate-600 font-mono uppercase tracking-wider mb-4">Certified</p>
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <p className="text-[10px] text-violet-400 font-medium mb-0.5">Microsoft · AZ-204</p>
                <p className="text-sm font-semibold text-white">Azure Developer Associate</p>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <p className="text-[10px] text-violet-400 font-medium mb-0.5">Microsoft · AI-900</p>
                <p className="text-sm font-semibold text-white">Azure AI Fundamentals</p>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <p className="text-[10px] text-violet-400 font-medium mb-0.5">AWS</p>
                <p className="text-sm font-semibold text-white">Certified AI Practitioner</p>
              </div>
            </div>
          </BentoCard>

          {/* Tech Matrix — full width */}
          <BentoCard className="md:col-span-2 lg:col-span-4" delay={0.2}>
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-[10px] text-slate-600 font-mono uppercase tracking-wider mb-1">Tech Matrix</p>
                <p className="text-lg font-semibold text-white">Core Stack</p>
              </div>
              <div className="p-2 rounded-xl bg-white/[0.04] border border-white/[0.07]">
                <Code2 size={18} className="text-slate-400" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {techCategories.map(({ label, labelCls, items }) => (
                <div key={label}>
                  <p className={`text-[10px] font-semibold uppercase tracking-[0.12em] mb-2.5 ${labelCls}`}>
                    {label}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {items.map(({ name, cls }) => (
                      <span
                        key={name}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-medium border ${cls} transition-transform duration-150 hover:scale-105 cursor-default`}
                      >
                        {name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </BentoCard>

        </div>
      </div>
    </section>
  )
}