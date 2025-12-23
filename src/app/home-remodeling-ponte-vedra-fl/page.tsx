import { Metadata } from 'next'
import Link from 'next/link'
import ContactForm from '@/components/ui/ContactForm'
import CTABanner from '@/components/sections/CTABanner'
import JsonLd from '@/components/seo/JsonLd'
import { generateBreadcrumbSchema, generateLocalBusinessSchema } from '@/lib/seo'
import { BUSINESS_INFO, SERVICES } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Home Remodeling Ponte Vedra FL | Luxury Kitchen & Bath Renovation',
  description:
    'Premium home remodeling in Ponte Vedra, FL. Luxury kitchen renovation, spa-like bathroom remodeling, and high-end home updates. Serving Ponte Vedra Beach, Nocatee & St. Johns.',
  alternates: {
    canonical: '/home-remodeling-ponte-vedra-fl',
  },
}

const neighborhoods = [
  { name: 'Ponte Vedra Beach', description: 'Luxury renovations for oceanfront and golf course properties.' },
  { name: 'Nocatee', description: 'Modern updates for Nocatee\'s master-planned community homes.' },
  { name: 'St. Johns', description: 'Quality renovations for St. Johns\' growing residential areas.' },
  { name: 'Fruit Cove', description: 'Family-friendly renovations for Fruit Cove homes.' },
]

export default function PonteVedraPage() {
  const schemas = [
    generateLocalBusinessSchema(),
    generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Ponte Vedra, FL', url: '/home-remodeling-ponte-vedra-fl' },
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
                <li className="text-white">Ponte Vedra, FL</li>
              </ol>
            </nav>
            <h1 className="heading-1 mb-6">Luxury Home Remodeling in Ponte Vedra, FL</h1>
            <p className="text-xl text-primary-100 mb-8">
              Premium home remodeling for Ponte Vedra&apos;s most distinguished properties. From oceanfront
              estates to prestigious golf course communities, we deliver luxury craftsmanship.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#quote" className="btn-accent">Get a Luxury Quote</Link>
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
              <h2 className="heading-2 text-gray-900 mb-6">Premium Remodeling for Ponte Vedra Homes</h2>
              <p className="text-lg text-gray-600 mb-6">
                Ponte Vedra is home to some of Northeast Florida&apos;s finest properties. AAA Remodels
                delivers the premium craftsmanship and attention to detail that Ponte Vedra homeowners expect.
              </p>

              <h3 className="heading-3 text-gray-900 mb-6">Our Services in Ponte Vedra</h3>
              <div className="grid md:grid-cols-2 gap-4 mb-12">
                {SERVICES.map((service) => (
                  <Link key={service.id} href={service.slug}
                    className="p-6 bg-gray-50 rounded-xl border border-gray-100 hover:border-primary-200 hover:shadow-lg transition-all group">
                    <h4 className="font-bold text-gray-900 mb-2 group-hover:text-primary-600">{service.title}</h4>
                    <p className="text-gray-600 text-sm">{service.shortDescription}</p>
                  </Link>
                ))}
              </div>

              <h3 className="heading-3 text-gray-900 mb-6">Communities We Serve</h3>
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
                <p className="text-gray-600 mb-6">Tell us about your Ponte Vedra remodeling project.</p>
                <ContactForm source="Ponte Vedra Location Page" compact />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner title="Ready for a Luxury Renovation?" subtitle="Schedule a consultation for your Ponte Vedra home." />
    </>
  )
}