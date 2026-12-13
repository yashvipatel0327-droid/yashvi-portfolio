'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { ResumeButton } from './links'
import { NAV_ITEMS } from '@/lib/site'
import { cn } from '@/lib/utils'

export function Navbar({ resumeHref }: { resumeHref: string | null }) {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>(isHome ? 'home' : 'projects')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isHome) {
      setActive('projects')
      return
    }
    const updateActive = () => {
      const probe = window.innerHeight * 0.4
      let current: string = NAV_ITEMS[0].id
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= probe) current = item.id
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      setActive(atBottom ? NAV_ITEMS[NAV_ITEMS.length - 1].id : current)
    }
    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [isHome])

  // Arriving from another page (e.g. /projects/x -> /#about): scroll once layout has settled.
  useEffect(() => {
    if (!isHome || !window.location.hash) return
    const id = decodeURIComponent(window.location.hash.slice(1))
    const timer = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }), 120)
    return () => window.clearTimeout(timer)
  }, [isHome])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const handleNav = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    setOpen(false)
    if (!isHome) return
    const target = document.getElementById(id)
    if (!target) return
    e.preventDefault()
    // Unlock scrolling immediately; the effect that clears it runs after this frame.
    document.body.style.overflow = ''
    requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      window.history.replaceState(null, '', id === 'home' ? '/' : `#${id}`)
      setActive(id)
    })
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled ? 'border-b border-border bg-background/60 backdrop-blur-xl' : 'bg-transparent',
      )}
    >
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:h-20 md:px-8">
        <Link href="/#home" className="group flex items-center gap-3" onClick={handleNav('home')}>
          <span className="glass flex size-10 items-center justify-center rounded-xl font-heading text-sm font-bold tracking-tight transition-all group-hover:border-lavender/60 group-hover:shadow-[0_0_24px_-4px_var(--violet)]">
            <span className="text-gradient">YP</span>
          </span>
          <span className="sr-only">Yashvi Patel, home</span>
          <span className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-success" />
            </span>
            Open to Opportunities
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id
            return (
              <li key={item.id}>
                <Link
                  href={`/#${item.id}`}
                  onClick={handleNav(item.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'group relative block px-4 py-2 text-sm transition-colors',
                    isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {item.label}
                  <span className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-lavender to-sky transition-transform duration-300 group-hover:scale-x-100" />
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-card/80 ring-1 ring-border"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-3">
          <ResumeButton href={resumeHref} variant="compact" label="Download CV" className="hidden sm:inline-flex" />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="glass flex size-10 items-center justify-center rounded-xl md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-16 h-[calc(100dvh-4rem)] border-t border-border bg-background/95 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-8">
              {NAV_ITEMS.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    href={`/#${item.id}`}
                    onClick={handleNav(item.id)}
                    className={cn(
                      'block py-3 font-heading text-3xl font-medium',
                      active === item.id ? 'text-gradient' : 'text-foreground',
                    )}
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="flex flex-col gap-4 px-5">
              <ResumeButton href={resumeHref} label="Download CV" />
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="size-2 rounded-full bg-success" />
                Open to Opportunities
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
