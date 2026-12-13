'use client'

import Link from 'next/link'
import { ArrowUp } from 'lucide-react'
import { NAV_ITEMS } from '@/lib/site'
import { SocialLinks } from './links'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-border px-5 pb-10 pt-16 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-12">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div className="flex flex-col gap-4">
            <Link href="/#home" className="flex items-center gap-3">
              <span className="glass flex size-11 items-center justify-center rounded-xl font-heading font-bold">
                <span className="text-gradient">YP</span>
              </span>
              <span className="font-heading text-xl font-semibold">Yashvi Patel</span>
            </Link>
            <p className="max-w-xs text-pretty leading-relaxed text-muted-foreground">
              Designed with curiosity. Built with creativity.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/#${item.id}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col-reverse items-start justify-between gap-6 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-muted-foreground" suppressHydrationWarning>
            {'\u00A9'} {year} Yashvi Patel. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <SocialLinks size="sm" />
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground transition-all hover:-translate-y-1 hover:shadow-[0_0_24px_-4px_var(--violet)]"
            >
              <ArrowUp className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
