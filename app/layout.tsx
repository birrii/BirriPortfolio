import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'

const pixel = localFont({
  src: '../public/pixel-font.otf',
  weight: '400',
  variable: '--font-pixel',
  display: 'swap',
  adjustFontFallback: false,
})

const title = 'Bui Doan Quang Huy · birri'
const description = 'Portfolio of Bui Doan Quang Huy, an informatics student in Vietnam building Minecraft plugins and exploring Android and web development.'

export const metadata: Metadata = {
  title,
  description,
  keywords: ['birri', 'Bui Doan Quang Huy', 'software engineer', 'portfolio', 'Vietnam', 'Minecraft plugins', 'developer'],
  authors: [{ name: 'Bui Doan Quang Huy', url: 'https://github.com/callmebirri' }],
  creator: 'Bui Doan Quang Huy',
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary',
    title,
    description,
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#fff4d4',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={pixel.variable}>
      <body>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
        <SpeedInsights />
      </body>
    </html>
  )
}

