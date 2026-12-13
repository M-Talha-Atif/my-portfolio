import type { CaseStudy } from './types'

export const moodly: CaseStudy = {
  slug: 'moodly',
  projectSlug: 'moodly',
  name: 'Moodly',
  title: 'Say how you feel, get something to do',
  tagline: 'Finds a real activity to book, based on your mood.',
  kind: 'personal',
  years: 'Side project',
  period: '',
  role: 'Full Stack Engineer',
  company: 'Side project',
  summary:
    'Pick a mood, take a photo or record a short voice note. Moodly works out how you feel and suggests an activity to book, like a guided meditation, a group walk or a workshop.',
  problem:
    'When you feel low or stressed it is hard to choose what to do, and normal booking sites only offer categories and search boxes. They do not ask how you are.',
  ownedTitle: 'What I built',
  owned: [
    'The main API in NestJS',
    'A small Python service that reads mood from a face or a voice',
    'The phone app in React Native and Expo',
    'The website',
    'Booking that never sells the last spot twice',
  ],
  results: [
    { value: 'AI mood reading', label: 'from a face or a voice, or just pick one with a tap', level: 'shipped' },
    { value: 'One answer', label: 'the mood and the suggestions come back in the same reply', level: 'shipped' },
    { value: 'No double booking', label: 'one database statement locks the row, checks space and books', level: 'shipped' },
  ],
  problems: [
    {
      title: 'Mood detection moved out of the background',
      text: 'At first, mood detection ran in the background and told you later. The person was waiting for the one thing they came for, so I made it a direct call that returns the mood and suggestions together.',
    },
    {
      title: 'Two people, one spot',
      text: 'Checking for space and then booking leaves a gap where two people can both get in. One SQL statement with a row lock closes the gap.',
    },
    {
      title: 'The phone and the model did not agree',
      text: 'The app recorded .m4a audio and the model expected .wav. It taught me to test the whole path across both services early.',
    },
  ],
  lessons: [
    'Ask whether a feature needs a queue before adding one.',
    'Test the places where two services meet before anything else.',
    'Fewer clicks often help more than more screens.',
  ],
  stack: ['NestJS', 'FastAPI', 'Python', 'React Native', 'Expo', 'PostgreSQL', 'MongoDB', 'Redis', 'RabbitMQ', 'AWS S3', 'Gemini'],
  /** Plain labels for the facts panel. The tools themselves stay in `stack` for search. */
  areas: ['Mobile app', 'Website', 'Backend API', 'AI service'],
  links: [
    { label: 'Demo video', href: 'https://youtu.be/t1LwExQCpE0' },
    { label: 'Try it in the browser', href: 'https://appetize.io/app/b_jy4luvflr2e72c53yqdcpewubu' },
  ],
  hero: '/moodlyProject/hero/moodly-hero.png',
  video: 't1LwExQCpE0',
  screens: [
    { src: '/moodlyProject/mobileImages/IMG-20251123-WA0029.jpg', caption: 'Phone app', width: 702, height: 1600, phone: true },
    { src: '/moodlyProject/mobileImages/IMG-20251123-WA0032.jpg', caption: 'Phone app', width: 702, height: 1600, phone: true },
    { src: '/moodlyProject/mobileImages/IMG-20251123-WA0019.jpg', caption: 'Phone app', width: 702, height: 1600, phone: true },
  ],
  map: [
    { boxes: [{ name: 'Phone app', mine: true }, { name: 'Website', mine: true }] },
    { link: 'Requests', tone: 'signal', boxes: [{ name: 'Backend API', mine: true }, { name: 'AI service', note: 'face, voice, text', mine: true }] },
    { link: 'Slow jobs', tone: 'amber', boxes: [{ name: 'Background worker', mine: true }] },
    { link: 'Data', boxes: [{ name: 'Database' }, { name: 'Document store' }, { name: 'File storage' }] },
  ],
}
