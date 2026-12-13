import Image from 'next/image'
import { ImageIcon } from 'lucide-react'
import type { ProjectImage, ScreenKind } from '@/lib/assets'
import { cn } from '@/lib/utils'

type ProjectVisualProps = {
  image: ProjectImage | null
  kind: ScreenKind
  alt: string
  accent: string
  className?: string
  sizes?: string
  priority?: boolean
}

/**
 * Fits a screenshot to its container without distortion:
 * - web pages fill the frame anchored to the top, so the homepage hero stays fully visible
 * - mobile screens are shown whole (contain) at their native proportions
 */
export function ProjectVisual({
  image,
  kind,
  alt,
  accent,
  className,
  sizes = '(min-width: 1024px) 33vw, 90vw',
  priority,
}: ProjectVisualProps) {
  const backdrop = {
    backgroundImage: `radial-gradient(circle at 50% 0%, ${accent}33, transparent 65%)`,
  }

  if (!image) {
    return (
      <div
        role="img"
        aria-label={alt}
        style={backdrop}
        className={cn('relative flex items-center justify-center overflow-hidden bg-secondary', className)}
      >
        <ImageIcon className="size-6 text-muted-foreground" aria-hidden="true" />
      </div>
    )
  }

  if (kind === 'web') {
    return (
      <div className={cn('relative overflow-hidden bg-secondary', className)}>
        <Image
          src={image.src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top"
        />
      </div>
    )
  }

  return (
    <div
      style={backdrop}
      className={cn('relative flex items-center justify-center overflow-hidden bg-secondary p-5', className)}
    >
      <Image
        src={image.src}
        alt={alt}
        width={image.width}
        height={image.height}
        sizes="(min-width: 1024px) 220px, 40vw"
        priority={priority}
        className="h-full w-auto max-w-full rounded-2xl object-contain shadow-[0_24px_48px_-20px_rgb(0_0_0/0.8)] ring-1 ring-border"
      />
    </div>
  )
}
