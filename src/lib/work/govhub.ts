import type { CaseStudy } from './types'

export const govhub: CaseStudy = {
  slug: 'govhub',
  projectSlug: 'jb-marks-govhub',
  name: 'GovHub',
  title: 'Leave, attendance and approvals without paper',
  tagline: 'HR software for a South African municipality.',
  kind: 'work',
  years: '2026',
  period: 'Jun 2026 to Dec 2026',
  role: 'Founding Engineer (Contract)',
  company: 'myStaffhub',
  summary:
    'GovHub replaces paper leave and attendance forms for JB Marks Local Municipality. Employees use a mobile app. HR, finance and managers use an admin panel. I worked mostly on the API.',
  problem:
    'Requests took weeks on paper. Nobody could see what was happening right now, and reports for audits were hard to produce.',
  ownedTitle: 'What I built',
  owned: [
    'The API has 17 modules and about 380 routes',
    'Who can see and do what, with a permission check on every route',
    'Approval chains that HR can change without a new release',
    'Safe import of thousands of staff from a spreadsheet',
    'Admin panel pages in Next.js',
  ],
  results: [
    { value: 'Up to 15,000', label: 'employees the platform is designed for', level: 'goal' },
    { value: '17 modules', label: 'in one app, with dependencies going one way only', level: 'shipped' },
    { value: 'Every route', label: 'has a permission check, and a test fails the build if one is missing', level: 'shipped' },
  ],
  problems: [
    {
      title: 'Approval rules change more often than code',
      text: 'Leave, overtime, study help and protective equipment all need sign off, with different levels. The chain is stored as data, so HR changes it from the admin panel and no release is needed.',
    },
    {
      title: 'Seeing the right people, not everyone',
      text: 'A manager should see their own team. Each permission has a reach (own, team, department or all) that turns into a database filter, so rows outside it are never read.',
    },
    {
      title: 'A spreadsheet full of personal data',
      text: 'The file is encrypted before it is stored. The import runs in the background, one row at a time, with a status for each row, so one bad row does not fail the whole file.',
    },
  ],
  lessons: [
    'If a rule changes more often than the code, keep the rule in data and the ability in code.',
    'A route check is not enough. The query also has to limit which rows come back.',
    'Design for the input you will really get, where some rows will be bad.',
  ],
  stack: ['NestJS', 'TypeScript', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ', 'Next.js', 'Cloudflare R2', 'Docker', 'GitHub Actions'],
  /** Plain labels for the facts panel. The tools themselves stay in `stack` for search. */
  areas: ['Admin panel', 'Backend API', 'Permissions', 'Background jobs'],
  links: [{ label: 'Live site', href: 'https://mystaffhub.org' }],
  hero: '/jbmarksProject/hero/hero.png',
  screens: [
    { src: '/jbmarksProject/webImages/workforce-analytics.png', caption: 'Workforce numbers for HR', width: 1920, height: 878 },
    { src: '/jbmarksProject/webImages/leave-types-config.png', caption: 'Leave types that HR can set up', width: 1920, height: 882 },
    { src: '/jbmarksProject/mobileImages/home-dashboard-dark.jpeg', caption: 'Employee home screen', width: 702, height: 1600, phone: true },
    { src: '/jbmarksProject/mobileImages/attendance-ready-dark.jpeg', caption: 'Clocking in', width: 702, height: 1600, phone: true },
    { src: '/jbmarksProject/mobileImages/leave-overview-dark.jpeg', caption: 'Leave balance', width: 702, height: 1600, phone: true },
  ],
  map: [
    { boxes: [{ name: 'Mobile app', note: 'staff' }, { name: 'Admin panel', note: 'HR and managers', mine: true }] },
    { link: 'Requests', tone: 'signal', boxes: [{ name: 'Backend API', note: 'login, permissions and reach', mine: true }] },
    { link: 'Background jobs', tone: 'amber', boxes: [{ name: 'Job queue', note: 'imports and reminders' }] },
    { link: 'Data', boxes: [{ name: 'Database' }, { name: 'File storage' }] },
  ],
}
