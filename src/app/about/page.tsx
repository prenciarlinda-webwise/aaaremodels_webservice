import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import CTABanner from '@/components/sections/CTABanner'
import JsonLd from '@/components/seo/JsonLd'
import { generateBreadcrumbSchema } from '@/lib/seo'
import { BUSINESS_INFO } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'About AAA Remodels | Jacksonville Home Remodeling Company',
  description:
    'Learn about AAA Remodels LLC, Jacksonville\'s trusted home remodeling contractor. Our story, values, and commitment to quality craftsmanship. Licensed, insured, and dedicated to your satisfaction.',
  alternates: {
    canonical: '/about',
  },
}

const values = [
  {
    title: 'Quality Craftsmanship',
    description:
      'We take pride in our work and never cut corners. Every detail matters.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    title: 'Honest Communication',
    description:
      'Transparent pricing, realistic timelines, and regular project updates.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    title: 'Customer First',
    description:
      'Your satisfaction is our top priority. We\'re not done until you\'re happy.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    title: 'Local Expertise',
    description:
      'Jacksonville natives who understand Florida homes and building codes.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
]

export default function AboutPage() {
  const schemas = [
    generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'About', url: '/about' },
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
                <li className="text-white">About Us</li>
              </ol>
            </nav>
            <h1 className="heading-1 mb-6">About AAA Remodels</h1>
            <p className="text-xl text-primary-100">
              Jacksonville&apos;s trusted home remodeling partner, dedicated to
              transforming houses into dream homes since day one.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-2 text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 mb-4">
                AAA Remodels was founded with a simple mission: to provide
                Jacksonville homeowners with exceptional remodeling services
                delivered with integrity and craftsmanship.
              </p>
              <p className="text-gray-600 mb-4">
                As a locally owned and operated company, we understand the
                unique needs of Northeast Florida homes. From the humidity
                challenges of coastal properties to the character of historic
                Riverside homes, we bring knowledge and expertise to every
                project.
              </p>
              <p className="text-gray-600 mb-6">
                We believe that a home renovation should be an exciting
                experience, not a stressful one. That&apos;s why we focus on
                clear communication, honest pricing, and delivering results that
                exceed expectations.
              </p>
              <div className="flex flex-wrap gap-6">
                <div>
                  <div className="text-3xl font-bold text-primary-600">35+</div>
                  <div className="text-gray-600">Mile Service Area</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-600">100%</div>
                  <div className="text-gray-600">Customer Focus</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-600">5-Star</div>
                  <div className="text-gray-600">Quality Work</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl aspect-square flex items-center justify-center p-8">
              <Image
                src="/images/aaaremodelslogo.png"
                alt="AAA Remodels"
                width={400}
                height={400}
                className="max-w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="heading-2 text-gray-900 mb-4">Our Values</h2>
            <p className="text-lg text-gray-600">
              These principles guide everything we do, from the first phone call
              to the final walkthrough.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 text-center shadow-sm"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 mx-auto mb-4">
                  {value.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* License & Insurance */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="bg-primary-50 rounded-2xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="heading-2 text-gray-900 mb-4">
                  Licensed & Insured
                </h2>
                <p className="text-gray-600 mb-6">
                  AAA Remodels is fully licensed and insured, giving you peace
                  of mind throughout your renovation project. We carry
                  comprehensive liability insurance and workers&apos;
                  compensation coverage.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <svg
                      className="w-5 h-5 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>Florida State Licensed Contractor</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg
                      className="w-5 h-5 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>General Liability Insurance</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg
                      className="w-5 h-5 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>Workers&apos; Compensation Coverage</span>
                  </li>
                </ul>
              </div>
              <div className="text-center">
                <div className="inline-block bg-white rounded-xl p-8 shadow-lg">
                  <svg
                    className="w-24 h-24 text-primary-600 mx-auto mb-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  <div className="text-xl font-bold text-gray-900">
                    Fully Protected
                  </div>
                  <div className="text-gray-600">You&apos;re in safe hands</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="heading-2 text-gray-900 mb-4">Get In Touch</h2>
            <p className="text-lg text-gray-600 mb-8">
              Ready to discuss your project? We&apos;d love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="btn-primary text-lg"
              >
                Call {BUSINESS_INFO.phone}
              </a>
              <Link href="/contact" className="btn-secondary text-lg">
                Request a Quote
              </Link>
            </div>
            <p className="text-gray-500">
              {BUSINESS_INFO.address.full}
              <br />
              {BUSINESS_INFO.hours.display}
            </p>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
