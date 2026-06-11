import { Stagger } from './Reveal'
import { SectionHeader } from './Section'
import { CountUp } from './CountUp'
import { STATS } from '../content'

export function Stats() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="By the numbers"
          title="Outcomes we're measured on"
          className="mb-14"
        />
        <Stagger className="grid grid-cols-2 gap-y-10 lg:grid-cols-4" stagger={0.1} y={20}>
          {STATS.map((stat) => (
            <div key={stat.label} className="border-l border-line px-5 first:border-l-0 lg:px-8">
              <p className="font-display text-5xl font-bold tracking-tight text-ink lg:text-6xl">
                <CountUp
                  to={stat.to}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                />
              </p>
              <p className="mt-3 max-w-[16ch] text-sm leading-snug text-ink-500">{stat.label}</p>
            </div>
          ))}
        </Stagger>
        <p className="mt-10 text-xs text-ink-400">Illustrative programme figures, 2021 to 2025.</p>
      </div>
    </section>
  )
}
