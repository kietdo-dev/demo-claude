import { type ReactNode, useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap'

type Variant = 'primary' | 'secondary' | 'ghost' | 'light' | 'lightGhost'

type ButtonProps = {
  children: ReactNode
  href?: string
  variant?: Variant
  className?: string
  onClick?: () => void
  'aria-label'?: string
}

const base =
  'group relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm font-medium tracking-tight transition-colors duration-300 focus-visible:outline-2 will-change-transform'

const variants: Record<Variant, string> = {
  primary: 'bg-garnet text-paper hover:bg-garnet-deep shadow-[0_10px_30px_-12px_rgba(176,40,52,0.7)]',
  secondary: 'bg-ink text-paper hover:bg-ink-700',
  ghost: 'border border-line bg-transparent text-ink hover:border-ink/40 hover:bg-ink/[0.03]',
  light: 'bg-paper text-ink hover:bg-white shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)]',
  lightGhost: 'border border-paper/40 bg-transparent text-paper hover:bg-paper/10',
}

/**
 * CTA button with a subtle magnetic pull toward the cursor and a spring press.
 * Magnetic physics run through GSAP quickTo (interruptible, off the React render
 * path) and collapse to static under reduced motion. Labels stay on one line.
 */
export function Button({
  children,
  href,
  variant = 'primary',
  className = '',
  onClick,
  'aria-label': ariaLabel,
}: ButtonProps) {
  const ref = useRef<HTMLElement>(null)
  const xTo = useRef<gsap.QuickToFunc | null>(null)
  const yTo = useRef<gsap.QuickToFunc | null>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion() || !ref.current) return
      xTo.current = gsap.quickTo(ref.current, 'x', { duration: 0.5, ease: 'power3.out' })
      yTo.current = gsap.quickTo(ref.current, 'y', { duration: 0.5, ease: 'power3.out' })
    },
    { scope: ref },
  )

  function handleMove(e: React.MouseEvent) {
    if (!xTo.current || !yTo.current || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    xTo.current((e.clientX - (r.left + r.width / 2)) * 0.2)
    yTo.current((e.clientY - (r.top + r.height / 2)) * 0.3)
  }
  function reset() {
    xTo.current?.(0)
    yTo.current?.(0)
    if (ref.current) gsap.to(ref.current, { scale: 1, duration: 0.4, ease: 'power3.out' })
  }
  function press() {
    if (ref.current && !prefersReducedMotion())
      gsap.to(ref.current, { scale: 0.96, duration: 0.18, ease: 'power2.out' })
  }
  function release() {
    if (ref.current && !prefersReducedMotion())
      gsap.to(ref.current, { scale: 1, duration: 0.3, ease: 'power2.out' })
  }

  const cls = `${base} ${variants[variant]} ${className}`
  const handlers = {
    onClick,
    'aria-label': ariaLabel,
    className: cls,
    onMouseMove: handleMove,
    onMouseLeave: reset,
    onPointerDown: press,
    onPointerUp: release,
  }

  return href ? (
    <a ref={ref as React.Ref<HTMLAnchorElement>} href={href} {...handlers}>
      {children}
    </a>
  ) : (
    <button ref={ref as React.Ref<HTMLButtonElement>} type="button" {...handlers}>
      {children}
    </button>
  )
}

/** Inner arrow that nudges right on group hover — pairs with Button. */
export function ArrowNudge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5">
      {children}
    </span>
  )
}
