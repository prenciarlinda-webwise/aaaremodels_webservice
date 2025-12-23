import { Metadata } from 'next'
import Link from 'next/link'
import ContactForm from '@/components/ui/ContactForm'
import CTABanner from '@/components/sections/CTABanner'
import JsonLd from '@/components/seo/JsonLd'
import { generateBreadcrumbSchema, generateLocalBusinessSchema } from '@/lib/seo'
import { BUSINESS_INFO, SERVICES } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Home Remodeling Orange Park FL | Kitchen & Bathroom Renovation',
  description:
    'Professional home remodeling in Orange Park, FL. Kitchen renovation, bathroom remodeling, and home improvement in Clay County. Serving Fleming Island, Middleburg & Oakleaf.',
  alternates: {
    canonical: '/home-remodeling-orange-park-fl',
  },
}

const neighborhoods = [
  { name: 'Orange Park', description: 'Quality renovations for Orange Park\'s established neighborhoods.' },
  { name: 'Fleming Island', description: 'Modern updates for Fleming Island\'s family-friendly communities.' },
  { name: 'Middleburg', description: 'Practical, durable renovations for Middleburg homes.' },
  { name: 'Oakleaf', description: 'Contemporary renovations for Oakleaf Plantation and surrounding areas.' },
  { name: 'Green Cove Springs', description: 'Charming updates that honor Green Cove Springs\' character.' },
]

export default function OrangeParkPage() {
  const schemas = [
    generateLocalBusinessSchema(),
    generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Orange Park, FL', url: '/home-remodeling-orange-park-fl' },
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
                <li className="text-white">Orange Park, FL</li>
              </ol>
            </nav>
            <h1 className="heading-1 mb-6">Home Remodeling in Orange Park, FL</h1>
            <p className="text-xl text-primary-100 mb-8">
              Quality home remodeling for Clay County families. From Orange Park to Fleming Island,
              Oakleaf to Middleburg, we help homeowners create the spaces they&apos;ve always wanted.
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
              <h2 className="heading-2 text-gray-900 mb-6">Trusted Home Improvement in Clay County</h2>
              <p className="text-lg text-gray-600 mb-6">
                Clay County homeowners value quality, reliability, and fair pricing. AAA Remodels delivers
                all three with every project. We understand the needs of growing families.
              </p>

              <h3 className="heading-3 text-gray-900 mb-6">Our Services in Clay County</h3>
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
                <p className="text-gray-600 mb-6">Tell us about your Clay County remodeling project.</p>
                <ContactForm source="Orange Park Location Page" compact />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner title="Ready to Upgrade Your Orange Park Home?" subtitle="Schedule a free consultation today." />
    </>
  )
}