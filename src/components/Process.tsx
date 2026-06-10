import { motion, useReducedMotion } from 'motion/react'
import { Reveal } from './Reveal'
import { PROCESS } from '../content'

export function Process() {
  const reduce = useReducedMotion()

  return (
    <section id="process" className="scroll-mt-24 bg-paper-dim/50 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-garnet">
            How placement works
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-[2.6rem] sm:leading-tight">
            From a Hanoi classroom to a German payroll
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-500">
            One continuous programme. We stay accountable from the first interview to the first year
            on the job.
          </p>
        </Reveal>

        <div className="relative mt-16">
          {/* Connector line behind the nodes (desktop) */}
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-line lg:block" aria-hidden="true">
            <motion.div
              className="h-px origin-left bg-garnet/40"
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-6">
            {PROCESS.map((step, i) => {
              const Icon = step.icon
              return (
                <Reveal as="li" key={step.title} delay={i * 0.1} className="relative">
                  <span className="relative z-10 grid h-14 w-14 place-items-center rounded-full border border-line bg-paper text-garnet shadow-sm">
                    <Icon size={24} weight="duotone" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-500">{step.body}</p>
                </Reveal>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
