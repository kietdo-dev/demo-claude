import { ArrowUpRight } from '@phosphor-icons/react'
import { BridgeMark } from './Brand'
import { NAV_LINKS } from '../content'

const COMPANY_LINKS = [
  { label: 'About VietGermany', href: '#top' },
  { label: 'Our process', href: '#process' },
  { label: 'Compliance', href: '#footer' },
  { label: 'Careers', href: '#footer' },
]

const OFFICES = [
  { city: 'Hà Nội', lines: ['Tầng 8, Lò Đúc', 'Hai Bà Trưng District'] },
  { city: 'Stuttgart', lines: ['Königstraße 28', '70173 Stuttgart'] },
]

export function Footer() {
  return (
    <footer id="footer" className="scroll-mt-24 bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="text-garnet">
                <BridgeMark />
              </span>
              <span className="font-display text-lg font-bold tracking-tight">
                Viet<span className="text-garnet">Germany</span>
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-paper/60">
              Recruitment and labour mobility between Vietnam and Germany. One partner from first
              interview to first year on the job.
            </p>
            <p className="mt-6 font-display text-sm font-medium tracking-tight text-paper/80">
              Nói tiếng Việt. Wir sprechen Deutsch. We speak English.
            </p>
          </div>

          <nav aria-label="Programmes" className="lg:col-span-2 lg:col-start-6">
            <h3 className="text-sm font-semibold tracking-tight text-paper/50">Programmes</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {NAV_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-paper/75 transition-colors hover:text-paper"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company" className="lg:col-span-2">
            <h3 className="text-sm font-semibold tracking-tight text-paper/50">Company</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {COMPANY_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-paper/75 transition-colors hover:text-paper"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold tracking-tight text-paper/50">Offices</h3>
            <ul className="mt-4 flex flex-col gap-5">
              {OFFICES.map((o) => (
                <li key={o.city}>
                  <p className="font-display text-sm font-semibold tracking-tight">{o.city}</p>
                  {o.lines.map((line) => (
                    <p key={line} className="text-sm text-paper/60">
                      {line}
                    </p>
                  ))}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-paper/10 pt-8 text-sm text-paper/55 sm:flex-row sm:items-center">
          <p>2026 VietGermany GmbH. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#footer" className="transition-colors hover:text-paper">
              Privacy
            </a>
            <a href="#footer" className="transition-colors hover:text-paper">
              Imprint
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-1 transition-colors hover:text-paper"
            >
              Back to top
              <ArrowUpRight size={14} weight="bold" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
