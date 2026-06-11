import { useRef } from 'react'
import { MapPin, FlagBanner } from '@phosphor-icons/react'
import { SectionHeader } from './Section'
import { PROCESS } from '../content'
import { gsap, useGSAP, EASE_SOFT, prefersReducedMotion } from '../lib/gsap'

export function Process() {
  const rail = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion() || !rail.current) return

      // The route fills top→bottom, scrubbed to scroll — the spine of the story.
      gsap.from('[data-route]', {
        scaleY: 0,
        ease: 'none',
        scrollTrigger: { trigger: rail.current, start: 'top 62%', end: 'bottom 72%', scrub: true },
      })

      // Each stop reveals as it enters: card rises, node pops.
      gsap.utils.toArray<HTMLElement>('[data-stop]', rail.current).forEach((stop) => {
        const card = stop.querySelector('[data-stop-card]')
        const node = stop.querySelector('[data-stop-node]')
        gsap
          .timeline({ scrollTrigger: { trigger: stop, start: 'top 82%', once: true } })
          .from(node, { scale: 0.5, opacity: 0, duration: 0.5, ease: 'back.out(2)' })
          .from(card, { y: 26, opacity: 0, duration: 0.7, ease: EASE_SOFT }, '-=0.3')
      })
    },
    { scope: rail },
  )

  return (
    <section
      id="process"
      className="scroll-mt-24 bg-paper-dim/50 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="The journey"
          title="From a Hanoi classroom to a German payroll"
          intro="One continuous programme. We stay accountable from the first interview to the first year on the job."
        />

        <div ref={rail} className="relative mt-14 lg:mt-20">
          {/* The route — one line through every stop, drawn on scroll */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-6 top-6 w-0.5 -translate-x-1/2 overflow-hidden bg-line"
          >
            <div data-route className="h-full w-full origin-top bg-garnet/60" />
          </div>

          <ol className="space-y-7 sm:space-y-9">
            {/* Origin cap */}
            <li className="flex items-center gap-5 sm:gap-7">
              <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-paper shadow-sm">
                <MapPin size={20} weight="fill" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">
                  Origin
                </p>
                <p className="font-display text-lg font-bold tracking-tight text-ink">
                  Hà Nội, Việt Nam
                </p>
              </div>
            </li>

            {/* Stages */}
            {PROCESS.map((step, i) => {
              const Icon = step.icon
              return (
                <li data-stop key={step.title} className="flex gap-5 sm:gap-7">
                  <span
                    data-stop-node
                    className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line bg-paper text-garnet shadow-sm"
                  >
                    <Icon size={22} weight="duotone" />
                  </span>
                  <div
                    data-stop-card
                    className="flex-1 rounded-card border border-line bg-paper p-6 shadow-(--shadow-lift) transition-shadow duration-500 hover:shadow-[0_40px_70px_-40px_rgba(27,26,22,0.5)] sm:p-7"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-sm font-bold tracking-tight text-garnet">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-display text-xl font-bold tracking-tight text-ink">
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-500">{step.body}</p>
                  </div>
                </li>
              )
            })}

            {/* Destination cap */}
            <li className="flex items-center gap-5 sm:gap-7">
              <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold text-paper shadow-sm">
                <FlagBanner size={20} weight="fill" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">
                  Destination
                </p>
                <p className="font-display text-lg font-bold tracking-tight text-ink">
                  A signed job in Deutschland
                </p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  )
}
