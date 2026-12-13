import {
  Braces,
  Brush,
  Code,
  FileCode,
  Frame,
  Image as ImageIcon,
  LayoutGrid,
  MonitorSmartphone,
  MousePointerClick,
  Palette,
  PenTool,
  Search,
  Users,
  Workflow,
  Layers,
  type LucideIcon,
} from 'lucide-react'
import { FigmaIcon } from '@/components/icons/brand-icons'
import { SectionHeading } from './reveal'
import { cn } from '@/lib/utils'

type Skill = { name: string; group: string; Icon: LucideIcon | typeof FigmaIcon }

const DESIGN_SKILLS: Skill[] = [
  { name: 'UI Design', group: 'UI/UX', Icon: LayoutGrid },
  { name: 'UX Design', group: 'UI/UX', Icon: Users },
  { name: 'User Research', group: 'UI/UX', Icon: Search },
  { name: 'Wireframing', group: 'UI/UX', Icon: Frame },
  { name: 'Prototyping', group: 'UI/UX', Icon: Workflow },
  { name: 'Interaction Design', group: 'UI/UX', Icon: MousePointerClick },
  { name: 'Visual Design', group: 'UI/UX', Icon: Palette },
  { name: 'Responsive Design', group: 'UI/UX', Icon: MonitorSmartphone },
]

const TOOL_SKILLS: Skill[] = [
  { name: 'Figma', group: 'Design Tool', Icon: FigmaIcon },
  { name: 'Adobe XD', group: 'Design Tool', Icon: PenTool },
  { name: 'Canva', group: 'Design Tool', Icon: Brush },
  { name: 'Adobe Photoshop', group: 'Design Tool', Icon: ImageIcon },
  { name: 'HTML', group: 'Development', Icon: FileCode },
  { name: 'CSS', group: 'Development', Icon: Braces },
  { name: 'JavaScript', group: 'Development', Icon: Code },
  { name: 'Bootstrap', group: 'Development', Icon: Layers },
]

function SkillCard({ skill }: { skill: Skill }) {
  const { Icon } = skill
  return (
    <li className="glass group/card flex w-60 shrink-0 items-center gap-4 rounded-2xl p-4 transition-all duration-300 [transform:perspective(600px)] hover:-translate-y-1 hover:border-lavender/60 hover:shadow-[0_0_36px_-8px_var(--violet)] hover:[transform:perspective(600px)_rotateX(6deg)] md:w-72 md:p-5">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet/30 to-sky/10 text-lavender ring-1 ring-lavender/20 transition-colors group-hover/card:text-foreground">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <span className="flex flex-col">
        <span className="font-heading text-base font-medium md:text-lg">{skill.name}</span>
        <span className="text-xs text-muted-foreground">{skill.group}</span>
      </span>
    </li>
  )
}

function MarqueeRow({ skills, reverse, label }: { skills: Skill[]; reverse?: boolean; label: string }) {
  return (
    <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <ul aria-label={label} className="sr-only">
        {skills.map((s) => (
          <li key={s.name}>{s.name}</li>
        ))}
      </ul>
      <ul
        aria-hidden="true"
        className={cn(
          'flex w-max gap-4 py-3 group-hover:[animation-play-state:paused] md:gap-5',
          reverse ? 'animate-marquee-reverse' : 'animate-marquee',
        )}
      >
        {[...skills, ...skills].map((skill, i) => (
          <SkillCard key={`${skill.name}-${i}`} skill={skill} />
        ))}
      </ul>
    </div>
  )
}

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-24 md:py-36">
      <div
        aria-hidden="true"
        className="bg-dots pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[50%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky/10 blur-[120px]"
      />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="My Creative Toolkit"
          subtitle="Tools, technologies, and skills I use to bring ideas to life."
          align="center"
        />
      </div>
      <div className="mt-14 flex flex-col gap-4 [--marquee-duration:45s] md:mt-20">
        <MarqueeRow skills={DESIGN_SKILLS} label="UI/UX design skills" />
        <MarqueeRow skills={TOOL_SKILLS} label="Design tools and development skills" reverse />
      </div>
    </section>
  )
}
