import { type ReactNode, useRef } from 'react'
import { gsap, useGSAP, EASE_SOFT, prefersReducedMotion } from '../lib/gsap'

type Tag = 'div' | 'li' | 'section' | 'span' | 'ol' | 'ul'

type RevealProps = {
  children: ReactNode
  /** Entrance delay in seconds — used to stagger sibling reveals. */
  delay?: number
  /** Vertical travel distance in px (transform only, no layout shift). */
  y?: number
  className?: string
  as?: Tag
}

/**
 * Scroll-into-view entrance, GSAP + ScrollTrigger. `gsap.from` with
 * immediateRender paints the hidden state before the trigger fires, so there's
 * no flash. Animates transform + opacity only (GPU-friendly, no reflow).
 * Reduced motion: no tween is created, so the element renders at rest.
 */
export function Reveal({ children, delay = 0, y = 22, className, as = 'div' }: RevealProps) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from(ref.current, {
        opacity: 0,
        y,
        duration: 0.8,
        delay,
        ease: EASE_SOFT,
        scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
      })
    },
    { scope: ref },
  )

  const Element = as
  return (
    // ref attaches to whichever intrinsic tag is chosen
    <Element ref={ref as React.Ref<never>} className={className}>
      {children}
    </Element>
  )
}

type StaggerProps = {
  children: ReactNode
  className?: string
  /** Per-child entrance offset in seconds. */
  stagger?: number
  y?: number
  as?: Tag
}

/**
 * Reveals its DIRECT children in sequence from a single ScrollTrigger — one
 * trigger for the whole group instead of one per card. Use for grids where the
 * items should cascade in (e.g. the sector cards).
 */
export function Stagger({ children, className, stagger = 0.09, y = 26, as = 'div' }: StaggerProps) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const items = ref.current ? Array.from(ref.current.children) : []
      if (!items.length) return
      gsap.from(items, {
        opacity: 0,
        y,
        duration: 0.7,
        ease: EASE_SOFT,
        stagger,
        scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
      })
    },
    { scope: ref },
  )

  const Element = as
  return (
    <Element ref={ref as React.Ref<never>} className={className}>
      {children}
    </Element>
  )
}
