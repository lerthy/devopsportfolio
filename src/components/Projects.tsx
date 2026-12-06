'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Github, ChevronRight, ChevronDown } from 'lucide-react'
import { projectCases } from '@/data/portfolioData'

export default function Projects() {
  const [open, setOpen] = useState<string | null>(null)

  return (
    <section id="projects" className="py-20 px-4 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-3 text-slate-900 dark:text-white">Engineering Projects</h2>
        <p className="text-center text-slate-600 dark:text-slate-400 mb-12">Sanitized case studies. Open one for details.</p>
        <div className="grid gap-5 md:grid-cols-2 items-start">
          {projectCases.map((p, i) => {
            const isOpen = open === p.title
            return (
              <motion.article
                key={p.title}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
                style={{ borderTop: `4px solid ${p.accent}`, backgroundImage: `linear-gradient(160deg, ${p.accent}14, transparent 55%)` }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : p.title)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-5 flex items-start gap-4"
                >
                  <div className="flex-1">
                    <h3 className="text-lg font-bold" style={{ color: p.accent }}>{p.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{p.problem}</p>
                    <ol className="mt-4 space-y-0">
                      {p.flow.map((n, idx) => (
                        <li key={n} className="flex items-center gap-3 relative pb-2 last:pb-0">
                          {idx < p.flow.length - 1 && (
                            <span className="absolute left-[11px] top-6 bottom-0 w-0.5" style={{ background: `${p.accent}66` }} />
                          )}
                          <span
                            className="relative z-10 w-6 h-6 shrink-0 rounded-full text-xs font-bold flex items-center justify-center text-white"
                            style={{ background: p.accent }}
                          >
                            {idx + 1}
                          </span>
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{n}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <ChevronDown className={`w-5 h-5 mt-1 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 border-t border-slate-200 dark:border-slate-700 pt-4">
                        <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700 dark:text-slate-300 mb-4">
                          {p.work.map((w) => (
                            <li key={w}>{w}</li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {p.stack.map((t) => (
                            <span key={t} className="text-xs px-2 py-1 rounded-full font-medium" style={{ background: `${p.accent}26`, color: p.accent }}>
                              {t}
                            </span>
                          ))}
                        </div>
                        {p.repo && (
                          <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 mt-3 text-sm text-blue-600 dark:text-blue-400 hover:underline">
                            <Github className="w-4 h-4" />
                            Repository
                          </a>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
