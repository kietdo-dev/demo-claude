import { useRef } from 'react'
import { ArrowUpRight, DownloadSimple, Check } from '@phosphor-icons/react'
import { Button, ArrowNudge } from './Button'
import { Eyebrow } from './Section'
import { PRIMARY_CTA } from '../content'
import { gsap, useGSAP, EASE, prefersReducedMotion } from '../lib/gsap'

const ASSURANCES = [
  'Reply within one business day',
  'German- & Vietnamese-speaking team',
  'No fee charged to candidates',
]

export function CtaBand() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion() || !root.current) return

      const tl = gsap.timeline({
        defaults: { ease: EASE },
        scrollTrigger: { trigger: root.current, start: 'top 72%', once: true },
      })

      const path = root.current.querySelector<SVGPathElement>('[data-cta-bridge]')
      if (path) {
        const len = path.getTotalLength()
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
        tl.to(path, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut' }, 0)
      }

      tl.from('[data-cta="eyebrow"]', { yPercent: 120, duration: 0.6 }, 0.1)
        .from('[data-cta="line"]', { yPercent: 120, duration: 0.9, stagger: 0.12 }, '-=0.25')
        .from('[data-cta="sub"]', { y: 20, opacity: 0, duration: 0.7 }, '-=0.5')
        .from('[data-cta="actions"]', { y: 18, opacity: 0, duration: 0.7 }, '-=0.45')
        .from('[data-cta="assure"]', { y: 14, opacity: 0, duration: 0.5, stagger: 0.08 }, '-=0.4')
    },
    { scope: root },
  )

  return (
    <section id="cta" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div
        ref={root}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-ink-900 px-6 py-20 text-paper sm:px-12 lg:px-20 lg:py-28"
      >
        {/* Dark depth: garnet glow, gold hairline, faint engineering grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_70%_at_85%_-10%,rgba(176,40,52,0.4),transparent_60%),radial-gradient(50%_70%_at_5%_115%,rgba(176,138,46,0.18),transparent_55%)]"
        />
        <div
          aria-hidden="true"
          className="dot-grid pointer-events-none absolute inset-0 text-paper/[0.05] [mask-image:radial-gradient(80%_60%_at_50%_0%,#000,transparent)]"
        />

        {/* Bridge spanning the full band, drawn on enter — the route, once more */}
        <svg
          viewBox="0 0 1200 300"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-48 w-full text-paper/15 sm:block lg:h-64"
          fill="none"
          aria-hidden="true"
        >
          <path
            data-cta-bridge
            d="M40 270 C 380 40, 820 40, 1160 270"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="40" cy="270" r="6" className="text-garnet" fill="currentColor" />
          <circle cx="1160" cy="270" r="6" className="text-gold" fill="currentColor" />
        </svg>

        <div className="relative max-w-2xl">
          <div className="mask-line">
            <span data-cta="eyebrow" className="block">
              <Eyebrow className="text-gold">Start the conversation</Eyebrow>
            </span>
          </div>

          <h2 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            <span className="mask-line">
              <span data-cta="line" className="block">
                Let's build your pipeline
              </span>
            </span>
            <span className="mask-line">
              <span data-cta="line" className="block">
                from <span className="text-paper">Việt Nam</span>.
              </span>
            </span>
          </h2>

          <p data-cta="sub" className="mt-6 max-w-xl text-lg leading-relaxed text-paper/80">
            Tell us the roles you need or the career you want. We'll map a realistic timeline and
            cost in a single call.
          </p>

          <div data-cta="actions" className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="#top" variant="light">
              {PRIMARY_CTA}
              <ArrowNudge>
                <ArrowUpRight size={17} weight="bold" />
              </ArrowNudge>
            </Button>
            <Button href="#sectors" variant="lightGhost">
              <DownloadSimple size={17} weight="bold" />
              Programme overview
            </Button>
          </div>

          <ul className="mt-11 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-3">
            {ASSURANCES.map((a) => (
              <li
                data-cta="assure"
                key={a}
                className="flex items-center gap-2.5 text-sm text-paper/75"
              >
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-paper/10 text-gold">
                  <Check size={12} weight="bold" />
                </span>
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
