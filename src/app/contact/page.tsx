import { Metadata } from 'next'
import Link from 'next/link'
import ContactForm from '@/components/ui/ContactForm'
import JsonLd from '@/components/seo/JsonLd'
import { generateBreadcrumbSchema } from '@/lib/seo'
import { BUSINESS_INFO } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Contact Us | Get a Free Quote | AAA Remodels Jacksonville',
  description:
    'Contact AAA Remodels for a free home remodeling estimate in Jacksonville, FL. Call (904) 258-1619 or fill out our form. Kitchen, bathroom, and whole home renovations.',
  alternates: {
    canonical: '/contact',
  },
}

export default function ContactPage() {
  const schemas = [
    generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Contact', url: '/contact' },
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
                <li className="text-white">Contact</li>
              </ol>
            </nav>
            <h1 className="heading-1 mb-6">Contact Us</h1>
            <p className="text-xl text-primary-100">
              Ready to start your remodeling project? Get in touch for a free,
              no-obligation estimate. We respond to all inquiries within 24
              hours.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="heading-3 text-gray-900 mb-2">
                  Request a Free Estimate
                </h2>
                <p className="text-gray-600 mb-8">
                  Fill out the form below and we&apos;ll get back to you within
                  24 hours with a detailed estimate for your project.
                </p>
                <ContactForm source="Contact Page" />
              </div>
            </div>

            {/* Contact Info Sidebar */}
            <div className="lg:col-span-1">
              <div className="space-y-6">
                {/* Phone */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600 flex-shrink-0">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">Call Us</h3>
                      <a
                        href={`tel:${BUSINESS_INFO.phoneRaw}`}
                        className="text-lg text-primary-600 hover:text-primary-800 font-semibold"
                      >
                        {BUSINESS_INFO.phone}
                      </a>
                      <p className="text-sm text-gray-500 mt-1">
                        Mon-Sat, 8am-5pm
                      </p>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600 flex-shrink-0">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">Email Us</h3>
                      <a
                        href={`mailto:${BUSINESS_INFO.email}`}
                        className="text-primary-600 hover:text-primary-800 break-all"
                      >
                        {BUSINESS_INFO.email}
                      </a>
                      <p className="text-sm text-gray-500 mt-1">
                        We respond within 24 hours
                      </p>
                    </div>
                  </div>
                </div>

                {/* Address */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600 flex-shrink-0">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">Location</h3>
                      <p className="text-gray-600">
                        {BUSINESS_INFO.address.street}
                        <br />
                        {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state}{' '}
                        {BUSINESS_INFO.address.zip}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        Serving 35+ miles radius
                      </p>
                    </div>
                  </div>
                </div>

                {/* Hours */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600 flex-shrink-0">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">
                        Business Hours
                      </h3>
                      <div className="text-gray-600 space-y-1">
                        <p>
                          <span className="font-medium">Mon-Fri:</span>{' '}
                          {BUSINESS_INFO.hours.weekdays}
                        </p>
                        <p>
                          <span className="font-medium">Saturday:</span>{' '}
                          {BUSINESS_INFO.hours.saturday}
                        </p>
                        <p>
                          <span className="font-medium">Sunday:</span>{' '}
                          {BUSINESS_INFO.hours.sunday}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Response */}
                <div className="bg-primary-600 rounded-xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Need Immediate Help?</h3>
                  <p className="text-primary-100 mb-4">
                    Call us now for a quick consultation about your project.
                  </p>
                  <a
                    href={`tel:${BUSINESS_INFO.phoneRaw}`}
                    className="btn-accent w-full text-center"
                  >
                    Call {BUSINESS_INFO.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-gray-100 py-12">
        <div className="container-custom">
          <div className="text-center mb-8">
            <h2 className="heading-2 text-gray-900 mb-2">Our Service Area</h2>
            <p className="text-gray-600">Proudly serving Jacksonville and surrounding areas within a 35-mile radius</p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d220563.29769498475!2d-81.8458531611328!3d30.33217210000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88e5b716f1ceafeb%3A0xc4cd7d3896fcc7e2!2sJacksonville%2C%20FL!5e0!3m2!1sen!2sus!4v1703270000000!5m2!1sen!2sus"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="AAA Remodels Service Area - Jacksonville, FL"
              className="w-full"
            />
          </div>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <p className="font-semibold text-gray-900">Jacksonville</p>
              <p className="text-sm text-gray-500">Duval County</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <p className="font-semibold text-gray-900">St. Augustine</p>
              <p className="text-sm text-gray-500">St. Johns County</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <p className="font-semibold text-gray-900">Orange Park</p>
              <p className="text-sm text-gray-500">Clay County</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <p className="font-semibold text-gray-900">Fernandina Beach</p>
              <p className="text-sm text-gray-500">Nassau County</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
