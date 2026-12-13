'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw } from 'lucide-react'
import { ProjectVisual } from './project-visual'
import type { ProjectImage, ScreenKind } from '@/lib/assets'
import { cn } from '@/lib/utils'

export type CarouselProject = {
  slug: string
  title: string
  category: string
  description: string
  tags: string[]
  accent: string
  cover: ProjectImage | null
  kind: ScreenKind
}

function useCanHover() {
  const [canHover, setCanHover] = useState(false)
  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setCanHover(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return canHover
}

function FlipCard({ project, index, canHover }: { project: CarouselProject; index: number; canHover: boolean }) {
  const router = useRouter()
  const [flipped, setFlipped] = useState(false)
  const tiltX = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })
  const tiltY = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })
  const href = `/projects/${project.slug}`

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canHover) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    tiltX.set(-py * 8)
    tiltY.set(px * 8)
  }

  const resetTilt = () => {
    tiltX.set(0)
    tiltY.set(0)
  }

  const handleFrontActivate = () => {
    if (canHover) router.push(href)
    else setFlipped(true)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="w-[85vw] shrink-0 snap-center sm:w-[420px] lg:w-auto"
    >
      <motion.div
        style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 1400 }}
        onPointerMove={handleMove}
        onMouseEnter={() => canHover && setFlipped(true)}
        onMouseLeave={() => {
          resetTilt()
          if (canHover) setFlipped(false)
        }}
        onClick={canHover ? () => router.push(href) : undefined}
        data-cursor="view"
        className="group relative aspect-[4/5] w-full [perspective:1400px]"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="preserve-3d relative size-full will-change-transform"
        >
          {/* Front */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              handleFrontActivate()
            }}
            aria-label={canHover ? `Open ${project.title} case study` : `Show details for ${project.title}`}
            tabIndex={flipped ? -1 : 0}
            aria-hidden={flipped}
            className="backface-hidden absolute inset-0 flex flex-col overflow-hidden rounded-3xl border border-border bg-card text-left shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)] transition-[border-color,box-shadow] duration-500 [transform:rotateY(0deg)] group-hover:border-lavender/50 group-hover:shadow-[0_0_60px_-12px_var(--violet)]"
          >
            <ProjectVisual
              image={project.cover}
              kind={project.kind}
              alt={`${project.title} cover`}
              accent={project.accent}
              className="m-3 mb-0 min-h-0 flex-1 rounded-2xl"
              sizes="(min-width: 1024px) 400px, 85vw"
            />
            <div className="flex items-end justify-between gap-4 p-6">
              <div className="flex min-w-0 flex-col gap-2">
                <span className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.18em] text-lavender">
                  {project.category}
                </span>
                <h3 className="text-balance text-2xl font-semibold leading-tight">{project.title}</h3>
              </div>
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-secondary transition-all duration-500 group-hover:rotate-45 group-hover:border-lavender/60 group-hover:bg-primary group-hover:text-primary-foreground">
                <ArrowUpRight className="size-5" aria-hidden="true" />
              </span>
            </div>
          </button>

          {/* Back */}
          <div
            aria-hidden={!flipped}
            className="backface-hidden absolute inset-0 flex flex-col gap-6 overflow-hidden rounded-3xl border border-lavender/40 bg-card p-6 [transform:rotateY(180deg)] md:p-8"
            style={{
              backgroundImage: `radial-gradient(circle at 100% 0%, ${project.accent}30, transparent 55%), radial-gradient(circle at 0% 100%, color-mix(in oklab, var(--violet) 35%, transparent), transparent 60%)`,
            }}
          >
            <div className="bg-dots pointer-events-none absolute inset-0 opacity-40" />
            <div className="relative flex items-start justify-between gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-lavender">
                {String(index + 1).padStart(2, '0')} / Project
              </span>
              {!canHover && (
                <button
                  type="button"
                  onClick={() => setFlipped(false)}
                  tabIndex={flipped ? 0 : -1}
                  aria-label="Flip card back"
                  data-cursor="icon"
                  className="flex size-9 items-center justify-center rounded-full border border-border bg-secondary"
                >
                  <RotateCcw className="size-4" />
                </button>
              )}
            </div>
            <div className="relative flex flex-col gap-4">
              <h3 className="text-balance text-3xl font-semibold leading-tight md:text-4xl">{project.title}</h3>
              <p className="text-pretty leading-relaxed text-muted-foreground">{project.description}</p>
            </div>
            <ul className="relative flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-border bg-secondary px-3 py-1 text-xs text-foreground/90">
                  {tag}
                </li>
              ))}
            </ul>
            <Link
              href={href}
              onClick={(e) => e.stopPropagation()}
              data-cursor="button"
              tabIndex={flipped ? 0 : -1}
              className="group/cta relative mt-auto inline-flex h-12 items-center justify-between rounded-full bg-primary pl-6 pr-2 font-medium text-primary-foreground transition-shadow hover:shadow-[0_0_40px_-6px_var(--violet)]"
            >
              View Case Study
              <span className="flex size-9 items-center justify-center rounded-full bg-primary-foreground text-primary transition-transform group-hover/cta:translate-x-0.5">
                <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export function ProjectCarousel({ projects }: { projects: CarouselProject[] }) {
  const canHover = useCanHover()
  const trackRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const handleScroll = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const children = Array.from(track.children) as HTMLElement[]
    const center = track.scrollLeft + track.clientWidth / 2
    let closest = 0
    let min = Number.POSITIVE_INFINITY
    children.forEach((child, i) => {
      const distance = Math.abs(child.offsetLeft + child.clientWidth / 2 - center)
      if (distance < min) {
        min = distance
        closest = i
      }
    })
    setActiveIndex(closest)
  }, [])

  const scrollTo = (index: number) => {
    const track = trackRef.current
    const child = track?.children[index] as HTMLElement | undefined
    if (!track || !child) return
    track.scrollTo({ left: child.offsetLeft - (track.clientWidth - child.clientWidth) / 2, behavior: 'smooth' })
  }

  return (
    <div className="mt-14 flex flex-col gap-8 md:mt-20">
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:-mx-8 md:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project, i) => (
          <FlipCard key={project.slug} project={project} index={i} canHover={canHover} />
        ))}
      </div>

      <div className="flex items-center justify-between gap-4 lg:hidden">
        <div className="flex items-center gap-2" role="tablist" aria-label="Project slides">
          {projects.map((project, i) => (
            <button
              key={project.slug}
              type="button"
              role="tab"
              aria-selected={activeIndex === i}
              aria-label={`Go to ${project.title}`}
              onClick={() => scrollTo(i)}
              className={cn(
                'h-1.5 rounded-full transition-all duration-500',
                activeIndex === i ? 'w-8 bg-lavender' : 'w-3 bg-foreground/20',
              )}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollTo(Math.max(0, activeIndex - 1))}
            disabled={activeIndex === 0}
            aria-label="Previous project"
            className="glass flex size-11 items-center justify-center rounded-full disabled:opacity-40"
          >
            <ArrowLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollTo(Math.min(projects.length - 1, activeIndex + 1))}
            disabled={activeIndex === projects.length - 1}
            aria-label="Next project"
            className="glass flex size-11 items-center justify-center rounded-full disabled:opacity-40"
          >
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>

      <p className="text-center text-sm text-muted-foreground">
        {canHover ? 'Hover a card to preview \u00B7 click to open the case study' : 'Tap a card to flip it'}
      </p>
    </div>
  )
}
