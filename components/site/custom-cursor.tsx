'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { cn } from '@/lib/utils'

type CursorMode = 'default' | 'nav' | 'button' | 'icon' | 'view' | 'text'

const RING_SIZE: Record<CursorMode, number> = {
  default: 36,
  nav: 44,
  button: 60,
  icon: 52,
  view: 88,
  text: 4,
}

function resolveMode(target: EventTarget | null): CursorMode {
  if (!(target instanceof Element)) return 'default'
  if (target.closest('input, textarea, select, [contenteditable="true"]')) return 'text'
  const explicit = target.closest<HTMLElement>('[data-cursor]')?.dataset.cursor as CursorMode | undefined
  if (explicit) return explicit
  const interactive = target.closest('a, button, [role="button"], label, summary')
  if (interactive) {
    if (interactive.closest('nav[aria-label="Primary"] ul')) return 'nav'
    const box = interactive.getBoundingClientRect()
    return box.width <= 56 && box.height <= 56 ? 'icon' : 'button'
  }
  return 'default'
}

export function CustomCursor() {
  const reduceMotion = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [mode, setMode] = useState<CursorMode>('default')

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const spring = reduceMotion ? { stiffness: 2000, damping: 100 } : { stiffness: 320, damping: 30, mass: 0.6 }
  const ringX = useSpring(x, spring)
  const ringY = useSpring(y, spring)

  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setEnabled(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const root = document.documentElement
    root.classList.add('has-custom-cursor')

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
    }
    const onOver = (e: PointerEvent) => setMode(resolveMode(e.target))
    const onLeave = () => setVisible(false)
    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    return () => {
      root.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  const size = RING_SIZE[mode] * (pressed ? 0.85 : 1)
  const isView = mode === 'view'
  const glowing = mode === 'button' || mode === 'nav' || mode === 'icon'

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{ width: size, height: size, opacity: visible && mode !== 'text' ? 1 : 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'absolute left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[background-color,border-color,box-shadow] duration-300',
          isView
            ? 'border-lavender bg-primary text-primary-foreground shadow-[0_0_40px_-4px_var(--violet)]'
            : glowing
              ? 'border-lavender/80 bg-lavender/10 shadow-[0_0_28px_-2px_var(--violet)]'
              : 'border-lavender/50 bg-transparent shadow-[0_0_16px_-6px_var(--violet)]',
        )}
      >
        <motion.span
          animate={{ opacity: isView ? 1 : 0, scale: isView ? 1 : 0.6 }}
          transition={{ duration: reduceMotion ? 0 : 0.25 }}
          className="font-mono text-[11px] font-semibold tracking-[0.2em]"
        >
          VIEW
        </motion.span>
      </motion.div>
      <motion.div
        style={{ x, y }}
        animate={{ opacity: visible && !isView ? 1 : 0, scale: glowing ? 1.4 : 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.2 }}
        className="absolute left-0 top-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lavender shadow-[0_0_10px_2px_var(--lavender)]"
      />
    </div>
  )
}
