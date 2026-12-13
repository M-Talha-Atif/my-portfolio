import type { CaseStudy } from './types'

export const memingo: CaseStudy = {
  slug: 'memingo',
  projectSlug: 'memingo',
  name: 'Memingo',
  title: 'Learn words by pointing your camera at things',
  tagline: 'A language learning app with a camera mode and an AI tutor.',
  kind: 'personal',
  years: 'Side project',
  period: '',
  role: 'Full Stack Engineer',
  company: 'Side project',
  summary:
    'Memingo teaches German with short lessons, a leaderboard, a screen where you point the camera at an object to learn its word, and a chat tutor.',
  problem:
    'Learning words from a list is boring and easy to forget. Memingo ties words to things around you and shows how you are doing.',
  ownedTitle: 'What I built',
  owned: [
    'A much faster leaderboard, with the ranking kept ready in Redis',
    'The chat tutor using Google Gemini',
    'The learning screens in the app and on the web',
  ],
  results: [
    { value: 'AI tutor', label: 'a Gemini chat tutor for the course you are on', level: 'shipped' },
    { value: '30s to 90ms', label: 'time to load the leaderboard after keeping the ranking ready in Redis', level: 'shipped' },
  ],
  problems: [
    {
      title: 'Ranking everyone on every visit',
      text: 'The leaderboard added up and sorted every score each time someone opened it. Scores change rarely and the ranking is read all the time, so the ranking is now updated when a score changes and simply read when asked.',
    },
  ],
  lessons: ['When something is read far more than it changes, do the work when it changes.'],
  stack: ['React', 'Kotlin', 'Jetpack Compose', 'Flask', 'MongoDB', 'Redis', 'YOLO', 'Gemini'],
  /** Plain labels for the facts panel. The tools themselves stay in `stack` for search. */
  areas: ['Android app', 'Web app', 'Backend', 'AI tutor'],
  links: [
    { label: 'Demo video', href: 'https://youtu.be/a1Akh-M-9LY' },
  ],
  hero: '/memingoProject/hero/heroMemingo.png',
  video: 'a1Akh-M-9LY',
  screens: [
    { src: '/memingoProject/mobileImages/vocabDetection.jpg', caption: 'Camera mode', width: 702, height: 1600, phone: true },
    { src: '/memingoProject/mobileImages/leaderBoard.jpg', caption: 'Leaderboard', width: 702, height: 1600, phone: true },
    { src: '/memingoProject/mobileImages/chatBot.jpg', caption: 'Chat tutor', width: 702, height: 1600, phone: true },
  ],
  map: [
    { boxes: [{ name: 'Android app', mine: true }, { name: 'Web app', mine: true }] },
    { link: 'Requests', tone: 'signal', boxes: [{ name: 'Backend', mine: true }] },
    { link: 'Data', boxes: [{ name: 'Database' }, { name: 'Fast store', note: 'leaderboard' }] },
  ],
}
