import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Hazem Gamal Tharwat — AI & Automation Engineer · UI/UX Designer',
  description:
    'Portfolio of Hazem Gamal Tharwat: AI & Automation Engineer and UI/UX Designer building RAG pipelines, cloud infrastructure, and human-centered automation.',
  generator: 'v0.app',
  keywords: [
    'Hazem Gamal',
    'AI Engineer',
    'Automation Engineer',
    'RAG',
    'MLOps',
    'n8n',
    'UI/UX Designer',
    'SaaS Software Engineer',
  ],
  openGraph: {
    title: 'Hazem Gamal Tharwat — Hazem.AI',
    description:
      'Bridging the gap between complex infrastructure, intelligent AI deployments, and seamless digital execution.',
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
