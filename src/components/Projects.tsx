'use client'

import { motion, AnimatePresence, useInView } from 'framer-motion'
import { useState, useRef } from 'react'
import { ChevronDown, Layers, Cpu } from 'lucide-react'

const projects = [
  {
    id: 'healthcare-ai',
    Icon: Cpu,
    tag: 'AI / Healthcare',
    tagCls: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    gradientFrom: 'from-emerald-500/[0.06]',
    borderCls: 'border-emerald-500/15',
    title: 'Healthcare AI Agent & Care‑Gap Detection Platform',
    subtitle: 'Clinical burnout reduction through intelligent agentic automation',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'FHIR R4', 'Synthea', 'LLM Orchestration', 'VSA'],
    problem:
      'Healthcare providers face significant clinical burnout and patient adherence challenges. Manual care-gap identification creates operational bottlenecks that reduce care quality at scale, with clinicians spending hours on administrative reasoning rather than direct patient care.',
    architecture: [
      'Vertical Slice Architecture — domain-isolated feature modules for maintainability at scale',
      'Multi-agent ingestion pipeline processing synthetic FHIR R4 patient records via Synthea',
      'Python + FastAPI async backend with high-throughput clinical data processing endpoints',
      'PostgreSQL with FHIR-compliant data models and clinical reasoning indexes',
      'React dashboard with real-time care-gap visualization and patient risk stratification',
    ],
    impact: [
      'Automated care-gap detection across synthetic patient populations',
      'Reduced clinical decision overhead via AI-driven care navigation agents',
      'Modular agent architecture enabling rapid clinical workflow iteration',
      'FHIR R4-compliant data layer ensuring full healthcare interoperability',
    ],
  },
  {
    id: 'enterprise-systems',
    Icon: Layers,
    tag: 'Enterprise Systems',
    tagCls: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
    gradientFrom: 'from-cyan-500/[0.06]',
    borderCls: 'border-cyan-500/15',
    title: 'Enterprise MES/ERP Platform Engineering',
    subtitle: 'SymphonyAI MOM 360 + Epicor Bistrack at production scale',
    stack: ['React', 'TypeScript', 'Node.js', 'Prometheus', 'Grafana', 'Kibana', 'Azure', '.NET'],
    problem:
      'Legacy Windows-based ERP and MES systems created operational silos, slow order processing, and zero real-time visibility across multi-plant manufacturing environments. Operators had no unified view of production health, and legacy codebases were a maintenance burden.',
    architecture: [
      'MOM 360 cloud/on-prem hybrid MES with a fully React-driven front-end architecture',
      'Real-time monitoring stack — Prometheus metrics + Grafana dashboards + Kibana log analysis',
      'SmartView BI Module with personalized operator dashboards and custom entry tracking',
      'Global grid component built on Epicor Design System, eliminating 60% code duplication',
      'Full migration of legacy Windows apps to responsive web-based multi-tab workflows',
    ],
    impact: [
      '70% increase in operational efficiency vs legacy MES systems (SymphonyAI)',
      '30% order processing time reduction + 25% system performance gain (Epicor)',
      '50% reduction in system downtime via Prometheus/Grafana observability stack',
      '40% search time reduction via SmartView BI Module personalization layer',
      'CEO "Above & Beyond" award for MOM 360 efficiency and ERP scalability',
    ],
  },
]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const { Icon } = project

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`rounded-2xl border ${project.borderCls} bg-gradient-to-br ${project.gradientFrom} to-transparent overflow-hidden`}
    >
      {/* Card header */}
      <div className="p-7 md:p-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl border ${project.tagCls}`}>
              <Icon size={17} />
            </div>
            <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${project.tagCls}`}>
              {project.tag}
            </span>
          </div>
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors py-1"
            aria-expanded={open}
          >
            {open ? 'Collapse' : 'Case Study'}
            <motion.span
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: 0.25 }}
              className="inline-flex"
            >
              <ChevronDown size={14} />
            </motion.span>
          </button>
        </div>

        <h3 className="text-xl md:text-2xl font-bold text-white mb-2 leading-tight">{project.title}</h3>
        <p className="text-slate-400 text-sm mb-6">{project.subtitle}</p>

        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="text-[11px] px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/[0.07] text-slate-400"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Expandable case study */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-7 md:px-8 pb-8 pt-6 border-t border-white/[0.06]">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <p className="text-[10px] text-red-400/70 font-semibold tracking-[0.15em] uppercase mb-3">
                    The Problem
                  </p>
                  <p className="text-sm text-slate-400 leading-relaxed">{project.problem}</p>
                </div>
                <div>
                  <p className="text-[10px] text-cyan-400/70 font-semibold tracking-[0.15em] uppercase mb-3">
                    Architecture
                  </p>
                  <ul className="space-y-2.5">
                    {project.architecture.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-400">
                        <span className="text-cyan-500 mt-0.5 flex-shrink-0">›</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-[10px] text-emerald-400/70 font-semibold tracking-[0.15em] uppercase mb-3">
                    Impact
                  </p>
                  <ul className="space-y-2.5">
                    {project.impact.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-400">
                        <span className="text-emerald-400 mt-0.5 flex-shrink-0">+</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="work" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-12"
        >
          <p className="text-[11px] font-medium tracking-[0.15em] uppercase text-cyan-400 mb-3">
            Selected Work
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-3">Featured Projects</h2>
          <p className="text-slate-500 text-sm max-w-lg">
            Deep technical dives — Problem → Architecture → Impact.{' '}
            <span className="text-slate-400">Click Case Study to expand.</span>
          </p>
        </motion.div>

        <div className="space-y-4">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}