'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import type { ProjectImage, ScreenKind } from '@/lib/assets'
import { cn } from '@/lib/utils'

type ScreenGalleryProps = {
  images: ProjectImage[]
  kind: ScreenKind
  title: string
}

export function ScreenGallery({ images, kind, title }: ScreenGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([])
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastIndex = useRef(0)

  const close = useCallback(() => setOpenIndex(null), [])
  const step = useCallback(
    (delta: number) => setOpenIndex((i) => (i === null ? i : (i + delta + images.length) % images.length)),
    [images.length],
  )

  useEffect(() => {
    if (openIndex === null) {
      triggerRefs.current[lastIndex.current]?.focus({ preventScroll: true })
      return
    }
    lastIndex.current = openIndex
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [openIndex, close, step])

  const active = openIndex === null ? null : images[openIndex]

  return (
    <>
      <ul
        className={cn(
          kind === 'mobile'
            ? 'grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4'
            : 'columns-1 gap-5 sm:columns-2 lg:columns-3 [&>li]:mb-5',
        )}
      >
        {images.map((image, i) => (
          <li key={image.src} className="break-inside-avoid">
            <button
              type="button"
              ref={(el) => {
                triggerRefs.current[i] = el
              }}
              onClick={() => setOpenIndex(i)}
              aria-label={`Enlarge ${title} screen ${i + 1}`}
              className={cn(
                'group relative block w-full overflow-hidden border border-border bg-secondary transition-all duration-500 hover:-translate-y-1 hover:border-lavender/50 hover:shadow-[0_24px_60px_-24px_var(--violet)]',
                kind === 'mobile' ? 'rounded-2xl' : 'rounded-2xl md:rounded-3xl',
              )}
            >
              <Image
                src={image.src}
                alt={`${title} screen ${i + 1}`}
                width={image.width}
                height={image.height}
                sizes={kind === 'mobile' ? '(min-width: 1024px) 280px, 45vw' : '(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw'}
                className="h-auto w-full"
              />
              <span className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-background/80 text-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Maximize2 className="size-4" aria-hidden="true" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {active && openIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} screen ${openIndex + 1} of ${images.length}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[90] flex flex-col bg-background/95 backdrop-blur-md"
            onClick={close}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 md:px-8">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {String(openIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close enlarged image"
                className="flex size-11 items-center justify-center rounded-full border border-border bg-secondary transition-colors hover:border-lavender/60"
              >
                <X className="size-5" />
              </button>
            </div>

            <div
              className={cn(
                'relative flex-1 overflow-y-auto px-5 pb-8 md:px-20',
                kind === 'mobile' && 'flex items-center justify-center',
              )}
            >
              <motion.div
                key={active.src}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className={cn('mx-auto', kind === 'mobile' ? 'h-full max-h-[80vh]' : 'max-w-5xl')}
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={active.src}
                  alt={`${title} screen ${openIndex + 1}`}
                  width={active.width}
                  height={active.height}
                  sizes="(min-width: 1024px) 1024px, 100vw"
                  className={cn(
                    'rounded-2xl ring-1 ring-border',
                    kind === 'mobile' ? 'h-full w-auto object-contain' : 'h-auto w-full',
                  )}
                />
              </motion.div>
            </div>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    step(-1)
                  }}
                  aria-label="Previous image"
                  className="fixed left-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-secondary transition-colors hover:border-lavender/60 md:left-6"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    step(1)
                  }}
                  aria-label="Next image"
                  className="fixed right-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-secondary transition-colors hover:border-lavender/60 md:right-6"
                >
                  <ChevronRight className="size-5" />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
