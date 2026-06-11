import { useRef, useState } from 'react'
import { List, X, ArrowUpRight } from '@phosphor-icons/react'
import { Logo } from './Brand'
import { Button, ArrowNudge } from './Button'
import { NAV_LINKS, PRIMARY_CTA } from '../content'
import { gsap, useGSAP, EASE_SOFT, prefersReducedMotion } from '../lib/gsap'

export function Nav() {
  const [open, setOpen] = useState(false)
  const header = useRef<HTMLElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)

  // Build the open/close timeline once, paused at the closed state, and slide
  // the bar in on first paint.
  useGSAP(
    () => {
      gsap.set(panel.current, { autoAlpha: 0, y: -8 })
      tl.current = gsap.timeline({ paused: true }).to(panel.current, {
        autoAlpha: 1,
        y: 0,
        duration: 0.3,
        ease: EASE_SOFT,
      })

      if (!prefersReducedMotion()) {
        gsap.from('[data-navbar]', { y: -16, opacity: 0, duration: 0.7, ease: EASE_SOFT, delay: 0.1 })
      }
    },
    { scope: header },
  )

  // Drive it from the open state. autoAlpha toggles visibility, so closed links
  // stay out of the tab order.
  useGSAP(
    () => {
      if (!tl.current) return
      if (prefersReducedMotion()) {
        gsap.set(panel.current, { autoAlpha: open ? 1 : 0, y: 0 })
        return
      }
      if (open) tl.current.play()
      else tl.current.reverse()
    },
    { dependencies: [open], scope: header },
  )

  return (
    <header ref={header} className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6 lg:px-8">
        <nav
          data-navbar
          className="flex h-16 items-center justify-between rounded-full border border-line/80 bg-paper/80 pl-5 pr-3 shadow-[0_8px_30px_-18px_rgba(27,26,22,0.45)] backdrop-blur-xl"
        >
          <Logo />

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="relative rounded-full px-3.5 py-2 text-sm font-medium text-ink-700 transition-colors duration-200 hover:text-ink after:absolute after:inset-x-3.5 after:-bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-garnet after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <Button href="#cta" className="px-5 py-2.5">
              {PRIMARY_CTA}
              <ArrowNudge>
                <ArrowUpRight size={16} weight="bold" />
              </ArrowNudge>
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full text-ink lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
          </button>
        </nav>
      </div>

      <div ref={panel} className="invisible mx-auto mt-2 max-w-7xl px-4 sm:px-6 lg:hidden">
        <div className="rounded-3xl border border-line bg-paper p-3 shadow-xl shadow-ink/5">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium text-ink-700 transition-colors hover:bg-ink/[0.04] hover:text-ink"
                >
                  {link.label}
                  <ArrowUpRight size={16} className="text-ink-400" />
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#cta"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-garnet px-4 py-3.5 text-base font-medium text-paper"
          >
            {PRIMARY_CTA}
            <ArrowUpRight size={16} weight="bold" />
          </a>
        </div>
      </div>
    </header>
  )
}
