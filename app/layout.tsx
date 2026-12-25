import type { Metadata } from 'next'
import { Mukta } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/context/LanguageContext'

// English text: Katha Latin (Ek Type), served by the client's Adobe Fonts Web
// Project. Adobe's licence requires loading it from this link, not from copied
// files. If the project is unpublished, English text falls back to Mukta.
const KATHA_LATIN_CSS = 'https://use.typekit.net/iwz3pvq.css'

// Marathi text. Katha Latin has no Devanagari letters, so the browser falls
// through to Mukta for them.
const mukta = Mukta({
  subsets: ['devanagari'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-mukta',
})

export const metadata: Metadata = {
  title: 'Aksharaya - Indian Scripts & Typography',
  description:
    'Aksharaya is a space where Indian scripts are studied, practiced, and reinterpreted — through research, workshops, and visual culture.',
  metadataBase: new URL('https://aksharaya.org'),
  openGraph: {
    title: 'Aksharaya - Indian Scripts & Typography',
    description:
      'Aksharaya is a space where Indian scripts are studied, practiced, and reinterpreted.',
    url: 'https://aksharaya.org',
    siteName: 'Aksharaya',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aksharaya - Indian Scripts & Typography',
    description:
      'Aksharaya is a space where Indian scripts are studied, practiced, and reinterpreted.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${mukta.variable} h-full`} data-scroll-behavior="smooth">
      <body
        className="min-h-full flex flex-col"
        style={{ fontFamily: '"katha-latin", var(--font-mukta), sans-serif' }}
      >
        {/* React moves these into <head> */}
        <link rel="preconnect" href="https://use.typekit.net" crossOrigin="anonymous" />
        <link rel="stylesheet" href={KATHA_LATIN_CSS} precedence="default" />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
