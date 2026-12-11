export type Role = {
  title: string
  company: string
  place: string
  period: string
  points: string[]
  links: { label: string; href: string }[]
}

export const roles: Role[] = [
  {
    title: 'Founding Engineer (Contract)',
    company: 'myStaffhub',
    place: 'South Africa, remote',
    period: 'Jun 2026 to Dec 2026',
    points: [
      'Built the API for an HR and payroll platform for a South African municipality.',
      'Designed who can see and do what, with a permission check on every route.',
      'Made approval steps something HR can change without a new release.',
    ],
    links: [{ label: 'GovHub case study', href: '/work/govhub' }],
  },
  {
    title: 'Full Stack Engineer',
    company: 'Intimec, through MicroTechX',
    place: 'Malaysia, remote',
    period: 'Dec 2025 to Jun 2026',
    points: [
      'Built the Access Portal, where employees ask for access and managers approve it, from the database to the screen.',
      'Built every page and component of the Next.js dashboard, with a shared component library.',
      'Connected the portal to the approval service with Kafka events.',
      'Moved calls between Auth, Identity and the portal from REST to gRPC. They became about 50% faster.',
      'Added retries and a circuit breaker for the case where Identity is down, so a request fails clearly instead of waiting.',
      'Built a rule engine that gives roles to the right people automatically.',
      'Moved a search index with more than 5 million documents to a new structure with no downtime for users.',
    ],
    links: [
      { label: 'Intimec case study', href: '/work/intimec' },
      { label: 'Decisions from this job', href: '/decisions' },
    ],
  },
  {
    title: 'Full Stack Engineer',
    company: 'Digital Upgraders',
    place: 'Dubai, remote',
    period: 'Sep 2025 to Jan 2026',
    points: [
      'Cut the main feed from about 3 seconds to about 700ms.',
      'Moved three apps from AWS to Fly.io without users noticing.',
      'Fixed a login bug where two tokens used the same cookie name.',
      'Fixed duplicate notifications caused by two writes happening at once.',
    ],
    links: [
      { label: 'Cunocovo case study', href: '/work/cunocovo' },
      { label: 'Article on OAuth and login', href: '/writing/oauth-is-not-login' },
    ],
  },
  {
    title: 'Full Stack Engineer',
    company: 'HannSoft',
    place: 'Remote',
    period: 'Sep 2023 to Apr 2025',
    points: [
      'Built apps for clients in different countries, often as the only engineer.',
      'Added timeouts, retries and a circuit breaker around outside data providers, so a slow provider could not take the app down.',
      'Added AI recipe generation with Gemini to a barcode scanning app, Fridge Buddy.',
      'Designed the Firebase data and wrote the security rules, so the database decides who sees what.',
    ],
    links: [],
  },
]

export const education = {
  degree: "Bachelor's degree in Computer Science",
  school: 'University of Management and Technology (UMT)',
  period: 'Oct 2021 to Aug 2025',
}

export const recognition = [
  { name: 'App Development Hackathon 2025', detail: 'Runner up. Organised by Punjab University.' },
  { name: 'ICPC Asia Topi, online round', detail: 'Ranked in the top 110 teams.' },
  { name: 'Calico Berkeley speed coding', detail: 'Placed in the top 200.' },
]
