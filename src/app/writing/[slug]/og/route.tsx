import { ImageResponse } from 'next/og'
import { articles, getArticle } from '@/lib/articles'

// Fallback share image for an article that has no `cover` file. Follows Brand/brand.md: white paper, ink title, one
// green dot, category in the corner. It uses the default sans font because Satori cannot read the site's web fonts,
// so give an article a rendered cover in /public/covers when it matters (see docs/architecture.md).
export const dynamic = 'force-static'

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

const PAPER = '#ffffff'
const INK = '#16181b'
const INK_2 = '#3e434a'
const INK_3 = '#656a71'
const ACCENT = '#1d6b4f'

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) return new Response('Not found', { status: 404 })

  const [line1, line2] = article.ogLines

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          position: 'relative',
          backgroundColor: PAPER,
          padding: '0 96px 0 76px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 60, lineHeight: 1.1, letterSpacing: -1.2, color: INK }}>
          <div style={{ display: 'flex' }}>{line1}</div>
          <div style={{ display: 'flex' }}>{line2}</div>
        </div>
        {article.ogDescription && (
          <div style={{ display: 'flex', marginTop: 24, maxWidth: 820, fontSize: 24, lineHeight: 1.45, color: INK_2 }}>
            {article.ogDescription}
          </div>
        )}
        <div style={{ position: 'absolute', left: 76, bottom: 44, display: 'flex', alignItems: 'center', fontSize: 16, color: INK_3 }}>
          <div style={{ display: 'flex', width: 8, height: 8, borderRadius: 999, backgroundColor: ACCENT, marginRight: 10 }} />
          talhaatif.tech
        </div>
        <div style={{ position: 'absolute', right: 96, bottom: 44, display: 'flex', fontSize: 16, color: INK_3 }}>
          {article.category}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  )
}
