'use client'

import { motion } from 'framer-motion'
import { Award, Users, Cloud, Blocks, GitBranch, Container, Activity, Network, type LucideIcon } from 'lucide-react'
import { recognition, stackGroups } from '@/data/portfolioData'

const groupIcons: Record<string, LucideIcon> = {
  AWS: Cloud,
  'IaC & Automation': Blocks,
  'CI/CD': GitBranch,
  'Kubernetes & Containers': Container,
  Observability: Activity,
  'Networking & DR': Network,
}

export default function TechAndCommunity() {
  return (
    <>
      <section id="stack" className="relative py-24 px-4 overflow-hidden bg-[#232F3E] dark:bg-[#161c27]">
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="relative max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-3">Technical Stack</h2>
            <p className="text-slate-300">The tools I use to build, automate, deploy, monitor and recover infrastructure.</p>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {stackGroups.map((g, i) => {
              const Icon = groupIcons[g.title] ?? Cloud
              return (
                <motion.div
                  key={g.title}
                  className="group relative p-6 rounded-xl bg-white/5 border border-white/10 hover:border-[#FF9900]/70 hover:bg-white/10 transition-colors"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                >
                  <div className="absolute top-0 left-6 right-6 h-0.5 bg-gradient-to-r from-[#FF9900] to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />
                  <div className="flex items-center gap-3 mb-4">
                    <span className="p-2.5 rounded-lg bg-[#FF9900]/15 text-[#FF9900]">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="font-bold text-lg text-white">{g.title}</h3>
                    <span className="ml-auto text-xs text-slate-400">{g.items.length}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((item) => (
                      <span
                        key={item}
                        className="text-xs font-medium px-3 py-1.5 rounded-md bg-white/10 text-slate-100 border border-white/10 hover:bg-[#FF9900] hover:text-[#232F3E] hover:border-[#FF9900] transition-colors cursor-default"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="community" className="py-20 px-4 bg-white dark:bg-slate-900">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-slate-900 dark:text-white">Community & Recognition</h2>
          <div className="p-6 mb-8 rounded-lg border-2 border-[#FF9900] bg-slate-50 dark:bg-slate-800">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-6 h-6 text-[#FF9900]" />
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Leader — AWS User Group Kosova</h3>
            </div>
            <p className="text-slate-700 dark:text-slate-300">
              Lead the local AWS community and organize technical events and workshops that connect students and professionals with cloud
              technologies and AWS learning opportunities.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {recognition.map((r) => (
              <div key={r.title} className="p-5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <Award className="w-6 h-6 text-[#FF9900] mb-2" />
                <h3 className="font-bold text-slate-900 dark:text-white">{r.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{r.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
