import {
  Heartbeat,
  ForkKnife,
  Wrench,
  Truck,
  Code,
  GraduationCap,
  Translate,
  IdentificationCard,
  AirplaneTakeoff,
  UsersThree,
  type Icon,
} from '@phosphor-icons/react'

export type NavLink = { label: string; href: string }

export const NAV_LINKS: NavLink[] = [
  { label: 'Programmes', href: '#sectors' },
  { label: 'For employers', href: '#audiences' },
  { label: 'For candidates', href: '#audiences' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#footer' },
]

/** Single primary-intent label, reused across nav, hero, CTA band, footer. */
export const PRIMARY_CTA = 'Book a consultation'

export type Stat = {
  to: number
  decimals?: number
  prefix?: string
  suffix?: string
  label: string
}

export const STATS: Stat[] = [
  { to: 2800, suffix: '+', label: 'Workers and apprentices placed' },
  { to: 320, suffix: '+', label: 'German employer partners' },
  { to: 16, label: 'Federal states served' },
  { to: 94, suffix: '%', label: 'One-year retention rate' },
]

export type Employer = { mark: string; name: string }

/** Invented but realistic German employers, shown as monogram lockups. */
export const EMPLOYERS: Employer[] = [
  { mark: 'MK', name: 'Marien-Klinik' },
  { mark: 'NW', name: 'Nordwerk' },
  { mark: 'HP', name: 'Hügel Pflege' },
  { mark: 'BM', name: 'Bauer Maschinenbau' },
  { mark: 'TL', name: 'Talverk Logistik' },
  { mark: 'VG', name: 'Vinzenz Gruppe' },
]

export type Sector = {
  icon: Icon
  title: string
  german: string
  blurb: string
  seed: string
}

export const SECTORS: Sector[] = [
  {
    icon: Heartbeat,
    title: 'Healthcare and nursing',
    german: 'Pflegefachkraft',
    blurb: 'Recognised nurses and care professionals for hospitals, clinics, and elderly care.',
    seed: 'vietgermany-nursing-care',
  },
  {
    icon: GraduationCap,
    title: 'Dual apprenticeships',
    german: 'Ausbildung',
    blurb: 'School-leavers earning a German vocational qualification while they work and study.',
    seed: 'vietgermany-apprentice-workshop',
  },
  {
    icon: Wrench,
    title: 'Skilled trades and manufacturing',
    german: 'Handwerk',
    blurb: 'Welders, mechatronics, and CNC operators for the Mittelstand and industry.',
    seed: 'vietgermany-cnc-factory',
  },
  {
    icon: ForkKnife,
    title: 'Hospitality and culinary',
    german: 'Gastronomie',
    blurb: 'Cooks, bakers, and front-of-house staff for hotels and restaurants.',
    seed: 'vietgermany-kitchen-chef',
  },
  {
    icon: Truck,
    title: 'Logistics and warehousing',
    german: 'Logistik',
    blurb: 'Forklift, fulfilment, and supply-chain crews for distribution hubs.',
    seed: 'vietgermany-warehouse-logistics',
  },
  {
    icon: Code,
    title: 'IT and engineering',
    german: 'Fachkraft IT',
    blurb: 'Developers and engineers for the German tech and automotive sectors.',
    seed: 'vietgermany-engineer-office',
  },
]

export type Step = {
  icon: Icon
  title: string
  body: string
}

export const PROCESS: Step[] = [
  {
    icon: UsersThree,
    title: 'Match and assess',
    body: 'We screen for skills, motivation, and role fit, then shortlist candidates against your vacancies.',
  },
  {
    icon: Translate,
    title: 'German, A1 to B2',
    body: 'Funded language school in Vietnam with native-standard teachers and Goethe exam preparation.',
  },
  {
    icon: IdentificationCard,
    title: 'Recognition and visa',
    body: 'We run qualification recognition, the §16d and §16a routes, and all embassy logistics.',
  },
  {
    icon: AirplaneTakeoff,
    title: 'Arrival and integration',
    body: 'Airport pickup, housing, registration, and a mentor for the first twelve months on the job.',
  },
]

export type Audience = {
  kicker: string
  title: string
  body: string
  points: string[]
  ctaLabel: string
  ctaHref: string
  accent: 'garnet' | 'ink'
}

export const AUDIENCES: Audience[] = [
  {
    kicker: 'For German employers',
    title: 'Fill skilled vacancies with people who stay',
    body: 'A vetted pipeline from a single partner, with the language, legal, and relocation work handled for you.',
    points: [
      'Pre-screened, role-matched shortlists in weeks',
      'B1 to B2 German before arrival',
      'Recognition, visa, and relocation managed end to end',
      'One year of post-placement integration support',
    ],
    ctaLabel: 'Hiring profiles',
    ctaHref: '#process',
    accent: 'garnet',
  },
  {
    kicker: 'For Vietnamese talent',
    title: 'Build a real career in Germany',
    body: 'Funded training, a fair contract before you fly, and a team that stays with you after you land.',
    points: [
      'Free German classes and exam preparation',
      'A signed German contract before departure',
      'Visa, flights, and first-month housing arranged',
      'A mentor in your city from day one',
    ],
    ctaLabel: 'Candidate pathways',
    ctaHref: '#sectors',
    accent: 'ink',
  },
]

export type Testimonial = {
  quote: string
  name: string
  role: string
  org: string
  seed: string
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'We had nursing posts open for over a year. VietGermany sent four candidates who already spoke B2 German. Three are still with us.',
    name: 'Katrin Vogel',
    role: 'Pflegedirektorin',
    org: 'Marien-Klinik, Augsburg',
    seed: 'vietgermany-katrin-portrait',
  },
  {
    quote:
      'I studied German for ten months in Hanoi, then flew to Stuttgart with a signed contract. My mentor met me at the airport that night.',
    name: 'Nguyễn Thị Mai Anh',
    role: 'Pflegefachkraft',
    org: 'Stuttgart',
    seed: 'vietgermany-maianh-portrait',
  },
]
