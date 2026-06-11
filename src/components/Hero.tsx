import { useRef } from 'react'
import { ArrowUpRight, ShieldCheck, SealCheck } from '@phosphor-icons/react'
import { Button, ArrowNudge } from './Button'
import { PRIMARY_CTA } from '../content'
import { gsap, useGSAP, EASE } from '../lib/gsap'

const TRUST = [
  { value: '2,800+', label: 'placed in Germany' },
  { value: 'B2', label: 'German on arrival' },
  { value: '94%', label: 'stay past year one' },
]

export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        {
          reduce: '(prefers-reduced-motion: reduce)',
          desktop: '(min-width: 1024px)',
        },
        (ctx) => {
          const { reduce, desktop } = ctx.conditions as { reduce: boolean; desktop: boolean }
          if (reduce) return

          // Master entrance timeline — one cinematic gesture.
          const tl = gsap.timeline({ defaults: { ease: EASE } })
          tl.from('[data-h="eyebrow"]', { yPercent: 120, duration: 0.7 })
            .from(
              '[data-h="line"]',
              { yPercent: 118, duration: 0.95, stagger: 0.12 },
              '-=0.35',
            )
            .from('[data-h="sub"]', { y: 22, opacity: 0, duration: 0.8 }, '-=0.55')
            .from('[data-h="cta"]', { y: 18, opacity: 0, duration: 0.7 }, '-=0.5')
            .from(
              '[data-h="trust"]',
              { y: 16, opacity: 0, duration: 0.6, stagger: 0.08 },
              '-=0.45',
            )
            .from('[data-h="frame"]', { opacity: 0, scale: 0.94, duration: 1.1 }, '-=1.15')
            .from('[data-h="img"]', { scale: 1.18, duration: 1.4, ease: 'power2.out' }, '<')
            .from('[data-h="card"]', { y: 22, opacity: 0, duration: 0.7 }, '-=0.7')
            .from('[data-h="chip"]', { y: 18, opacity: 0, duration: 0.7 }, '-=0.55')

          // Brand bridge draws Việt Nam → Deutschland.
          const path = root.current?.querySelector<SVGPathElement>('[data-h="bridge"]')
          if (path) {
            const len = path.getTotalLength()
            gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
            tl.to(path, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut' }, '-=1.0')
          }

          // Depth parallax — desktop only, scrubbed, transform-only.
          if (desktop) {
            const st = {
              trigger: root.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.6,
            }
            gsap.to('[data-h="frame"]', { yPercent: -7, ease: 'none', scrollTrigger: st })
            gsap.to('[data-h="card"]', { yPercent: 16, ease: 'none', scrollTrigger: st })
            gsap.to('[data-h="chip"]', { yPercent: -13, ease: 'none', scrollTrigger: st })
          }
        },
      )
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      id="top"
      className="relative isolate overflow-hidden px-4 pb-20 pt-28 sm:px-6 lg:px-8 lg:pb-32 lg:pt-36"
    >
      {/* Layered brand wash — warm, restrained, no AI-mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(58%_50%_at_12%_-5%,rgba(176,40,52,0.08),transparent_60%),radial-gradient(40%_40%_at_100%_8%,rgba(176,138,46,0.09),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute right-0 top-24 -z-10 hidden h-72 w-72 text-ink/[0.04] [mask-image:radial-gradient(circle_at_70%_30%,#000,transparent_70%)] lg:block"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-12 lg:gap-10">
        {/* Copy */}
        <div className="lg:col-span-6 xl:col-span-7">
          <div className="mask-line">
            <span
              data-h="eyebrow"
              className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-garnet"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-garnet" />
              Việt Nam <span className="text-ink-400">→</span> Deutschland · Labour mobility
            </span>
          </div>

          <h1 className="display-xl mt-6 font-display font-bold text-ink">
            <span className="mask-line">
              <span data-h="line" className="block">
                Vietnamese talent,
              </span>
            </span>
            <span className="mask-line">
              <span data-h="line" className="block">
                ready for <span className="text-garnet">German work</span>.
              </span>
            </span>
          </h1>

          <p
            data-h="sub"
            className="mt-7 max-w-xl text-lg leading-relaxed text-ink-500 sm:text-xl"
          >
            We recruit, train, and relocate skilled workers and apprentices — then stay with them
            through their first year in Germany.
          </p>

          <div data-h="cta" className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="#cta">
              {PRIMARY_CTA}
              <ArrowNudge>
                <ArrowUpRight size={17} weight="bold" />
              </ArrowNudge>
            </Button>
            <Button href="#sectors" variant="ghost">
              Explore programmes
            </Button>
          </div>

          {/* Inline trust micro-proof — instant credibility above the fold */}
          <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-5 border-t border-line pt-7">
            {TRUST.map((t) => (
              <div data-h="trust" key={t.label} className="flex flex-col">
                <dt className="font-display text-2xl font-bold tracking-tight text-ink">
                  {t.value}
                </dt>
                <dd className="mt-0.5 text-sm text-ink-500">{t.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Layered visual */}
        <div className="relative lg:col-span-6 lg:col-start-7 xl:col-span-5 xl:col-start-8">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div
              data-h="frame"
              className="relative overflow-hidden rounded-[1.75rem] border border-line bg-paper-dim shadow-(--shadow-lift)"
            >
              <img
                data-h="img"
                src="https://picsum.photos/seed/vietgermany-skilled-worker/1100/1320"
                alt="A skilled worker in protective gear on a German production floor"
                width={1100}
                height={1320}
                className="aspect-[11/13] w-full object-cover"
                loading="eager"
              />
              {/* Gentle bottom scrim so a future caption/UI stays legible */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/25 to-transparent"
              />
            </div>

            {/* Glass credential card — top-left, overlapping the frame */}
            <div
              data-h="card"
              className="glass absolute -left-4 top-8 w-44 rounded-2xl border border-line/70 p-4 shadow-(--shadow-float) sm:-left-8"
            >
              <div className="flex items-center gap-2 text-garnet">
                <ShieldCheck size={18} weight="fill" />
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                  Verified
                </span>
              </div>
              <p className="mt-2 font-display text-3xl font-bold tracking-tight text-ink">B2</p>
              <p className="mt-0.5 text-sm leading-snug text-ink-500">
                Average German level on arrival
              </p>
            </div>

            {/* Signed-contract chip — bottom-right, the document motif */}
            <div
              data-h="chip"
              className="glass absolute -bottom-5 -right-3 flex items-center gap-3 rounded-2xl border border-line/70 px-4 py-3 shadow-(--shadow-float) sm:-right-6"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-garnet text-paper">
                <SealCheck size={18} weight="fill" />
              </span>
              <span className="leading-tight">
                <span className="block font-display text-sm font-semibold tracking-tight text-ink">
                  Arbeitsvertrag
                </span>
                <span className="block text-xs text-ink-500">Signed before departure</span>
              </span>
            </div>
          </div>

          {/* Route arc that draws itself on load */}
          <svg
            viewBox="0 0 220 90"
            className="pointer-events-none absolute -top-10 right-6 hidden h-20 w-48 text-garnet sm:block"
            fill="none"
            aria-hidden="true"
          >
            <path
              data-h="bridge"
              d="M10 80 C 70 6, 150 6, 210 80"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="10" cy="80" r="4" fill="currentColor" />
            <circle cx="210" cy="80" r="4" className="text-gold" fill="currentColor" />
          </svg>
        </div>
      </div>
    </section>
  )
}
