'use client'

import { motion } from 'framer-motion'
import { Github, ChevronRight } from 'lucide-react'
import { projectCases } from '@/data/portfolioData'

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-3 text-slate-900 dark:text-white">Engineering Projects</h2>
        <p className="text-center text-slate-600 dark:text-slate-400 mb-12">
          Case studies with sanitized architecture. Production work and personal lab work are labelled separately.
        </p>
        <div className="grid gap-8 md:grid-cols-2">
          {projectCases.map((p, i) => (
            <motion.article
              key={p.title}
              className="p-6 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 shadow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
            >
              <span
                className={`text-xs font-semibold px-2 py-1 rounded ${
                  p.kind === 'Production' ? 'bg-[#FF9900]/20 text-[#b36b00] dark:text-[#FF9900]' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'
                }`}
              >
                {p.kind}
              </span>
              <h3 className="text-xl font-bold mt-3 mb-2 text-slate-900 dark:text-white">{p.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
                <strong>Problem: </strong>
                {p.problem}
              </p>
              <div className="flex flex-wrap items-center gap-1 mb-4" aria-label="Architecture">
                {p.flow.map((n, idx) => (
                  <span key={n} className="flex items-center gap-1">
                    <span className="text-xs px-2 py-1 rounded bg-[#232F3E] text-white">{n}</span>
                    {idx < p.flow.length - 1 && <ChevronRight className="w-4 h-4 text-slate-400" />}
                  </span>
                ))}
              </div>
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700 dark:text-slate-300 mb-4">
                {p.work.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mb-4">
                {p.stack.map((t) => (
                  <span key={t} className="text-xs px-2 py-1 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200">
                    {t}
                  </span>
                ))}
              </div>
              <p className="text-sm italic text-slate-600 dark:text-slate-400 mb-3">Learned: {p.learned}</p>
              {p.repo && (
                <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400 hover:underline">
                  <Github className="w-4 h-4" />
                  Repository
                </a>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
