'use client'

import { useState } from 'react'

export default function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text)
          setCopied(true)
          window.setTimeout(() => setCopied(false), 1500)
        } catch {
          // clipboard blocked: the code can still be selected by hand
        }
      }}
      className="rounded-base border border-white/20 px-2 py-1 text-xs text-[var(--color-subtext-on-dark)] hover:text-white"
    >
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}
