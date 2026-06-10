import { Check, ArrowRight } from '@phosphor-icons/react'
import { Reveal } from './Reveal'
import { AUDIENCES, type Audience } from '../content'

function Panel({ audience, delay }: { audience: Audience; delay: number }) {
  const isGarnet = audience.accent === 'garnet'
  return (
    <Reveal
      delay={delay}
      className={`group relative flex h-full flex-col overflow-hidden rounded-card border p-8 transition-shadow duration-500 hover:shadow-[0_30px_60px_-35px_rgba(27,26,22,0.4)] sm:p-10 ${
        isGarnet ? 'border-garnet/15 bg-garnet-soft/40' : 'border-line bg-paper-dim/50'
      }`}
    >
      <span
        className={`absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 ${
          isGarnet ? 'bg-garnet' : 'bg-ink'
        }`}
      />
      <p
        className={`text-sm font-semibold tracking-tight ${
          isGarnet ? 'text-garnet' : 'text-ink-500'
        }`}
      >
        {audience.kicker}
      </p>
      <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-[1.7rem]">
        {audience.title}
      </h3>
      <p className="mt-3 max-w-md text-base leading-relaxed text-ink-500">{audience.body}</p>

      <ul className="mt-7 flex flex-col gap-3.5">
        {audience.points.map((point) => (
          <li key={point} className="flex items-start gap-3 text-[0.95rem] text-ink-700">
            <span
              className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                isGarnet ? 'bg-garnet text-paper' : 'bg-ink text-paper'
              }`}
            >
              <Check size={12} weight="bold" />
            </span>
            {point}
          </li>
        ))}
      </ul>

      <a
        href={audience.ctaHref}
        className={`mt-8 inline-flex items-center gap-1.5 self-start text-sm font-semibold tracking-tight transition-colors ${
          isGarnet ? 'text-garnet hover:text-garnet-deep' : 'text-ink hover:text-ink-700'
        }`}
      >
        {audience.ctaLabel}
        <ArrowRight
          size={16}
          weight="bold"
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </a>
    </Reveal>
  )
}

export function Audiences() {
  return (
    <section id="audiences" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-[2.6rem] sm:leading-tight">
            One partner on both ends of the bridge
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-500">
            German companies get a reliable pipeline. Vietnamese candidates get a fair, fully
            supported route. We answer to both.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {AUDIENCES.map((a, i) => (
            <Panel key={a.kicker} audience={a} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  )
}
