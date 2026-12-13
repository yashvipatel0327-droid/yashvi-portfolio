import Image from 'next/image'
import { Compass, Code, MousePointerClick, Lightbulb } from 'lucide-react'
import { ResumeButton, SocialLinks } from './links'
import { Reveal, SectionHeading } from './reveal'

const EXPLORING = [
  { label: 'User-centered design', Icon: Compass },
  { label: 'Interaction design', Icon: MousePointerClick },
  { label: 'Frontend development', Icon: Code },
  { label: 'Creative problem-solving', Icon: Lightbulb },
]

export function About({ resumeHref, photo }: { resumeHref: string | null; photo: string | null }) {
  return (
    <section id="about" className="relative px-5 py-24 md:px-8 md:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-md">
          <div
            aria-hidden="true"
            className="animate-float absolute -left-6 -top-6 size-24 rounded-3xl border border-lavender/30 bg-violet/20 backdrop-blur-md"
          />
          <div
            aria-hidden="true"
            className="animate-float absolute -bottom-8 -right-4 size-16 rounded-full bg-[radial-gradient(circle_at_30%_30%,var(--sky),var(--violet)_70%)] opacity-80"
            style={{ animationDelay: '1.5s' }}
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border bg-card p-2 shadow-[0_40px_100px_-40px_var(--violet)]">
            <div className="relative size-full overflow-hidden rounded-[1.6rem] bg-secondary">
              {photo ? (
                <Image
                  src={photo}
                  alt="Portrait of Yashvi Patel"
                  fill
                  sizes="(min-width: 1024px) 420px, 90vw"
                  className="object-cover"
                />
              ) : (
                <div
                  role="img"
                  aria-label="Profile photo pending upload"
                  className="flex size-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_30%_20%,color-mix(in_oklab,var(--violet)_45%,transparent),transparent_60%)]"
                >
                  <span className="text-gradient font-heading text-7xl font-bold">YP</span>
                  <span className="text-sm text-muted-foreground">Profile photo pending upload</span>
                </div>
              )}
            </div>
          </div>
          <div className="glass absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl px-4 py-3">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
              <span className="relative inline-flex size-2.5 rounded-full bg-success" />
            </span>
            <span className="text-sm font-medium">Open to Opportunities</span>
          </div>
        </Reveal>

        <div className="flex flex-col gap-8">
          <SectionHeading eyebrow="About Me" title="A Little About Me" />
          <Reveal delay={0.1} className="flex flex-col gap-5 text-pretty leading-relaxed text-muted-foreground md:text-lg">
            <p>
              {"I'm "}
              <span className="text-foreground">Yashvi Patel</span>, an aspiring UI/UX designer with a background in
              Information Technology. I enjoy transforming ideas into meaningful digital experiences through thoughtful
              layouts, clean interfaces, and user-centered design.
            </p>
            <p>
              I am passionate about exploring design trends, understanding user needs, and creating digital products
              that are both visually appealing and easy to use.
            </p>
            <p>
              Alongside UI/UX design, I am developing my frontend development skills to better understand how designs
              translate into functional experiences.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="glass rounded-3xl p-6">
            <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-lavender">Currently Exploring</h3>
            <ul className="grid gap-3 sm:grid-cols-2">
              {EXPLORING.map(({ label, Icon }) => (
                <li key={label} className="flex items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-violet/15 text-lavender">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm">{label}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.3} className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <ResumeButton href={resumeHref} />
            <SocialLinks />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
