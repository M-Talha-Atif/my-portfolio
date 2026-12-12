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
  ownedTitle: 'What I worked on',
  owned: [
    'A faster leaderboard, now ranked in one database query',
    'Camera mode, with a TensorFlow Lite model running on the phone',
    'Gemini for the chat tutor and for words, sentences and facts about what the camera sees',
    'The learning screens in the app and on the web',
  ],
  results: [
    { value: '5.2s to 450ms', label: 'time to load the leaderboard after ranking everyone in one MongoDB query', level: 'shipped' },
    { value: 'Camera words', label: 'a model on the phone finds the object, then Gemini writes the word, sentences and facts', level: 'shipped' },
    { value: 'AI tutor', label: 'a Gemini chat tutor for the course you are on', level: 'shipped' },
  ],
  problems: [
    {
      title: 'One query for every user',
      text: 'The leaderboard ran a separate query for each user, so it got slower with every new person and took more than 5 seconds. It now asks MongoDB to work out every ranking in one aggregation, so the server does the work in a single pass.',
    },
  ],
  lessons: ['If the number of queries grows with the number of users, change the shape of the query.'],
  stack: ['React', 'Kotlin', 'Jetpack Compose', 'TensorFlow Lite', 'Flask', 'MongoDB', 'Redis', 'Gemini'],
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
    { boxes: [{ name: 'Android app', note: 'on-device model', mine: true }, { name: 'Web app', mine: true }] },
    { link: 'REST', tone: 'signal', boxes: [{ name: 'Flask backend', mine: true }] },
    { link: 'Storage', boxes: [{ name: 'MongoDB', note: 'leaderboard query' }, { name: 'Redis' }] },
  ],
}
