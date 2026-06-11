import { type ReactNode } from 'react'
import { Reveal } from './Reveal'

/**
 * Editorial eyebrow: a short uppercase kicker with a leading hairline rule.
 * One consistent kicker treatment across every section sets the page rhythm.
 */
export function Eyebrow({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] ${className}`}
    >
      <span className="h-px w-7 bg-current opacity-40" aria-hidden="true" />
      {children}
    </span>
  )
}

type SectionHeaderProps = {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  /** Visual tone of the eyebrow rule. */
  tone?: 'garnet' | 'ink' | 'paper'
  align?: 'left' | 'center'
  className?: string
  /** Max width of the heading block. */
  width?: string
}

const toneClass: Record<NonNullable<SectionHeaderProps['tone']>, string> = {
  garnet: 'text-garnet',
  ink: 'text-ink-500',
  paper: 'text-paper/70',
}

/** Consistent section header: eyebrow + display heading + optional intro. */
export function SectionHeader({
  eyebrow,
  title,
  intro,
  tone = 'garnet',
  align = 'left',
  className = '',
  width = 'max-w-2xl',
}: SectionHeaderProps) {
  const isCenter = align === 'center'
  const isPaper = tone === 'paper'
  return (
    <Reveal className={`${width} ${isCenter ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && <Eyebrow className={toneClass[tone]}>{eyebrow}</Eyebrow>}
      <h2
        className={`font-display text-3xl font-bold tracking-tight sm:text-[2.6rem] sm:leading-[1.08] ${
          eyebrow ? 'mt-5' : ''
        } ${isPaper ? 'text-paper' : 'text-ink'}`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-4 text-lg leading-relaxed ${
            isCenter ? 'mx-auto' : ''
          } ${isPaper ? 'text-paper/70' : 'text-ink-500'}`}
        >
          {intro}
        </p>
      )}
    </Reveal>
  )
}
