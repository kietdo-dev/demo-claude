import { Quotes } from '@phosphor-icons/react'
import { Reveal } from './Reveal'
import { SectionHeader } from './Section'
import { TESTIMONIALS, type Testimonial } from '../content'

function initials(name: string) {
  const parts = name.trim().split(/\s+/)
  return (parts[0][0] + (parts[parts.length - 1][0] ?? '')).toUpperCase()
}

function Card({ t, delay }: { t: Testimonial; delay: number }) {
  return (
    <Reveal
      delay={delay}
      className="flex h-full flex-col rounded-card border border-line bg-paper-dim/50 p-8 transition-shadow duration-500 hover:shadow-[0_30px_60px_-35px_rgba(27,26,22,0.4)] sm:p-10"
    >
      <Quotes size={32} weight="fill" className="text-garnet/25" />
      <blockquote className="mt-5 font-display text-xl font-medium leading-snug tracking-tight text-ink sm:text-2xl">
        {t.quote}
      </blockquote>
      <figcaption className="mt-8 flex items-center gap-4 border-t border-line pt-6">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink font-display text-sm font-bold text-paper">
          {initials(t.name)}
        </span>
        <span>
          <span className="block font-display font-semibold tracking-tight text-ink">{t.name}</span>
          <span className="block text-sm text-ink-500">
            {t.role}, {t.org}
          </span>
        </span>
      </figcaption>
    </Reveal>
  )
}

export function Testimonials() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="In their words"
          title="Two sides of the same placement"
          intro="The same programme, told by the employer who hired and the nurse who arrived."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <Card key={t.name} t={t} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  )
}
