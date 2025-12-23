import { Metadata } from 'next'
import Link from 'next/link'
import ContactForm from '@/components/ui/ContactForm'
import CTABanner from '@/components/sections/CTABanner'
import JsonLd from '@/components/seo/JsonLd'
import { generateBreadcrumbSchema, generateLocalBusinessSchema } from '@/lib/seo'
import { BUSINESS_INFO, SERVICES } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Home Remodeling Jacksonville FL | Kitchen & Bathroom Renovation',
  description:
    'AAA Remodels provides professional home remodeling services in Jacksonville, FL. Kitchen renovation, bathroom remodeling, and whole home updates. Serving Jacksonville Beach, Mandarin, Riverside & all Duval County. Call (904) 258-1619!',
  alternates: {
    canonical: '/home-remodeling-jacksonville-fl',
  },
}

const neighborhoods = [
  { name: 'Jacksonville Beach', description: 'Coastal living updates and salt-air resistant materials for beachside homes.' },
  { name: 'Atlantic Beach', description: 'Modern renovations that complement the relaxed beach community lifestyle.' },
  { name: 'Mandarin', description: 'Upscale renovations for Mandarin\'s beautiful suburban homes.' },
  { name: 'Riverside', description: 'Historic home renovations preserving Riverside\'s architectural character.' },
  { name: 'San Marco', description: 'Thoughtful updates that honor San Marco\'s historic charm.' },
  { name: 'Southside', description: 'Modern updates for Southside homes, condos, and townhouses.' },
]

export default function JacksonvillePage() {
  const schemas = [
    generateLocalBusinessSchema(),
    generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Jacksonville, FL', url: '/home-remodeling-jacksonville-fl' },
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
                <li className="text-white">Jacksonville, FL</li>
              </ol>
            </nav>
            <h1 className="heading-1 mb-6">Home Remodeling in Jacksonville, FL</h1>
            <p className="text-xl text-primary-100 mb-8">
              Jacksonville&apos;s trusted home remodeling contractor. From the beaches to Mandarin,
              Riverside to Southside, we bring quality craftsmanship to every neighborhood.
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
              <h2 className="heading-2 text-gray-900 mb-6">Jacksonville&apos;s Premier Remodeling Contractor</h2>
              <p className="text-lg text-gray-600 mb-6">
                As a locally owned Jacksonville remodeling company, AAA Remodels understands the unique needs
                of Northeast Florida homeowners. From humidity-resistant materials to designs that maximize
                natural light, we build for life in the River City.
              </p>

              <h3 className="heading-3 text-gray-900 mb-6">Our Services in Jacksonville</h3>
              <div className="grid md:grid-cols-2 gap-4 mb-12">
                {SERVICES.map((service) => (
                  <Link key={service.id} href={service.slug}
                    className="p-6 bg-gray-50 rounded-xl border border-gray-100 hover:border-primary-200 hover:shadow-lg transition-all group">
                    <h4 className="font-bold text-gray-900 mb-2 group-hover:text-primary-600">{service.title}</h4>
                    <p className="text-gray-600 text-sm">{service.shortDescription}</p>
                  </Link>
                ))}
              </div>

              <h3 className="heading-3 text-gray-900 mb-6">Jacksonville Neighborhoods We Serve</h3>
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
                <p className="text-gray-600 mb-6">Tell us about your Jacksonville remodeling project.</p>
                <ContactForm source="Jacksonville Location Page" compact />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner title="Ready to Remodel Your Jacksonville Home?" subtitle="Schedule a free consultation today." />
    </>
  )
}