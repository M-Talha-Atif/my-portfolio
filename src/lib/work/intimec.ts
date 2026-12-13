import type { CaseStudy } from './types'

export const intimec: CaseStudy = {
  slug: 'intimec',
  projectSlug: 'intimec',
  name: 'Intimec IGA',
  title: 'Asking for access, with a record of everything',
  tagline: 'Software that decides who in a company can use which system.',
  kind: 'work',
  years: '2025 to 2026',
  period: 'Dec 2025 to Jun 2026',
  role: 'Full Stack Engineer',
  company: 'Intimec, through MicroTechX',
  summary:
    'Intimec builds identity governance software. It controls who can use which system and keeps a record of every change. I owned the part where employees ask for access and managers approve it.',
  problem:
    'Access requests lived in emails and spreadsheets. Nobody knew where a request was, a request could be half saved, and nobody could prove who approved what. In this kind of product, that record is the whole point.',
  ownedTitle: 'What I built',
  owned: [
    'The Access Portal, from the database to the screen',
    'The whole Next.js dashboard, every page and component',
    'The rule engine that gives roles to people automatically',
  ],
  also: [
    'Connected the portal to the approval service with Kafka events',
    'Moved calls between Auth, Identity and the portal from REST to gRPC',
    'Fixed missing audit records and removed personal data from the audit log',
    'Moved a large search index with no downtime for users',
    'Built a shared component library for the dashboard',
  ],
  results: [
    { value: 'About 50% faster', label: 'calls between services after moving from REST to gRPC', level: 'measured' },
    { value: '60 pages', label: 'in the Next.js dashboard, every page and component built by me', level: 'shipped' },
    { value: '5M+ documents', label: 'moved to a new search index with no downtime for users', level: 'measured' },
    { value: '5,000+ people', label: 'given access in one batch', level: 'measured' },
    { value: 'About 50% faster', label: 'checking whether a person already has a role', level: 'measured' },
  ],
  problems: [
    {
      title: 'One setting was doing two jobs',
      text: 'A rule has groups of conditions. One field decided both how conditions join inside a group and how groups join each other. Simple rules looked fine. I built a test set of 26 employees in 7 categories that I knew the right answers for, found the wrong matches before release, and split it into two fields.',
    },
    {
      title: 'Audit records were missing, with no error',
      text: 'A method called another method in the same class, which skipped the Spring wrapper that writes the audit record. Nothing crashed, so the system looked healthy while its history had holes. Moving that work into its own class fixed it.',
    },
    {
      title: 'The search index had the wrong field types',
      text: 'Production had guessed field types from the first documents, so reports failed. Types cannot be changed in place. I built a new index, copied the data in the background, checked it, then switched the name over in one step and kept the old index as a way back.',
    },
  ],
  lessons: [
    'Losing an approval is worse than seeing one twice, so choose the guarantee from the cost of the failure.',
    'Test the awkward cases with data built to break the design.',
    'Silent failures are the dangerous ones. Check that the record exists, not only that the result looks right.',
  ],
  stack: ['Java', 'Spring Boot', 'Kafka', 'gRPC', 'PostgreSQL', 'OpenSearch', 'Next.js', 'TypeScript', 'Docker', 'GitHub Actions'],
  /** Plain labels for the facts panel. The tools themselves stay in `stack` for search. */
  areas: ['Web dashboard', 'Backend services', 'Events', 'Search'],
  links: [
    { label: 'Product website', href: 'https://www.aidentx.com/igax' },
    { label: 'Demo video', href: 'https://youtu.be/OK640zuXBr8' },
  ],
  hero: '/intimecProject/hero/hero.png',
  video: 'OK640zuXBr8',
  screens: [
    { src: '/intimecProject/screens/dashboard.jpg', caption: 'Overview of risk and compliance', width: 1400, height: 646 },
    { src: '/intimecProject/screens/access-portal.jpg', caption: 'Access Portal, where people pick what to ask for', width: 1400, height: 646 },
    { src: '/intimecProject/screens/role-catalogue.jpg', caption: 'Role catalogue', width: 1400, height: 646 },
    { src: '/intimecProject/screens/workflow-designer.jpg', caption: 'Approval workflow designer', width: 1400, height: 646 },
  ],
  map: [
    { boxes: [{ name: 'Dashboard', mine: true }] },
    { link: 'Requests', boxes: [{ name: 'Entry point', note: 'login check and limits' }] },
    {
      link: 'Calls between services',
      tone: 'signal',
      boxes: [
        { name: 'Login' },
        { name: 'Access Portal', mine: true },
        { name: 'Identity', note: 'roles and rule engine', mine: true },
        { name: 'App permissions' },
      ],
    },
    { link: 'Events', tone: 'amber', boxes: [{ name: 'Workflow', note: 'approvals' }, { name: 'Core', note: 'audit and logs' }] },
    { link: 'Data', boxes: [{ name: 'Database' }, { name: 'Search index' }] },
  ],
  showArchitectureTable: true,
}
