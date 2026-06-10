import { type ReactNode, useRef } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react'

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
  'group relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm font-medium tracking-tight transition-colors duration-300 focus-visible:outline-2'

const variants: Record<Variant, string> = {
  primary: 'bg-garnet text-paper hover:bg-garnet-deep shadow-[0_10px_30px_-12px_rgba(176,40,52,0.7)]',
  secondary: 'bg-ink text-paper hover:bg-ink-700',
  ghost: 'border border-line bg-transparent text-ink hover:border-ink/40 hover:bg-ink/[0.03]',
  light: 'bg-paper text-ink hover:bg-white shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)]',
  lightGhost: 'border border-paper/40 bg-transparent text-paper hover:bg-paper/10',
}

/**
 * CTA button with subtle magnetic pull toward the cursor and an :active press.
 * Magnetic physics run on motion values (off the React render path) and collapse
 * to static under reduced motion. Labels stay on one line (no wrap).
 */
export function Button({
  children,
  href,
  variant = 'primary',
  className = '',
  onClick,
  'aria-label': ariaLabel,
}: ButtonProps) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 220, damping: 18 })
  const y = useSpring(my, { stiffness: 220, damping: 18 })

  function handleMove(e: React.MouseEvent) {
    if (reduce || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.18)
    my.set((e.clientY - (r.top + r.height / 2)) * 0.28)
  }
  function reset() {
    mx.set(0)
    my.set(0)
  }

  const cls = `${base} ${variants[variant]} ${className}`
  const Tag = (href ? motion.a : motion.button) as typeof motion.a

  return (
    <Tag
      // @ts-expect-error ref type differs between a/button but is valid for both
      ref={ref}
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      type={href ? undefined : 'button'}
      className={cls}
      style={{ x, y }}
      whileTap={reduce ? undefined : { scale: 0.97 }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
    >
      {children}
    </Tag>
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
