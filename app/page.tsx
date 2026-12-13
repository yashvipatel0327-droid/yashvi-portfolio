import { About } from '@/components/site/about'
import { Contact } from '@/components/site/contact'
import { Education } from '@/components/site/education'
import { Hero } from '@/components/site/hero'
import { Process } from '@/components/site/process'
import { ProjectsSection } from '@/components/site/projects-section'
import { Skills } from '@/components/site/skills'
import { getProfilePhoto, getResumeHref } from '@/lib/assets'

export default function HomePage() {
  const resumeHref = getResumeHref()

  return (
    <main>
      <Hero resumeHref={resumeHref} />
      <ProjectsSection />
      <About resumeHref={resumeHref} photo={getProfilePhoto()} />
      <Education />
      <Skills />
      <Process />
      <Contact />
    </main>
  )
}
