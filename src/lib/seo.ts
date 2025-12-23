import { Metadata } from 'next'
import { BUSINESS_INFO } from './constants'

interface SEOParams {
  title: string
  description: string
  path: string
  image?: string
}

export function generateMetadata({
  title,
  description,
  path,
  image = '/images/og-default.jpg',
}: SEOParams): Metadata {
  const fullTitle = `${title} | ${BUSINESS_INFO.name}`
  const url = `${BUSINESS_INFO.website}${path}`

  return {
    title: fullTitle,
    description,
    keywords: [
      'kitchen remodeling',
      'bathroom remodeling',
      'home renovation',
      'Jacksonville contractor',
      'home remodeling Jacksonville FL',
      'kitchen remodel near me',
      'bathroom remodel contractors',
    ],
    authors: [{ name: BUSINESS_INFO.name }],
    creator: BUSINESS_INFO.name,
    publisher: BUSINESS_INFO.name,
    metadataBase: new URL(BUSINESS_INFO.website),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: BUSINESS_INFO.name,
      locale: 'en_US',
      type: 'website',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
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
  }
}

export function generateLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${BUSINESS_INFO.website}/#organization`,
    name: BUSINESS_INFO.name,
    url: BUSINESS_INFO.website,
    telephone: BUSINESS_INFO.phone,
    email: BUSINESS_INFO.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS_INFO.address.street,
      addressLocality: BUSINESS_INFO.address.city,
      addressRegion: BUSINESS_INFO.address.state,
      postalCode: BUSINESS_INFO.address.zip,
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 30.2241,
      longitude: -81.8258,
    },
    areaServed: {
      '@type': 'GeoCircle',
      geoMidpoint: {
        '@type': 'GeoCoordinates',
        latitude: 30.2241,
        longitude: -81.8258,
      },
      geoRadius: '56327', // 35 miles in meters
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '08:00',
        closes: '17:00',
      },
    ],
    priceRange: '$$',
    image: `${BUSINESS_INFO.website}/images/logo.png`,
    sameAs: [
      BUSINESS_INFO.social.facebook,
      BUSINESS_INFO.social.instagram,
    ].filter(Boolean),
  }
}

export function generateServiceSchema(service: {
  name: string
  description: string
  url: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: service.name,
    provider: {
      '@type': 'HomeAndConstructionBusiness',
      name: BUSINESS_INFO.name,
      url: BUSINESS_INFO.website,
    },
    areaServed: {
      '@type': 'City',
      name: 'Jacksonville',
      '@id': 'https://www.wikidata.org/wiki/Q16568',
    },
    description: service.description,
    url: service.url,
  }
}

export function generateBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${BUSINESS_INFO.website}${item.url}`,
    })),
  }
}
