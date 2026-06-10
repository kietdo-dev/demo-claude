import { ArrowUpRight, DownloadSimple } from '@phosphor-icons/react'
import { Reveal } from './Reveal'
import { Button, ArrowNudge } from './Button'
import { BridgeMark } from './Brand'
import { PRIMARY_CTA } from '../content'

export function CtaBand() {
  return (
    <section id="cta" className="scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-garnet px-6 py-16 text-paper sm:px-12 lg:px-16 lg:py-24">
        {/* Depth wash within the accent color, not a separate theme */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_80%_at_85%_-10%,rgba(176,138,46,0.35),transparent_60%),radial-gradient(60%_90%_at_0%_120%,rgba(0,0,0,0.35),transparent_55%)]"
        />

        <div className="relative max-w-2xl">
          <span className="text-paper/80">
            <BridgeMark className="h-9 w-9" />
          </span>
          <Reveal>
            <h2 className="mt-6 font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              Let us build your pipeline from Vietnam
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-paper/85">
              Tell us the roles you need or the career you want. We will map a realistic timeline and
              cost in one call.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-9 flex flex-wrap items-center gap-3">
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
          </Reveal>
        </div>
      </div>
    </section>
  )
}
