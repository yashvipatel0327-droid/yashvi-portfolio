import { Download, Mail } from 'lucide-react'
import { BehanceIcon, DribbbleIcon, LinkedinIcon } from '@/components/icons/brand-icons'
import { RESUME_FILENAME, SOCIALS } from '@/lib/site'
import { cn } from '@/lib/utils'

type ResumeButtonProps = {
  href: string | null
  variant?: 'primary' | 'outline' | 'compact'
  label?: string
  className?: string
}

const resumeVariants = {
  primary:
    'h-12 px-6 bg-primary text-primary-foreground hover:shadow-[0_0_40px_-6px_var(--violet)] hover:-translate-y-0.5',
  outline: 'h-12 px-6 glass text-foreground hover:border-lavender/60 hover:-translate-y-0.5',
  compact: 'h-9 px-4 text-sm bg-primary text-primary-foreground hover:shadow-[0_0_28px_-6px_var(--violet)]',
}

export function ResumeButton({ href, variant = 'primary', label = 'Download Resume', className }: ResumeButtonProps) {
  const base = cn(
    'group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2',
    resumeVariants[variant],
    className,
  )

  if (!href) {
    return (
      <span
        role="link"
        aria-disabled="true"
        title="Resume PDF has not been uploaded yet"
        className={cn(base, 'cursor-not-allowed opacity-50 hover:translate-y-0 hover:shadow-none')}
      >
        <Download className="size-4" aria-hidden="true" />
        {label}
      </span>
    )
  }

  return (
    <a href={href} download={RESUME_FILENAME} className={base}>
      <Download className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
      {label}
    </a>
  )
}

const SOCIAL_ITEMS = [
  { label: 'LinkedIn', href: SOCIALS.linkedin, Icon: LinkedinIcon, external: true },
  { label: 'Behance', href: SOCIALS.behance, Icon: BehanceIcon, external: true },
  { label: 'Dribbble', href: SOCIALS.dribbble, Icon: DribbbleIcon, external: true },
  { label: 'Email', href: SOCIALS.email, Icon: Mail, external: true },
] as const

export function SocialLinks({ className, size = 'md' }: { className?: string; size?: 'sm' | 'md' }) {
  return (
    <ul className={cn('flex items-center gap-3', className)}>
      {SOCIAL_ITEMS.map(({ label, href, Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className={cn(
              'glass flex items-center justify-center rounded-full text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-lavender/60 hover:text-foreground hover:shadow-[0_0_24px_-4px_var(--violet)]',
              size === 'md' ? 'size-11' : 'size-9',
            )}
          >
            <Icon className={size === 'md' ? 'size-[18px]' : 'size-4'} />
          </a>
        </li>
      ))}
    </ul>
  )
}
