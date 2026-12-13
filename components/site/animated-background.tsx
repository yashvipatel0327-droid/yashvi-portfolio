'use client'

import { motion, useScroll, useTransform } from 'framer-motion'

const PARTICLES = Array.from({ length: 36 }, (_, i) => ({
  left: (i * 37.3) % 100,
  top: (i * 61.7) % 100,
  size: (i % 3) + 1,
  delay: (i % 7) * 0.6,
}))

const TRAILS = [
  { top: '22%', delay: '0s', width: '28vw' },
  { top: '58%', delay: '4s', width: '20vw' },
  { top: '84%', delay: '7s', width: '24vw' },
]

export function AnimatedBackground() {
  const { scrollYProgress } = useScroll()
  const blobY = useTransform(scrollYProgress, [0, 1], ['0%', '-25%'])
  const particleY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%'])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />

      <motion.div style={{ y: blobY }} className="absolute inset-0">
        <div className="animate-drift absolute -left-[10%] -top-[10%] size-[55vmax] rounded-full bg-violet/25 blur-[120px]" />
        <div className="animate-drift-slow absolute -right-[15%] top-[30%] size-[45vmax] rounded-full bg-sky/15 blur-[120px]" />
        <div className="animate-drift absolute bottom-[-30%] left-[20%] size-[50vmax] rounded-full bg-lavender/15 blur-[140px]" />
      </motion.div>

      <motion.div style={{ y: particleY }} className="absolute inset-0">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="animate-twinkle absolute rounded-full bg-lavender"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size * 2,
              height: p.size * 2,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </motion.div>

      {TRAILS.map((t, i) => (
        <span
          key={i}
          className="animate-trail absolute left-0 h-px bg-gradient-to-r from-transparent via-lavender/60 to-transparent"
          style={{ top: t.top, width: t.width, animationDelay: t.delay }}
        />
      ))}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,var(--background)_100%)]" />
    </div>
  )
}
