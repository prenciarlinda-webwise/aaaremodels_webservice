import { Metadata } from 'next'
import Link from 'next/link'
import ContactForm from '@/components/ui/ContactForm'
import CTABanner from '@/components/sections/CTABanner'
import JsonLd from '@/components/seo/JsonLd'
import { generateServiceSchema, generateBreadcrumbSchema } from '@/lib/seo'
import { BUSINESS_INFO, LOCATIONS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Home Renovation & Remodeling Jacksonville FL | Whole Home Remodel',
  description:
    'Complete home renovation services in Jacksonville, FL. Whole house remodeling, interior updates, and custom home renovations. Transform your entire home with AAA Remodels.',
  keywords: [
    'home remodeling',
    'home renovation',
    'residential remodels',
    'home remodeling companies',
    'home remodeling services',
    'home remodel near me',
    'custom home renovation',
    'house update',
    'full home renovation company',
    'interior home remodeling',
  ],
  alternates: {
    canonical: '/services/home-renovation',
  },
}

const features = [
  {
    title: 'Open Floor Plan Conversions',
    description:
      'Remove walls and create modern, open living spaces that bring your family together.',
  },
  {
    title: 'Room Additions',
    description:
      'Expand your living space with seamlessly integrated additions that match your home.',
  },
  {
    title: 'Interior Renovations',
    description:
      'Update flooring, paint, trim, doors, and fixtures throughout your entire home.',
  },
  {
    title: 'Structural Modifications',
    description:
      'Safe, code-compliant structural changes to reimagine your home\'s layout.',
  },
  {
    title: 'Electrical & Plumbing Updates',
    description:
      'Modernize your home\'s systems for safety, efficiency, and convenience.',
  },
  {
    title: 'Custom Built-Ins',
    description:
      'Entertainment centers, bookshelves, and storage solutions tailored to your space.',
  },
]

export default function HomeRenovationPage() {
  const schemas = [
    generateServiceSchema({
      name: 'Home Renovation',
      description:
        'Professional whole home renovation and remodeling services in Jacksonville, FL. Complete home transformations, room additions, and interior renovations.',
      url: `${BUSINESS_INFO.website}/services/home-renovation`,
    }),
    generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'Home Renovation', url: '/services/home-renovation' },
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
                <li className="text-white">Home Renovation</li>
              </ol>
            </nav>
            <h1 className="heading-1 mb-6">
              Whole Home Renovation Services in Jacksonville
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              Transform your entire home from top to bottom. Our comprehensive
              renovation services bring new life to every room, creating the
              home you&apos;ve always dreamed of.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#quote" className="btn-accent">
                Get a Total Home Transformation Estimate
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
                Complete Home Remodeling Services
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Sometimes a single room renovation isn&apos;t enough. When your
                home needs a complete refresh, AAA Remodels delivers
                comprehensive whole-home renovations that transform dated houses
                into modern, functional living spaces.
              </p>
              <p className="text-gray-600 mb-8">
                From opening up floor plans to updating every surface and
                system, we coordinate all aspects of your renovation project.
                Our experienced team manages the entire process, ensuring
                quality workmanship and timely completion.
              </p>

              {/* Features Grid */}
              <h3 className="heading-3 text-gray-900 mb-6">
                Our Home Renovation Services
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

              {/* Project Types */}
              <h3 className="heading-3 text-gray-900 mb-6">
                Types of Home Renovation Projects
              </h3>
              <div className="space-y-4 mb-12">
                <div className="p-6 bg-primary-50 rounded-xl">
                  <h4 className="font-bold text-gray-900 mb-2">
                    Full Home Renovation
                  </h4>
                  <p className="text-gray-600">
                    Complete transformation of your entire home including
                    kitchens, bathrooms, living areas, and bedrooms. Perfect for
                    older homes needing a modern update.
                  </p>
                </div>
                <div className="p-6 bg-primary-50 rounded-xl">
                  <h4 className="font-bold text-gray-900 mb-2">
                    Historic Home Restoration
                  </h4>
                  <p className="text-gray-600">
                    Preserve the charm of Jacksonville&apos;s historic homes
                    while updating systems and amenities for modern living.
                    Expertise in Riverside, Avondale, and San Marco properties.
                  </p>
                </div>
                <div className="p-6 bg-primary-50 rounded-xl">
                  <h4 className="font-bold text-gray-900 mb-2">
                    Investment Property Renovation
                  </h4>
                  <p className="text-gray-600">
                    Cost-effective renovations that maximize ROI for rental
                    properties or homes you&apos;re preparing to sell.
                  </p>
                </div>
              </div>

              {/* Service Areas */}
              <h3 className="heading-3 text-gray-900 mb-4">
                Home Renovation Service Areas
              </h3>
              <p className="text-gray-600 mb-4">
                We provide home renovation services throughout Northeast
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
                  Get Your Free Home Renovation Quote
                </h3>
                <p className="text-gray-600 mb-6">
                  Tell us about your vision and we&apos;ll provide a
                  comprehensive estimate.
                </p>
                <ContactForm
                  source="Home Renovation Page"
                  defaultService="Whole Home Renovation"
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready to Transform Your Entire Home?"
        subtitle="Schedule a free consultation to discuss your whole home renovation project."
      />
    </>
  )
}
