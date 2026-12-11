// What I bring, and the AI work behind it. Shown on the home and About pages.

export const capabilities = [
  {
    title: 'Understand the business',
    text: 'I join client and founder meetings, ask what really matters, and turn it into a clear plan the team can build.',
    proof: { label: 'How I work', href: '/about#how' },
  },
  {
    title: 'Frontend and mobile',
    text: 'Next.js, React, TypeScript, React Native and Android. I built the whole dashboard of an enterprise product.',
    proof: { label: 'Intimec', href: '/work/intimec' },
  },
  {
    title: 'Backend and data',
    text: 'Java and Spring Boot, Node.js and NestJS, Python and FastAPI, with Kafka, gRPC, PostgreSQL and Redis.',
    proof: { label: 'Decision records', href: '/decisions' },
  },
  {
    title: 'AI and agents',
    text: 'AI features inside real products and agent workflows that keep going when a step fails. LangChain, LangGraph, CrewAI and RAG.',
    proof: { label: 'My AI work', href: '/#ai' },
  },
  {
    title: 'Infrastructure',
    text: 'Docker, CI/CD, AWS and Fly.io. I move live systems without users noticing.',
    proof: { label: 'DR-007', href: '/decisions/dr-007' },
  },
]

export const aiWork = [
  {
    name: 'Moodly',
    title: 'Reads your mood from a face or a voice',
    text: 'A Python service runs the models, the app gets the mood and suggestions in one reply, and it falls back safely if the AI is down.',
    href: '/work/moodly',
  },
  {
    name: 'Moodly',
    title: 'Turns a spoken minute into a listing',
    text: 'A host talks, speech becomes text, and Gemini fills in the form. A person checks it before anything goes live.',
    href: '/work/moodly',
  },
  {
    name: 'OpenSRE (open source)',
    title: 'Makes an AI agent harder to break',
    text: 'Gave the agent one safe place to catch failures, so a broken evidence step never ends its turn. 10 merged pull requests in this agent platform.',
    href: '/about/open-source',
  },
  {
    name: 'Memingo and Fridge Buddy',
    title: 'AI tutor, camera words and recipes',
    text: 'A Gemini chat tutor for the course you are on, words from pointing the camera at things, and recipes made from a scanned barcode.',
    href: '/work/memingo',
  },
]

export const aiTools = ['Gemini', 'OpenAI SDK', 'LangChain', 'LangGraph', 'CrewAI', 'RAG', 'Embeddings', 'Hugging Face', 'DeepFace', 'FastAPI']
