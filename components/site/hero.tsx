'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { ResumeButton, SocialLinks } from './links'

const HEADING = ['Designing', 'Digital', 'Experiences', 'That', 'Feel', 'Effortless.']
const ease = [0.22, 1, 0.36, 1] as const

export function Hero({ resumeHref }: { resumeHref: string | null }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const shapesY = useTransform(scrollYProgress, [0, 1], [0, -160])

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-24 pt-32 md:px-8"
    >
      <div
        aria-hidden="true"
        className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,black,transparent)]"
      />

      <motion.div aria-hidden="true" style={{ y: shapesY }} className="pointer-events-none absolute inset-0">
        <div className="animate-float absolute right-[8%] top-[18%] hidden size-40 rounded-[2.5rem] border border-lavender/30 bg-gradient-to-br from-violet/30 to-sky/10 shadow-[0_30px_80px_-20px_var(--violet)] backdrop-blur-md [transform:rotate(18deg)] md:block" />
        <div
          className="animate-float absolute bottom-[18%] right-[22%] hidden size-24 rounded-full bg-[radial-gradient(circle_at_30%_30%,var(--lavender),var(--violet)_55%,transparent_75%)] opacity-80 md:block"
          style={{ animationDelay: '2s' }}
        />
        <div
          className="animate-float absolute left-[6%] top-[62%] size-16 rounded-full border-2 border-sky/40"
          style={{ animationDelay: '1s' }}
        />
        <div
          className="animate-float absolute right-[38%] top-[12%] size-3 rounded-full bg-sky shadow-[0_0_20px_4px_var(--sky)]"
          style={{ animationDelay: '3s' }}
        />
      </motion.div>

      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="relative mx-auto w-full max-w-7xl">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="glass mb-8 inline-flex items-center gap-3 rounded-full px-4 py-2 text-sm text-muted-foreground"
        >
          <span className="size-1.5 rounded-full bg-lavender shadow-[0_0_12px_2px_var(--violet)]" aria-hidden="true" />
          {"Hey, I'm "}
          <span className="font-medium text-foreground">Yashvi Patel.</span>
        </motion.p>

        <h1 className="max-w-5xl text-balance text-5xl font-semibold leading-[0.98] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
          {HEADING.map((word, i) => (
            <span key={word} className="inline-block overflow-hidden pb-2 align-bottom">
              <motion.span
                className={`mr-[0.22em] inline-block ${word === 'Effortless.' ? 'text-gradient' : ''}`}
                initial={{ y: '110%', rotate: 4 }}
                animate={{ y: '0%', rotate: 0 }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.08, ease }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75, ease }}
          className="mt-8 flex flex-col gap-4 md:mt-10"
        >
          <p className="font-heading text-lg font-medium text-lavender md:text-xl">
            UI/UX Designer <span className="text-muted-foreground">|</span> Aspiring Frontend Developer
          </p>
          <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground md:text-lg">
            I transform ideas into thoughtful digital experiences through creative design, intuitive interfaces, and
            user-centered thinking.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease }}
          className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-6 font-medium text-background transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_40px_-6px_var(--lavender)]"
            >
              Explore My Work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <ResumeButton href={resumeHref} variant="outline" />
          </div>
          <SocialLinks />
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground md:flex"
      >
        Scroll
        <span className="flex h-10 w-6 justify-center rounded-full border border-border pt-2">
          <motion.span
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
          >
            <ArrowDown className="size-3" />
          </motion.span>
        </span>
      </motion.a>
    </section>
  )
}
