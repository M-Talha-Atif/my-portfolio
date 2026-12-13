import type { CaseStudy } from './types'

export const cunocovo: CaseStudy = {
  slug: 'cunocovo',
  projectSlug: 'cunocovo',
  name: 'Cunocovo',
  title: 'Fixing a live social app while people use it',
  tagline: 'A social app for photographers and video makers.',
  kind: 'work',
  years: '2025 to 2026',
  period: 'Sep 2025 to Jan 2026',
  role: 'Full Stack Engineer',
  company: 'Digital Upgraders',
  summary:
    'Cunocovo is a live social app where creative people share work. My job was to make it faster, fix bugs and move it to a simpler host, without users noticing.',
  problem:
    'The feed took about 3 seconds to load. Some people got the same notification twice or were logged out without a reason. Scrolling felt wrong on phones, and running three apps on AWS cost more time and money than it should.',
  ownedTitle: 'What I built',
  owned: [
    'Made the main feed load in about 700ms instead of 3 seconds',
    'Fixed duplicate notifications with proper database transactions',
    'Moved the API, user app and admin panel from AWS to Fly.io',
    'Fixed a login bug where two tokens used the same cookie name',
    'Fixed the header behaviour on Android, iOS and Safari',
    'Built reported posts and comments with an admin panel',
  ],
  results: [
    { value: '3s to 700ms', label: 'main feed load time, average of about 50 requests', level: 'measured' },
    { value: 'No downtime', label: 'while moving three apps from AWS to Fly.io', level: 'shipped' },
    { value: 'Fixed', label: 'duplicate notifications and dropped logins', level: 'shipped' },
  ],
  problems: [
    {
      title: 'Four causes behind one slow feed',
      text: 'The feed had several causes together. There was a missing index, more columns than the screen used, a poorly shaped query and no cache. I fixed each layer. You can replay it below.',
    },
    {
      title: 'Two tokens, one cookie name',
      text: 'The Google token and our own login token were saved under the same cookie key, so each one overwrote the other and people lost their session. Giving each its own name fixed it.',
    },
    {
      title: 'Moving a live product',
      text: 'I listed every setting each app needed, tested on Fly.io first, switched the domains, and kept AWS running until the new setup proved itself.',
    },
  ],
  lessons: [
    'Trace the whole path (app, server, query, response size) before fixing anything.',
    'A migration on a live product is mostly about doing the steps in a safe order.',
    'When there is no error, look at the data that actually travels.',
  ],
  stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'Drizzle', 'WebSockets', 'Docker', 'Fly.io'],
  /** Plain labels for the facts panel. The tools themselves stay in `stack` for search. */
  areas: ['Web apps', 'Backend API', 'Hosting'],
  links: [{ label: 'Live site', href: 'https://uppercase.cc/' }],
  hero: '/cunocovoProject/hero/hero.png',
  screens: [
    { src: '/cunocovoProject/signUp.png', caption: 'Sign up', width: 526, height: 720, phone: true },
    { src: '/cunocovoProject/postCreate.png', caption: 'Writing a post', width: 277, height: 692, phone: true },
    { src: '/cunocovoProject/about.png', caption: 'About the community', width: 517, height: 725, phone: true },
  ],
  map: [
    { boxes: [{ name: 'User app', mine: true }, { name: 'Admin panel', mine: true }] },
    { link: 'Requests and live updates', tone: 'signal', boxes: [{ name: 'Backend API', mine: true }] },
    { link: 'Data', boxes: [{ name: 'Database' }, { name: 'Email service' }] },
    { link: 'Hosting', tone: 'amber', boxes: [{ name: 'Cloud hosting', note: 'moved to a new cloud host', mine: true }] },
  ],
}
