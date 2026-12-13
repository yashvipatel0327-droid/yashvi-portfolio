import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { ProjectVisual } from '@/components/site/project-visual'
import { Reveal } from '@/components/site/reveal'
import { ScreenGallery } from '@/components/site/screen-gallery'
import { getProjectAssets } from '@/lib/assets'
import { PROJECTS, getProject } from '@/lib/projects'
import { cn } from '@/lib/utils'

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  return { title: project.title, description: project.description }
}

function Block({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal as="section" className="grid gap-6 border-t border-border py-14 md:grid-cols-[220px_1fr] md:gap-12 md:py-20">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-lavender">{label}</span>
        <h2 className="text-2xl font-semibold md:text-3xl">{title}</h2>
      </div>
      <div className="text-pretty leading-relaxed text-muted-foreground md:text-lg">{children}</div>
    </Reveal>
  )
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const assets = getProjectAssets(slug)
  const kind = assets?.kind ?? 'web'
  const cover = assets?.cover ?? null
  const gallery = assets?.gallery ?? []
  const showcase = kind === 'mobile' ? [cover, ...gallery.filter((g) => g.src !== cover?.src)].filter((g) => g !== null).slice(0, 3) : []
  const index = PROJECTS.findIndex((p) => p.slug === slug)
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length]
  const next = PROJECTS[(index + 1) % PROJECTS.length]

  return (
    <main className="px-5 pb-24 pt-28 md:px-8 md:pt-36">
      <article className="mx-auto max-w-6xl">
        <Reveal>
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            Back to Selected Works
          </Link>
        </Reveal>

        <header className="mt-10 flex flex-col gap-6">
          <Reveal delay={0.05}>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-lavender">{project.category}</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="text-balance text-5xl font-semibold leading-[1] tracking-tight md:text-7xl lg:text-8xl">
              {project.title}
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
              {project.description}
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-border bg-secondary px-4 py-1.5 text-sm">
                  {tag}
                </li>
              ))}
            </ul>
          </Reveal>
        </header>

        <Reveal delay={0.25} className="mt-12 md:mt-16">
          {kind === 'mobile' && showcase.length > 0 ? (
            <div
              className="flex aspect-[4/5] items-center justify-center gap-4 overflow-hidden rounded-[2rem] border border-border bg-secondary p-6 shadow-[0_60px_120px_-60px_var(--violet)] sm:aspect-[16/10] md:gap-8 md:p-10"
              style={{ backgroundImage: `radial-gradient(circle at 50% 0%, ${project.accent}40, transparent 65%)` }}
            >
              {showcase.map((image, i) => (
                <Image
                  key={image.src}
                  src={image.src}
                  alt={`${project.title} screen ${i + 1}`}
                  width={image.width}
                  height={image.height}
                  priority
                  sizes="(min-width: 768px) 300px, 70vw"
                  className={cn(
                    'h-full w-auto max-w-full rounded-2xl object-contain shadow-[0_30px_60px_-24px_rgb(0_0_0/0.85)] ring-1 ring-border md:rounded-3xl',
                    i > 0 && 'hidden sm:block',
                    i === 1 && 'sm:h-[92%]',
                  )}
                />
              ))}
            </div>
          ) : (
            <ProjectVisual
              image={cover}
              kind={kind}
              alt={`${project.title} homepage`}
              accent={project.accent}
              priority
              sizes="(min-width: 1152px) 1152px, 100vw"
              className="aspect-[16/9] rounded-[2rem] border border-border shadow-[0_60px_120px_-60px_var(--violet)]"
            />
          )}
        </Reveal>

        <div className="mt-16 md:mt-24">
          <Block label="01" title="Overview">
            <p>{project.overview}</p>
          </Block>
          <Block label="02" title="Problem Statement">
            <p>{project.problem}</p>
          </Block>
          <Block label="03" title="Project Goals">
            <ul className="flex flex-col gap-3">
              {project.goals.map((goal) => (
                <li key={goal} className="flex gap-3">
                  <Check className="mt-1 size-5 shrink-0 text-lavender" aria-hidden="true" />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </Block>
          <Block label="04" title="Design Approach">
            <div className="grid gap-4 sm:grid-cols-3">
              {project.approach.map((step) => (
                <div key={step.title} className="glass flex flex-col gap-2 rounded-2xl p-5">
                  <h3 className="font-heading text-lg font-medium text-foreground">{step.title}</h3>
                  <p className="text-base leading-relaxed">{step.body}</p>
                </div>
              ))}
            </div>
          </Block>
        </div>

        <section className="border-t border-border py-14 md:py-20">
          <Reveal className="mb-10 flex flex-col gap-2">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-lavender">05</span>
            <h2 className="text-2xl font-semibold md:text-3xl">Final UI Screens</h2>
          </Reveal>
          {gallery.length > 0 ? (
            <Reveal>
              <ScreenGallery images={gallery} kind={kind} title={project.title} />
            </Reveal>
          ) : (
            <p className="text-muted-foreground">Screens coming soon.</p>
          )}
        </section>

        <Block label="06" title="Impact">
          <p>{project.impact}</p>
        </Block>
        <Block label="07" title="Key Learnings">
          <ul className="flex flex-col gap-3">
            {project.learnings.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-lavender" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Block>
        <Block label="08" title="What Comes Next">
          <p>{project.next}</p>
        </Block>

        <nav aria-label="Project navigation" className="mt-10 grid gap-4 border-t border-border pt-10 sm:grid-cols-2">
          <Link
            href={`/projects/${prev.slug}`}
            className="glass group flex flex-col gap-2 rounded-3xl p-6 transition-all hover:border-lavender/50 hover:shadow-[0_0_40px_-12px_var(--violet)]"
          >
            <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
              Previous project
            </span>
            <span className="font-heading text-xl font-medium md:text-2xl">{prev.title}</span>
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            className="glass group flex flex-col items-end gap-2 rounded-3xl p-6 text-right transition-all hover:border-lavender/50 hover:shadow-[0_0_40px_-12px_var(--violet)]"
          >
            <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              Next project
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
            <span className="font-heading text-xl font-medium md:text-2xl">{next.title}</span>
          </Link>
        </nav>
      </article>
    </main>
  )
}
