import { getProjectAssets } from '@/lib/assets'
import { PROJECTS } from '@/lib/projects'
import { SectionHeading } from './reveal'
import { ProjectCarousel } from './project-carousel'

export function ProjectsSection() {
  const projects = PROJECTS.map((project) => {
    const assets = getProjectAssets(project.slug)
    return {
      slug: project.slug,
      title: project.title,
      category: project.category,
      description: project.description,
      tags: project.tags,
      accent: project.accent,
      cover: assets?.cover ?? null,
      kind: assets?.kind ?? 'web',
    }
  })

  return (
    <section id="projects" className="relative scroll-mt-20 px-5 py-24 md:px-8 md:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 mx-auto h-[60%] max-w-5xl rounded-full bg-violet/15 blur-[120px]"
      />
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Selected Works"
          subtitle="Turning creative ideas into meaningful digital experiences."
        />
        <ProjectCarousel projects={projects} />
      </div>
    </section>
  )
}
