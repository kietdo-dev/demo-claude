import { motion, useReducedMotion } from 'motion/react'
import { Monogram } from './Brand'
import { EMPLOYERS } from '../content'

/** The page's single marquee: employer logos drifting horizontally. */
export function LogoWall() {
  const reduce = useReducedMotion()
  const track = [...EMPLOYERS, ...EMPLOYERS]

  return (
    <section aria-label="Employers who hire through us" className="border-y border-line bg-paper-dim/60">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-ink-400">
          Trusted by employers across 16 German federal states
        </p>

        <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
          {reduce ? (
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              {EMPLOYERS.map((e) => (
                <Monogram key={e.name} {...e} />
              ))}
            </div>
          ) : (
            <motion.div
              className="flex w-max gap-10 pr-10"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
            >
              {track.map((e, i) => (
                <div key={`${e.name}-${i}`} className="shrink-0">
                  <Monogram {...e} />
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}
