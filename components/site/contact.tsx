import { ArrowUpRight, Mail } from 'lucide-react'
import { BehanceIcon, DribbbleIcon, LinkedinIcon } from '@/components/icons/brand-icons'
import { EMAIL, SOCIALS } from '@/lib/site'
import { ContactForm } from './contact-form'
import { Reveal, SectionHeading } from './reveal'

const CONTACTS = [
  { label: 'Email', value: EMAIL, href: SOCIALS.email, Icon: Mail, external: true },
  { label: 'LinkedIn', value: 'in/yashvi-patel2713', href: SOCIALS.linkedin, Icon: LinkedinIcon, external: true },
  { label: 'Behance', value: 'behance.net/yashvipatel34', href: SOCIALS.behance, Icon: BehanceIcon, external: true },
  { label: 'Dribbble', value: 'dribbble.com/yashvipatel0327', href: SOCIALS.dribbble, Icon: DribbbleIcon, external: true },
]

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden px-5 py-24 md:px-8 md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-drift absolute -bottom-40 -left-20 size-[40rem] rounded-full bg-violet/20 blur-[120px]" />
        <div className="animate-drift-slow absolute -right-20 top-0 size-[32rem] rounded-full bg-sky/15 blur-[120px]" />
        <div className="animate-float absolute right-[10%] top-[15%] hidden size-20 rounded-3xl border border-lavender/30 bg-violet/10 backdrop-blur-md lg:block" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Contact"
            title="Let's Create Something Together."
            subtitle="Have an idea, opportunity, or project in mind? I'd love to connect and explore possibilities."
          />
          <ul className="flex flex-col gap-3">
            {CONTACTS.map(({ label, value, href, Icon, external }, i) => (
              <Reveal as="li" key={label} delay={0.1 + i * 0.06}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="glass group flex items-center gap-4 rounded-2xl p-4 transition-all duration-300 hover:border-lavender/50 hover:shadow-[0_0_36px_-10px_var(--violet)]"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-violet/15 text-lavender">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">{label}</span>
                    <span className="truncate font-medium">{value}</span>
                  </span>
                  <ArrowUpRight
                    className="size-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </a>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={0.15}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
