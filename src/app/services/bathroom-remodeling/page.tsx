import { Metadata } from 'next'
import Link from 'next/link'
import ContactForm from '@/components/ui/ContactForm'
import CTABanner from '@/components/sections/CTABanner'
import JsonLd from '@/components/seo/JsonLd'
import { generateServiceSchema, generateBreadcrumbSchema } from '@/lib/seo'
import { BUSINESS_INFO, LOCATIONS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Bathroom Remodeling Contractors Jacksonville FL | Shower Remodel',
  description:
    'Expert bathroom remodeling in Jacksonville, FL. Walk-in showers, tub-to-shower conversions, vanities & complete bathroom renovations. Licensed contractors. Free estimates!',
  keywords: [
    'bathroom remodeling',
    'bathroom remodel',
    'bathroom renovation',
    'bathroom remodel contractors',
    'bathroom remodel near me',
    'bathroom remodel cost',
    'small bathroom remodel',
    'shower remodel',
    'walk-in shower contractors near me',
    'bathroom renovation contractor',
  ],
  alternates: {
    canonical: '/services/bathroom-remodeling',
  },
}

const features = [
  {
    title: 'Walk-In Shower Installation',
    description:
      'Modern, accessible walk-in showers with custom tile, glass enclosures, and luxury fixtures.',
  },
  {
    title: 'Tub-to-Shower Conversion',
    description:
      'Transform your outdated tub into a beautiful, functional walk-in shower.',
  },
  {
    title: 'Custom Vanities',
    description:
      'Single or double vanities with quality countertops and stylish storage solutions.',
  },
  {
    title: 'Tile & Flooring',
    description:
      'Ceramic, porcelain, natural stone, and luxury vinyl options for walls and floors.',
  },
  {
    title: 'Plumbing Upgrades',
    description:
      'New fixtures, water-efficient toilets, and complete plumbing updates.',
  },
  {
    title: 'Accessibility Features',
    description:
      'Grab bars, barrier-free showers, and ADA-compliant modifications.',
  },
]

export default function BathroomRemodelingPage() {
  const schemas = [
    generateServiceSchema({
      name: 'Bathroom Remodeling',
      description:
        'Professional bathroom remodeling and renovation services in Jacksonville, FL. Walk-in showers, vanities, tile work, and complete bathroom transformations.',
      url: `${BUSINESS_INFO.website}/services/bathroom-remodeling`,
    }),
    generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'Bathroom Remodeling', url: '/services/bathroom-remodeling' },
    ]),
  ]

  return (
    <>
      <JsonLd data={schemas} />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 text-white py-20">
        <div className="container-custom">
          <div className="max-w-3xl">
            <nav className="text-sm mb-4">
              <ol className="flex items-center gap-2 text-primary-200">
                <li>
                  <Link href="/" className="hover:text-white">
                    Home
                  </Link>
                </li>
                <li>/</li>
                <li>
                  <Link href="/services" className="hover:text-white">
                    Services
                  </Link>
                </li>
                <li>/</li>
                <li className="text-white">Bathroom Remodeling</li>
              </ol>
            </nav>
            <h1 className="heading-1 mb-6">
              Bathroom Remodeling Contractors in Jacksonville
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              Create your dream spa-like bathroom retreat. From simple updates
              to complete renovations, our experienced contractors deliver
              beautiful, functional bathrooms.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#quote" className="btn-accent">
                Get a Spa-Like Bathroom Consultation
              </Link>
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="btn-outline-white"
              >
                Call {BUSINESS_INFO.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Content */}
            <div className="lg:col-span-2">
              <h2 className="heading-2 text-gray-900 mb-6">
                Professional Bathroom Remodel Near You
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Your bathroom should be a sanctuary - a place to start your day
                refreshed and unwind in the evening. AAA Remodels specializes in
                transforming outdated bathrooms into beautiful, functional
                spaces you&apos;ll love.
              </p>
              <p className="text-gray-600 mb-8">
                Whether you need a small bathroom remodel, a master bath
                renovation, or want to convert your tub to a modern walk-in
                shower, our skilled contractors handle every aspect of the
                project with professionalism and attention to detail.
              </p>

              {/* Features Grid */}
              <h3 className="heading-3 text-gray-900 mb-6">
                Our Bathroom Remodeling Services
              </h3>
              <div className="grid md:grid-cols-2 gap-6 mb-12">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="p-6 bg-gray-50 rounded-xl border border-gray-100"
                  >
                    <h4 className="font-bold text-gray-900 mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                ))}
              </div>

              {/* Popular Projects */}
              <h3 className="heading-3 text-gray-900 mb-6">
                Popular Bathroom Remodeling Projects
              </h3>
              <div className="space-y-4 mb-12">
                <div className="p-6 bg-primary-50 rounded-xl">
                  <h4 className="font-bold text-gray-900 mb-2">
                    Master Bathroom Renovation
                  </h4>
                  <p className="text-gray-600">
                    Complete transformation including walk-in shower, double
                    vanity, new flooring, and updated fixtures. Create your
                    personal spa retreat.
                  </p>
                </div>
                <div className="p-6 bg-primary-50 rounded-xl">
                  <h4 className="font-bold text-gray-900 mb-2">
                    Small Bathroom Remodel
                  </h4>
                  <p className="text-gray-600">
                    Maximize space and functionality in smaller bathrooms with
                    smart storage solutions, updated fixtures, and stylish
                    finishes.
                  </p>
                </div>
                <div className="p-6 bg-primary-50 rounded-xl">
                  <h4 className="font-bold text-gray-900 mb-2">
                    Walk-In Shower Conversion
                  </h4>
                  <p className="text-gray-600">
                    Replace your old tub with a modern, accessible walk-in
                    shower featuring custom tile, glass doors, and luxury
                    showerheads.
                  </p>
                </div>
              </div>

              {/* Service Areas */}
              <h3 className="heading-3 text-gray-900 mb-4">
                Bathroom Remodeling Service Areas
              </h3>
              <p className="text-gray-600 mb-4">
                We provide bathroom remodeling services throughout Northeast
                Florida:
              </p>
              <div className="flex flex-wrap gap-2">
                {LOCATIONS.map((location) => (
                  <Link
                    key={location.id}
                    href={location.slug}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full hover:bg-primary-100 hover:text-primary-700 transition-colors"
                  >
                    {location.title}
                  </Link>
                ))}
              </div>
            </div>

            {/* Sidebar Form */}
            <div className="lg:col-span-1">
              <div
                id="quote"
                className="bg-white rounded-xl shadow-xl p-6 sticky top-24"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Get Your Free Bathroom Quote
                </h3>
                <p className="text-gray-600 mb-6">
                  Tell us about your bathroom project and we&apos;ll provide a
                  detailed estimate.
                </p>
                <ContactForm
                  source="Bathroom Remodeling Page"
                  defaultService="Bathroom Remodeling"
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready for Your Dream Bathroom?"
        subtitle="Schedule a free consultation and get a detailed quote for your bathroom remodel."
      />
    </>
  )
}
