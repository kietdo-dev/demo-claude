/**
 * Brand mark: a single arc bridging two points — Việt Nam to Deutschland.
 * Simple geometric mark (allowed as a brand logo), not a decorative illustration.
 */
export function BridgeMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 22 C 10 6, 22 6, 29 22"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="3" cy="22" r="2.6" fill="currentColor" />
      <circle cx="29" cy="22" r="2.6" className="text-gold" fill="currentColor" />
    </svg>
  )
}

export function Logo({ className = '' }: { className?: string }) {
  return (
    <a
      href="#top"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label="VietGermany home"
    >
      <span className="text-garnet transition-transform duration-500 group-hover:-translate-y-0.5">
        <BridgeMark />
      </span>
      <span className="font-display text-lg font-bold tracking-tight text-ink">
        Viet<span className="text-garnet">Germany</span>
      </span>
    </a>
  )
}

/** Monogram lockup for partner employers (invented brands → generated marks). */
export function Monogram({ mark, name }: { mark: string; name: string }) {
  return (
    <div className="flex items-center gap-2.5 text-ink-500 transition-colors duration-300 hover:text-ink">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line font-display text-xs font-bold tracking-tight">
        {mark}
      </span>
      <span className="font-display text-sm font-semibold tracking-tight">{name}</span>
    </div>
  )
}
