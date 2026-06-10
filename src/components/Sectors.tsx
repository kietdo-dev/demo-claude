import { Reveal } from './Reveal'
import { SECTORS, type Sector } from '../content'

function SectorCard({ sector, feature = false }: { sector: Sector; feature?: boolean }) {
  const Icon = sector.icon
  const dim = feature ? '900/1100' : '700/560'
  return (
    <a
      href="#cta"
      className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-card border border-line bg-ink ${
        feature ? 'min-h-[22rem] lg:col-span-2 lg:row-span-2 lg:min-h-full' : 'min-h-[15rem]'
      }`}
    >
      <img
        src={`https://picsum.photos/seed/${sector.seed}/${dim}`}
        alt={`${sector.title} placements in Germany`}
        className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        loading="lazy"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/5 transition-opacity duration-500 group-hover:from-ink"
      />

      <div className="p-6 text-paper">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-paper/15 text-paper backdrop-blur-sm ring-1 ring-paper/20 transition-colors duration-300 group-hover:bg-garnet group-hover:ring-garnet">
          <Icon size={20} weight="duotone" />
        </span>
        <h3
          className={`mt-4 font-display font-bold tracking-tight ${
            feature ? 'text-2xl sm:text-3xl' : 'text-xl'
          }`}
        >
          {sector.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-gold">{sector.german}</p>
        <p
          className={`mt-3 max-w-sm text-sm leading-relaxed text-paper/75 ${
            feature ? '' : 'opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:max-h-0 lg:translate-y-1 lg:transition-all lg:group-hover:max-h-24 lg:group-hover:translate-y-0'
          }`}
        >
          {sector.blurb}
        </p>
      </div>
    </a>
  )
}

export function Sectors() {
  const [feature, ...rest] = SECTORS
  return (
    <section id="sectors" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-[2.6rem] sm:leading-tight">
            Where Vietnamese skills meet German demand
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-500">
            Six programmes built around the roles German employers struggle most to fill.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[minmax(13rem,1fr)]">
          <SectorCard sector={feature} feature />
          {rest.map((s) => (
            <SectorCard key={s.title} sector={s} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
