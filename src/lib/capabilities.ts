// What I bring, and the AI work behind it. Shown on the home and About pages.

export const capabilities = [
  {
    title: 'AI and machine learning',
    text: 'Agentic AI, LangChain, LangGraph, CrewAI, RAG, Hugging Face Transformers (DeepFace, HuBERT), TensorFlow Lite, OpenAI, pgVector, Context Engineering, NumPy and Loop Engineering.',
    proof: { label: 'Moodly and Memingo', href: '/work' },
  },
  {
    title: 'Backend',
    text: 'Java, Spring Boot, Spring MVC, Spring Security, Python, Node.js, NestJS, FastAPI, Flask, REST APIs, gRPC and microservices.',
    proof: { label: 'Experience', href: '/about/experience' },
  },
  {
    title: 'Frontend',
    text: 'React, Next.js, TypeScript and Zustand.',
    proof: { label: 'Case studies', href: '/work' },
  },
  {
    title: 'Database and messaging',
    text: 'PostgreSQL, MongoDB, Redis, Kafka, vector databases, Firebase, Firebase Cloud Messaging and Supabase.',
    proof: { label: 'Intimec case study', href: '/work/intimec' },
  },
  {
    title: 'DevOps and cloud',
    text: 'Docker, GitHub Actions CI/CD, AWS (S3, RDS, EC2), Git, Kubernetes, CodeRabbit and Jenkins.',
    proof: { label: 'Cunocovo case study', href: '/work/cunocovo' },
  },
  {
    title: 'Also used',
    text: 'OpenSearch, Prisma, Android, Kotlin, Jetpack Compose, React Native, Expo, RabbitMQ and Fly.io.',
    proof: { label: 'All case studies', href: '/work' },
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

export const aiTools = ['Gemini', 'Hugging Face', 'DeepFace', 'TensorFlow Lite', 'FastAPI']
