import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import JsonLd from '@/components/seo/JsonLd'
import { generateLocalBusinessSchema } from '@/lib/seo'
import { BUSINESS_INFO } from '@/lib/constants'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: {
    default: `${BUSINESS_INFO.name} | Jacksonville Home Remodeling Contractors`,
    template: `%s | ${BUSINESS_INFO.name}`,
  },
  description:
    'AAA Remodels LLC is Jacksonville\'s trusted home remodeling contractor. Kitchen remodeling, bathroom renovation, and whole home remodels. Serving Jacksonville, St. Augustine, Orange Park & surrounding areas. Call (904) 258-1619 for a free quote.',
  keywords: [
    'home remodeling Jacksonville FL',
    'kitchen remodeling',
    'bathroom remodeling',
    'home renovation',
    'Jacksonville contractor',
    'kitchen remodel near me',
    'bathroom renovation contractor',
    'home remodeling companies',
  ],
  authors: [{ name: BUSINESS_INFO.name }],
  creator: BUSINESS_INFO.name,
  publisher: BUSINESS_INFO.name,
  metadataBase: new URL(BUSINESS_INFO.website),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: `${BUSINESS_INFO.name} | Jacksonville Home Remodeling Contractors`,
    description:
      'Transform your home with Jacksonville\'s trusted remodeling experts. Kitchen, bathroom, and whole home renovations.',
    url: BUSINESS_INFO.website,
    siteName: BUSINESS_INFO.name,
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: BUSINESS_INFO.name,
    description: 'Jacksonville\'s trusted home remodeling contractor.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        <link rel="icon" href="/images/aaaremodelslogo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/images/aaaremodelslogo.png" />
        <meta name="theme-color" content="#274A68" />
        <JsonLd data={generateLocalBusinessSchema()} />
      </head>
      <body className="min-h-screen flex flex-col font-sans">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
