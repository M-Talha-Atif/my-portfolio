// The picture shown when the site is shared on LinkedIn, X, WhatsApp and so on.
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'

export const dynamic = 'force-static'

export async function GET() {
  const photo = await readFile(path.join(process.cwd(), 'public', 'personal', 'profileImage.png'))

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#f7f5f0', color: '#16181b', padding: 72, gap: 56, alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          <div style={{ display: 'flex', fontSize: 30, color: '#1d6b4f' }}>Senior Full Stack Software Engineer</div>
          <div style={{ display: 'flex', fontSize: 76, marginTop: 20, letterSpacing: -2 }}>Muhammad Talha Atif</div>
          <div style={{ display: 'flex', fontSize: 34, marginTop: 28, lineHeight: 1.35, color: '#464b51' }}>
            Web, mobile, backend, AI agents and infrastructure.
          </div>
          <div style={{ display: 'flex', fontSize: 28, marginTop: 56 }}>talhaatif.tech</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${photo.toString('base64')}`} alt="" width={340} height={340} style={{ borderRadius: 170 }} />
      </div>
    ),
    { width: 1200, height: 630 },
  )
}
