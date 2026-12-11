'use client'

import { useEffect, useState } from 'react'

export default function Toc({ items }: { items: { id: string; text: string }[] }) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const update = () => {
      let current = ''
      for (const item of items) {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top < 140) current = item.id
      }
      setActive(current)
    }
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [items])

  return (
    <div className="toc">
      {items.map((item) => (
        <a key={item.id} href={`#${item.id}`} aria-current={active === item.id}>
          {item.text}
        </a>
      ))}
    </div>
  )
}
