'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const stack = [
  { name: 'Python · FastAPI', pct: 95, color: '#06B6D4' },
  { name: 'React · Angular', pct: 90, color: '#06B6D4' },
  { name: 'PostgreSQL · SQLAlchemy', pct: 88, color: '#10B981' },
  { name: 'Kafka · Celery · Redis', pct: 85, color: '#10B981' },
  { name: 'AWS · Azure', pct: 80, color: '#A78BFA' },
]

export default function TerminalWidget() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  return (
    <div className="rounded-xl overflow-hidden border border-white/[0.07] bg-[#080C14]">
      <div className="flex items-center gap-1.5 px-4 py-3 bg-white/[0.03] border-b border-white/[0.06]">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50" />
        <span className="ml-3 text-[10px] text-slate-600 font-mono">~/tech-stack --status</span>
      </div>

      <div className="p-4 font-mono text-[11px] space-y-3">
        <div className="text-slate-600 mb-4">
          <span className="text-emerald-400">▶</span>{' '}
          <span className="text-slate-400">Production stack</span>
          <span className="text-slate-600"> · all systems active</span>
        </div>

        {mounted && stack.map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.08 + 0.3 }}
            className="space-y-1.5"
          >
            <div className="flex justify-between items-center">
              <span className="text-slate-400">{item.name}</span>
              <span className="text-[10px]" style={{ color: item.color }}>{item.pct}%</span>
            </div>
            <div className="h-[3px] rounded-full bg-white/[0.06] overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${item.pct}%` }}
                transition={{ delay: i * 0.08 + 0.5, duration: 0.7, ease: 'easeOut' }}
                style={{ backgroundColor: item.color }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}