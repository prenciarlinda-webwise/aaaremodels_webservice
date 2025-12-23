import { Metadata } from 'next'
import Link from 'next/link'
import ContactForm from '@/components/ui/ContactForm'
import CTABanner from '@/components/sections/CTABanner'
import JsonLd from '@/components/seo/JsonLd'
import { generateBreadcrumbSchema, generateLocalBusinessSchema } from '@/lib/seo'
import { BUSINESS_INFO, SERVICES } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Home Remodeling Fernandina Beach FL | Coastal Kitchen & Bath Renovation',
  description:
    'Expert home remodeling in Fernandina Beach, FL. Coastal-resistant kitchen and bathroom renovations for Nassau County homes. Serving Amelia Island and surrounding areas.',
  alternates: {
    canonical: '/home-remodeling-fernandina-beach-fl',
  },
}

const neighborhoods = [
  { name: 'Fernandina Beach', description: 'Coastal renovations for historic downtown and beachside properties.' },
  { name: 'Amelia Island', description: 'Luxury updates for Amelia Island\'s premier resort and residential areas.' },
  { name: 'Historic District', description: 'Sensitive renovations preserving Fernandina\'s Victorian charm.' },
]

export default function FernandinaBeachPage() {
  const schemas = [
    generateLocalBusinessSchema(),
    generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Fernandina Beach, FL', url: '/home-remodeling-fernandina-beach-fl' },
    ]),
  ]

  return (
    <>
      <JsonLd data={schemas} />
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 text-white py-20">
        <div className="container-custom">
          <div className="max-w-3xl">
            <nav className="text-sm mb-4">
              <ol className="flex items-center gap-2 text-primary-200">
                <li><Link href="/" className="hover:text-white">Home</Link></li>
                <li>/</li>
                <li className="text-white">Fernandina Beach, FL</li>
              </ol>
            </nav>
            <h1 className="heading-1 mb-6">Home Remodeling in Fernandina Beach, FL</h1>
            <p className="text-xl text-primary-100 mb-8">
              Coastal-smart home remodeling for Fernandina Beach and Amelia Island. We bring quality
              craftsmanship to Florida&apos;s beautiful barrier island properties.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#quote" className="btn-accent">Get a Free Quote</Link>
              <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="btn-outline-white">
                Call {BUSINESS_INFO.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="heading-2 text-gray-900 mb-6">Coastal Home Remodeling Specialists</h2>
              <p className="text-lg text-gray-600 mb-6">
                Fernandina Beach properties face unique challenges from salt air, humidity, and coastal weather.
                AAA Remodels specializes in renovations that look beautiful and stand up to Florida&apos;s coastal environment.
              </p>

              <h3 className="heading-3 text-gray-900 mb-6">Our Services in Fernandina Beach</h3>
              <div className="grid md:grid-cols-2 gap-4 mb-12">
                {SERVICES.map((service) => (
                  <Link key={service.id} href={service.slug}
                    className="p-6 bg-gray-50 rounded-xl border border-gray-100 hover:border-primary-200 hover:shadow-lg transition-all group">
                    <h4 className="font-bold text-gray-900 mb-2 group-hover:text-primary-600">{service.title}</h4>
                    <p className="text-gray-600 text-sm">{service.shortDescription}</p>
                  </Link>
                ))}
              </div>

              <h3 className="heading-3 text-gray-900 mb-6">Areas We Serve</h3>
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                {neighborhoods.map((area, index) => (
                  <div key={index} className="p-4 bg-white rounded-lg border border-gray-100">
                    <h4 className="font-semibold text-gray-900">{area.name}</h4>
                    <p className="text-sm text-gray-600">{area.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-1">
              <div id="quote" className="bg-white rounded-xl shadow-xl p-6 sticky top-24">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Get Your Free Quote</h3>
                <p className="text-gray-600 mb-6">Tell us about your Fernandina Beach remodeling project.</p>
                <ContactForm source="Fernandina Beach Location Page" compact />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner title="Ready for Your Coastal Renovation?" subtitle="Schedule a consultation for your Fernandina Beach home." />
    </>
  )
}