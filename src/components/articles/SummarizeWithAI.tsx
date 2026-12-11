'use client'

// Opens an AI tool with a request to summarize this article.
// Gemini cannot take a question in its address, so the request is copied for the reader to paste.
import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import AiIcon, { type AiTool } from './AiIcons'

const OPENS_WITH_QUESTION: { tool: AiTool; name: string; base: string }[] = [
  { tool: 'chatgpt', name: 'ChatGPT', base: 'https://chatgpt.com/?q=' },
  { tool: 'claude', name: 'Claude', base: 'https://claude.ai/new?q=' },
  { tool: 'perplexity', name: 'Perplexity', base: 'https://www.perplexity.ai/search?q=' },
]

export default function SummarizeWithAI({ url, title }: { url: string; title: string }) {
  const [status, setStatus] = useState('')
  const question = `Please read ${url} and summarize the article "${title}". Give me the main points in plain English.`

  const copy = async (done: string) => {
    try {
      await navigator.clipboard.writeText(question)
      setStatus(done)
    } catch {
      setStatus(`Copying did not work. Ask your AI tool to summarize ${url}`)
    }
  }

  return (
    <div className="mt-5">
      <p className="meta">Summarize this article with AI</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {OPENS_WITH_QUESTION.map((a) => (
          <a key={a.tool} href={a.base + encodeURIComponent(question)} target="_blank" rel="noopener noreferrer" className="btn btn-s gap-2">
            <AiIcon tool={a.tool} />
            {a.name}
          </a>
        ))}
        <a
          href="https://gemini.google.com/app"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-s gap-2"
          onClick={() => copy('Request copied. Paste it into Gemini.')}
        >
          <AiIcon tool="gemini" />
          Gemini
        </a>
        <button type="button" className="btn btn-s gap-2" onClick={() => copy('Request copied. Paste it into any AI tool.')}>
          {status.startsWith('Request copied') ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          Copy for another AI
        </button>
      </div>
      <p role="status" className="mt-2 text-sm text-ink2">
        {status}
      </p>
    </div>
  )
}
