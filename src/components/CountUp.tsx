import { useRef } from 'react'
import { gsap, useGSAP, EASE_SOFT, prefersReducedMotion } from '../lib/gsap'

type CountUpProps = {
  to: number
  suffix?: string
  prefix?: string
  /** Decimal places to preserve (e.g. 1 for 4.8). */
  decimals?: number
  className?: string
}

/**
 * Counts from 0 to `to` when scrolled into view. GSAP tweens a private proxy
 * and writes the formatted value straight to the DOM node (textContent), so
 * there's zero React re-render per frame. Reduced motion renders the final
 * value immediately.
 */
export function CountUp({ to, suffix = '', prefix = '', decimals = 0, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)

  const format = (v: number) =>
    `${prefix}${v.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}${suffix}`

  useGSAP(
    () => {
      const node = ref.current
      if (!node) return
      if (prefersReducedMotion()) {
        node.textContent = format(to)
        return
      }
      const counter = { value: 0 }
      node.textContent = format(0)
      gsap.to(counter, {
        value: to,
        duration: 1.7,
        ease: EASE_SOFT,
        onUpdate: () => {
          node.textContent = format(counter.value)
        },
        scrollTrigger: { trigger: node, start: 'top 90%', once: true },
      })
    },
    { scope: ref },
  )

  // Final value is the first paint (no CLS, screen-reader friendly); the tween
  // resets it to 0 and counts up when the stat scrolls into view.
  return (
    <span ref={ref} className={className}>
      {format(to)}
    </span>
  )
}
