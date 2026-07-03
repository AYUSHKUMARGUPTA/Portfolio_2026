'use client'

import { motion, AnimatePresence, useInView } from 'framer-motion'
import { useState, useRef } from 'react'
import { ChevronDown, Layers, Cpu, Boxes } from 'lucide-react'

const projects = [
  {
    id: 'servicenow-platform',
    Icon: Cpu,
    tag: 'Platform Engineering',
    tagCls: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    gradientFrom: 'from-emerald-500/[0.06]',
    borderCls: 'border-emerald-500/15',
    title: 'High-Throughput API & Analytics Platform',
    subtitle: 'ServiceNow — FastAPI/GraphQL services and ETL workflows for enterprise-scale reporting',
    stack: ['FastAPI', 'GraphQL', 'React', 'Angular', 'Material UI', 'Pandas', 'NumPy'],
    problem:
      'Distributed enterprise environments needed lower-latency APIs, faster analytics turnaround across multiple operational data sources, and a more responsive dashboard experience for thousands of internal users.',
    architecture: [
      'High-throughput FastAPI and GraphQL services processing 12M+ monthly API requests',
      'Scalable ETL workflows in Python, Pandas, and NumPy automating transformation of 4+ multi-source operational datasets',
      'Responsive React and Angular dashboards integrated with GraphQL APIs and Material UI components',
      'Serving 5,000+ internal enterprise users across distributed environments',
    ],
    impact: [
      '38% reduction in average response latency and improved platform reliability',
      '70% cut in manual reporting effort, accelerating analytics delivery by 5 days',
      '31% increase in user engagement and 25% reduction in navigation friction',
    ],
  },
  {
    id: 'logistics-platform',
    Icon: Boxes,
    tag: 'Distributed Systems / Logistics',
    tagCls: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
    gradientFrom: 'from-cyan-500/[0.06]',
    borderCls: 'border-cyan-500/15',
    title: 'Event-Driven Logistics & Predictive Analytics Platform',
    subtitle: 'Infinite Infolab — Kafka-driven microservices with ML-based delivery forecasting',
    stack: ['Python', 'FastAPI', 'Apache Kafka', 'Celery', 'Redis', 'Scikit-learn', 'XGBoost', 'Docker', 'Kubernetes', 'Jenkins', 'ELK Stack'],
    problem:
      'High-volume logistics operations across inventory, shipment, and planning domains suffered slow shipment allocation, unpredictable delivery disruptions, and limited observability across environment tiers, all of which strained manual release and monitoring processes.',
    architecture: [
      'Event-driven Python microservices across inventory, shipment, and planning domains handling 1.5M+ daily events via FastAPI and Apache Kafka',
      'Predictive analytics models forecasting delivery disruptions from 5+ years of historical logistics data using Scikit-learn, XGBoost, Pandas, and NumPy',
      'Distributed asynchronous processing with Celery and Redis offloading compute-intensive optimization workloads',
      'Automated releases for 12+ microservices via Docker containerization, Kubernetes orchestration, and Jenkins CI/CD pipelines',
      'Centralized monitoring and logging across 3 environment tiers using the ELK Stack and AWS CloudWatch',
    ],
    impact: [
      '40% increase in transaction throughput and 35% faster shipment allocation turnaround',
      '25% fewer delayed shipments via disruption forecasting at 88% prediction accuracy',
      '60% lower synchronous API latency and 3x concurrent processing capacity',
      'Deployment lead time cut from hours to under 20 minutes at a 99% success rate',
      '45% faster mean time to resolution (MTTR) and improved operational stability',
    ],
  },
  {
    id: 'monolith-modernization',
    Icon: Layers,
    tag: 'Modernization / Data Engineering',
    tagCls: 'text-violet-400 bg-violet-400/10 border-violet-400/20',
    gradientFrom: 'from-violet-500/[0.06]',
    borderCls: 'border-violet-500/15',
    title: 'Legacy Monolith Modernization & Serverless Data Pipelines',
    subtitle: 'Space Infolab — Microservices migration, task orchestration, and serverless ETL at scale',
    stack: ['FastAPI', 'Django REST Framework', 'Celery', 'Redis', 'PostgreSQL', 'SQLAlchemy', 'AWS Lambda', 'S3', 'Docker', 'Jenkins', 'PyTest'],
    problem:
      'Legacy monolithic applications capped user traffic capacity and availability, while heavy analytical workloads pushed PostgreSQL CPU utilization to its limits and slow, inconsistent release practices extended deployment cycles to hours.',
    architecture: [
      'Modernized legacy monolithic applications into an asynchronous microservices architecture using FastAPI and Django REST Framework',
      'Distributed task orchestration framework with Celery and Redis handling 50k+ daily asynchronous workflows, report generation, and document processing',
      'PostgreSQL performance tuning via advanced query optimization, custom indexing, and SQLAlchemy/Django ORM efficiency on tables with 15M+ rows',
      'Serverless data processing pipelines on AWS Lambda and S3 ingesting and transforming 10M+ transactional records daily for executive BI dashboards',
      'Standardized Docker multi-stage builds and Jenkins CI/CD, plus PyTest-based TDD across 8 core repositories',
    ],
    impact: [
      '4x increase in user traffic capacity and 45% improvement in p99 API response times',
      '99.95% application availability with critical system bottlenecks eliminated',
      '35% reduction in database CPU utilization under heavy analytical workloads',
      'Deployment cycles cut from 4 hours to under 15 minutes',
      'Test coverage raised from 55% to 92%, cutting production defects by 40%',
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