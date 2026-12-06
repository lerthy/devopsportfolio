'use client'

import { Award, Users } from 'lucide-react'
import { recognition, stackGroups } from '@/data/portfolioData'

export default function TechAndCommunity() {
  return (
    <>
      <section id="stack" className="py-20 px-4 bg-slate-50 dark:bg-slate-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-slate-900 dark:text-white">Technical Stack</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {stackGroups.map((g) => (
              <div key={g.title} className="p-5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                <h3 className="font-bold mb-3 text-slate-900 dark:text-white">{g.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((i) => (
                    <span key={i} className="text-xs px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200">
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            ))}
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
