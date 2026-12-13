'use client'

import { motion } from 'framer-motion'
import { Search, Target, PenTool, Sparkles } from 'lucide-react'
import { SectionHeading } from './reveal'

const STEPS = [
  { n: '01', title: 'Discover', body: 'Understanding the problem, users, and project requirements.', Icon: Search },
  { n: '02', title: 'Define', body: 'Identifying goals, organizing information, and planning the experience.', Icon: Target },
  { n: '03', title: 'Design', body: 'Creating layouts, visual systems, prototypes, and interactions.', Icon: PenTool },
  { n: '04', title: 'Refine', body: 'Improving usability, consistency, and visual details.', Icon: Sparkles },
]

export function Process() {
  return (
    <section id="process" className="relative px-5 py-24 md:px-8 md:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="My Design Process" title="How I Bring Ideas to Life" />
        <div className="relative mt-16 md:mt-20">
          <div aria-hidden="true" className="absolute left-0 right-0 top-7 hidden h-px bg-border lg:block">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              className="h-full origin-left bg-gradient-to-r from-lavender via-violet to-sky"
            />
          </div>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {STEPS.map(({ n, title, body, Icon }, i) => (
              <motion.li
                key={n}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col gap-5"
              >
                <span className="relative flex size-14 items-center justify-center rounded-2xl border border-lavender/40 bg-background text-lavender shadow-[0_0_32px_-6px_var(--violet)] transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_0_48px_-4px_var(--violet)]">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <div className="glass flex flex-1 flex-col gap-3 rounded-3xl p-6 transition-colors duration-500 group-hover:border-lavender/40">
                  <span className="font-mono text-sm text-lavender">{n}</span>
                  <h3 className="text-2xl font-semibold">{title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{body}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
