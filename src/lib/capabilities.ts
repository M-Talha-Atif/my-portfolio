// What I bring, and the AI work behind it. Shown on the home and About pages.

export const capabilities = [
  {
    title: 'At work',
    text: 'Java, Spring Boot, Kafka, gRPC, PostgreSQL, OpenSearch, Node.js, NestJS, Prisma, Redis, Next.js, React, TypeScript, Android, Firebase, Docker, GitHub Actions, AWS and Fly.io.',
    proof: { label: 'Experience', href: '/about/experience' },
  },
  {
    title: 'In my own projects',
    text: 'React Native, Expo, Kotlin, Jetpack Compose, Python, FastAPI, Flask, RabbitMQ, MongoDB, Gemini, Hugging Face models and YOLO.',
    proof: { label: 'Moodly and Memingo', href: '/work' },
  },
  {
    title: 'Studying',
    text: 'LangChain, LangGraph, CrewAI and retrieval for AI agents. Kubernetes. I have used these only in practice projects.',
    proof: { label: 'What I am doing now', href: '/#now' },
  },
]

export const aiWork = [
  {
    name: 'Moodly',
    title: 'Reads your mood from a face or a voice',
    text: 'A Python service runs pre-trained models. The app gets the mood and suggestions in one reply, and uses the mood the person picked if the AI is down.',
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
    title: 'Error handling in an AI agent',
    text: 'Moved scattered error handling in the agent’s evidence step into one place, keeping the rule that a failure there never ends the turn. One of my 10 merged pull requests in this project.',
    href: '/about/open-source',
  },
  {
    name: 'Memingo and Fridge Buddy',
    title: 'AI tutor, camera words and recipes',
    text: 'A Gemini chat tutor for the course you are on, words from pointing the camera at things, and recipes made from a scanned barcode.',
    href: '/work/memingo',
  },
]

export const aiTools = ['Gemini', 'Hugging Face', 'DeepFace', 'YOLO', 'FastAPI']
