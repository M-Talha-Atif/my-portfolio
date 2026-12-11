import './globals.css'
import type { Metadata } from 'next'
import { IBM_Plex_Mono, IBM_Plex_Sans, Newsreader } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import AnalyticsProvider from '@/components/AnalyticsProvider'
import { ThemeProvider } from '@/components/ThemeProvider'
import { buildSearchIndex } from '@/lib/search'
import ClientLayoutWrapper from '@/components/ClientLayoutWrapper'
import JsonLd from '@/components/site/JsonLd'
import { SITE_URL, SITE_NAME, PERSON_ID, DEFAULT_OG_IMAGE } from '@/lib/seo'
import { ELSEWHERE, PHOTO_PATH } from '@/lib/site'

const serif = Newsreader({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' })
const sans = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-sans', display: 'swap' })
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' })

const TITLE = 'Talha Atif, Senior Full Stack Software Engineer'
const DESCRIPTION =
  'Senior full stack software engineer in Lahore. Recent work includes access and approval software at Intimec and an HR platform for a South African municipality.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'Talha Atif',
    'Senior Full Stack Software Engineer',
    'Full Stack Engineer',
    'Backend Engineer',
    'AI Integrations',
    'AI Agents',
    'Software Engineer Portfolio',
    'Distributed Systems',
    'Identity Governance and Administration',
    'IGA',
    'Java Spring Boot Engineer',
    'Next.js Developer',
    'Kafka',
    'System Design',
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: 'technology',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
    locale: 'en_US',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
  icons: {
    icon: [
      { url: '/faviIcons/favicon.ico', sizes: 'any' },
      { url: '/faviIcons/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/faviIcons/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
    ],
    apple: '/faviIcons/apple-touch-icon.png',
  },

  manifest: '/faviIcons/site.webmanifest',
}

const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'Muhammad Talha Atif',
      alternateName: ['Talha Atif', 'M. Talha Atif'],
      url: SITE_URL,
      image: `${SITE_URL}${PHOTO_PATH}`,
      jobTitle: 'Senior Full Stack Software Engineer',
      description: DESCRIPTION,
      address: { '@type': 'PostalAddress', addressLocality: 'Lahore', addressCountry: 'PK' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Management and Technology' },
      sameAs: ELSEWHERE.map((e) => e.href),
      knowsAbout: [
        'Full stack development',
        'AI integrations and agents',
        'Cloud infrastructure',
        'Backend engineering',
        'Distributed systems',
        'Identity governance and administration',
        'Java',
        'Spring Boot',
        'Next.js',
        'React Native',
      ],
    },
    { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: SITE_NAME, about: { '@id': PERSON_ID } },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme');document.documentElement.setAttribute('data-theme',t==='dark'?'dark':'light');}catch(e){}`,
          }}
        />
        <JsonLd data={siteJsonLd} />
        <AnalyticsProvider>
          <ThemeProvider>
            <ClientLayoutWrapper searchItems={buildSearchIndex()}>{children}</ClientLayoutWrapper>
          </ThemeProvider>
        </AnalyticsProvider>
        <Analytics />
      </body>
    </html>
  )
}
