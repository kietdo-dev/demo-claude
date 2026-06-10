import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from '@phosphor-icons/react'
import { Button, ArrowNudge } from './Button'
import { PRIMARY_CTA } from '../content'

const EASE = [0.16, 1, 0.3, 1] as const

export function Hero() {
  const reduce = useReducedMotion()

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE },
  })

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden px-4 pb-20 pt-28 sm:px-6 sm:pt-28 lg:px-8 lg:pb-28 lg:pt-32"
    >
      {/* Soft brand wash, well within the light theme (no AI-purple mesh) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_15%_0%,rgba(176,40,52,0.07),transparent_60%),radial-gradient(45%_45%_at_100%_20%,rgba(176,138,46,0.08),transparent_55%)]"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Copy */}
        <div className="lg:col-span-6">
          <motion.span
            {...rise(0)}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/60 px-3.5 py-1.5 text-sm font-medium text-ink-700"
          >
            <span className="h-2 w-2 rounded-full bg-garnet" />
            Việt Nam to Deutschland
          </motion.span>

          <motion.h1
            {...rise(0.08)}
            className="mt-6 max-w-lg text-balance font-display text-[2.3rem] font-bold leading-[1.08] tracking-tight text-ink sm:text-[2.7rem] lg:text-5xl"
          >
            Vietnamese talent, ready for <span className="text-garnet">German work</span>.
          </motion.h1>

          <motion.p
            {...rise(0.16)}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink-500"
          >
            We recruit, train, and relocate skilled workers and apprentices, then support them
            through their first year in Germany.
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="#cta">
              {PRIMARY_CTA}
              <ArrowNudge>
                <ArrowUpRight size={17} weight="bold" />
              </ArrowNudge>
            </Button>
            <Button href="#sectors" variant="ghost">
              Explore programmes
            </Button>
          </motion.div>
        </div>

        {/* Visual */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: EASE }}
          className="relative lg:col-span-6 lg:col-start-7"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-garnet/10 blur-2xl" />
            <div className="overflow-hidden rounded-[1.75rem] border border-line bg-paper-dim shadow-[0_40px_80px_-40px_rgba(27,26,22,0.45)]">
              <img
                src="https://picsum.photos/seed/vietgermany-skilled-worker/1100/1300"
                alt="A skilled worker in protective gear on a German production floor"
                width={1100}
                height={1300}
                className="aspect-[11/13] w-full object-cover"
                loading="eager"
              />
            </div>

            {/* Floating credential card (off the image, below-right) */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7, ease: EASE }}
              className="absolute -bottom-6 -left-4 w-52 rounded-2xl border border-line bg-paper/95 p-4 shadow-xl shadow-ink/10 backdrop-blur sm:-left-8"
            >
              <p className="font-display text-3xl font-bold tracking-tight text-ink">B2</p>
              <p className="mt-1 text-sm leading-snug text-ink-500">
                Average German level on arrival
              </p>
            </motion.div>
          </div>

          {/* Bridge motif that draws itself on load */}
          <svg
            viewBox="0 0 200 90"
            className="pointer-events-none absolute -top-6 right-2 hidden h-20 w-44 text-garnet sm:block"
            fill="none"
            aria-hidden="true"
          >
            <motion.path
              d="M8 78 C 60 6, 140 6, 192 78"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="3 6"
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.6, delay: 0.6, ease: EASE }}
            />
            <circle cx="8" cy="78" r="4" fill="currentColor" />
            <circle cx="192" cy="78" r="4" className="text-gold" fill="currentColor" />
          </svg>
        </motion.div>
      </div>
    </section>
  )
}
