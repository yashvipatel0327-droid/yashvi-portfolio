import { GraduationCap, Cloud } from 'lucide-react'
import { Reveal, SectionHeading } from './reveal'

export function Education() {
  return (
    <section id="education" className="relative px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Education" title="My Education" align="center" />
        <ol className="relative mt-14 border-l border-border pl-8 md:pl-12">
          <Reveal as="li" className="relative">
            <span className="absolute -left-[calc(2rem+1.25rem+1px)] top-6 flex size-10 items-center justify-center rounded-full border border-lavender/50 bg-background text-lavender shadow-[0_0_30px_-4px_var(--violet)] md:-left-[calc(3rem+1.25rem+1px)]">
              <GraduationCap className="size-5" aria-hidden="true" />
            </span>
            <article className="glass group relative overflow-hidden rounded-3xl p-6 transition-colors duration-500 hover:border-lavender/40 md:p-8">
              <div
                aria-hidden="true"
                className="absolute -right-20 -top-20 size-56 rounded-full bg-violet/20 blur-3xl transition-opacity duration-500 group-hover:opacity-100 md:opacity-60"
              />
              <span className="relative font-mono text-xs uppercase tracking-[0.2em] text-lavender">Degree</span>
              <h3 className="relative mt-3 text-balance text-2xl font-semibold md:text-3xl">
                Bachelor of Science in Information Technology
              </h3>
              <p className="relative mt-4 inline-flex items-center gap-2 rounded-full bg-sky/10 px-4 py-2 text-sm text-sky">
                <Cloud className="size-4" aria-hidden="true" />
                Specialization: Cloud and Application Development
              </p>
            </article>
          </Reveal>
        </ol>
      </div>
    </section>
  )
}
