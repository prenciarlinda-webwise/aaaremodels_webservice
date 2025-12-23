import { Metadata } from 'next'
import Link from 'next/link'
import ContactForm from '@/components/ui/ContactForm'
import CTABanner from '@/components/sections/CTABanner'
import JsonLd from '@/components/seo/JsonLd'
import { generateBreadcrumbSchema, generateLocalBusinessSchema } from '@/lib/seo'
import { BUSINESS_INFO, SERVICES } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Home Remodeling St. Augustine FL | Kitchen & Bath Renovation',
  description:
    'Expert home remodeling in St. Augustine, FL. Kitchen renovation, bathroom remodeling, and historic home updates. Serving St. Augustine Beach, Nocatee & World Golf Village.',
  alternates: {
    canonical: '/home-remodeling-st-augustine-fl',
  },
}

const neighborhoods = [
  { name: 'St. Augustine Beach', description: 'Coastal renovations for beachside properties and vacation homes.' },
  { name: 'Historic Downtown', description: 'Sensitive renovations preserving the charm of America\'s oldest city.' },
  { name: 'Nocatee', description: 'Modern updates for Nocatee\'s master-planned community homes.' },
  { name: 'World Golf Village', description: 'Upscale updates for World Golf Village properties.' },
]

export default function StAugustinePage() {
  const schemas = [
    generateLocalBusinessSchema(),
    generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'St. Augustine, FL', url: '/home-remodeling-st-augustine-fl' },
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
                <li className="text-white">St. Augustine, FL</li>
              </ol>
            </nav>
            <h1 className="heading-1 mb-6">Home Remodeling in St. Augustine, FL</h1>
            <p className="text-xl text-primary-100 mb-8">
              Quality home remodeling in America&apos;s oldest city. From historic downtown properties
              to modern beach homes, we bring expert craftsmanship to St. Augustine.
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
              <h2 className="heading-2 text-gray-900 mb-6">St. Augustine Home Remodeling Experts</h2>
              <p className="text-lg text-gray-600 mb-6">
                St. Augustine offers a unique blend of historic charm and modern coastal living. AAA Remodels
                understands the special requirements of renovating in this historic city.
              </p>

              <h3 className="heading-3 text-gray-900 mb-6">Our Services in St. Augustine</h3>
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
                <p className="text-gray-600 mb-6">Tell us about your St. Augustine remodeling project.</p>
                <ContactForm source="St. Augustine Location Page" compact />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner title="Ready to Transform Your St. Augustine Home?" subtitle="Schedule a consultation today." />
    </>
  )
}