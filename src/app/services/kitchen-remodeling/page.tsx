import { Metadata } from 'next'
import Link from 'next/link'
import ContactForm from '@/components/ui/ContactForm'
import CTABanner from '@/components/sections/CTABanner'
import JsonLd from '@/components/seo/JsonLd'
import { generateServiceSchema, generateBreadcrumbSchema } from '@/lib/seo'
import { BUSINESS_INFO, LOCATIONS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Kitchen Remodeling Services Jacksonville FL | Kitchen Renovation',
  description:
    'Transform your kitchen with AAA Remodels. Expert kitchen remodeling services in Jacksonville, FL. Custom cabinets, countertops, flooring & more. Get a free design consultation today!',
  keywords: [
    'kitchen remodeling',
    'kitchen remodel',
    'kitchen renovation',
    'kitchen remodel near me',
    'kitchen remodeling services',
    'kitchen remodel cost',
    'kitchen design ideas',
    'kitchen remodeling company',
    'kitchen remodelers Jacksonville',
    'custom kitchen cabinets',
  ],
  alternates: {
    canonical: '/services/kitchen-remodeling',
  },
}

const features = [
  {
    title: 'Custom Cabinet Design',
    description:
      'Beautiful, functional cabinetry designed to maximize storage and complement your style.',
  },
  {
    title: 'Premium Countertops',
    description:
      'Granite, quartz, marble, and solid surface options to fit your budget and aesthetic.',
  },
  {
    title: 'Modern Flooring',
    description:
      'Durable, stylish flooring options including tile, hardwood, and luxury vinyl.',
  },
  {
    title: 'Professional Lighting',
    description:
      'Task, ambient, and accent lighting to create the perfect atmosphere.',
  },
  {
    title: 'Plumbing & Fixtures',
    description:
      'Quality sinks, faucets, and appliance connections installed to code.',
  },
  {
    title: 'Complete Project Management',
    description:
      'We handle permits, scheduling, and coordination so you can relax.',
  },
]

export default function KitchenRemodelingPage() {
  const schemas = [
    generateServiceSchema({
      name: 'Kitchen Remodeling',
      description:
        'Professional kitchen remodeling and renovation services in Jacksonville, FL. Custom cabinets, countertops, flooring, and complete kitchen transformations.',
      url: `${BUSINESS_INFO.website}/services/kitchen-remodeling`,
    }),
    generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'Kitchen Remodeling', url: '/services/kitchen-remodeling' },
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
                <li className="text-white">Kitchen Remodeling</li>
              </ol>
            </nav>
            <h1 className="heading-1 mb-6">
              Kitchen Remodeling Services in Jacksonville
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              Transform your kitchen into the heart of your home. From minor
              updates to complete renovations, AAA Remodels delivers stunning
              results that exceed expectations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#quote" className="btn-accent">
                Get a Kitchen Design Quote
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
                Expert Kitchen Remodeling Near You
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Your kitchen is more than just a place to cook - it&apos;s where
                family gathers, memories are made, and the day begins. At AAA
                Remodels, we understand the importance of creating a kitchen
                that&apos;s both beautiful and functional.
              </p>
              <p className="text-gray-600 mb-8">
                Whether you&apos;re looking to update dated cabinets, install
                stunning new countertops, or completely reimagine your kitchen
                layout, our experienced team delivers exceptional results. We
                work with you every step of the way, from initial design
                concepts to the final finishing touches.
              </p>

              {/* Features Grid */}
              <h3 className="heading-3 text-gray-900 mb-6">
                Our Kitchen Remodeling Services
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

              {/* Process */}
              <h3 className="heading-3 text-gray-900 mb-6">
                Our Kitchen Remodel Process
              </h3>
              <div className="space-y-6 mb-12">
                {[
                  {
                    step: '1',
                    title: 'Free Consultation',
                    description:
                      'We visit your home to understand your vision, assess the space, and discuss your budget.',
                  },
                  {
                    step: '2',
                    title: 'Design & Planning',
                    description:
                      'Our designers create a custom plan with 3D renderings so you can see your new kitchen before we start.',
                  },
                  {
                    step: '3',
                    title: 'Material Selection',
                    description:
                      'Choose from our curated selection of cabinets, countertops, fixtures, and finishes.',
                  },
                  {
                    step: '4',
                    title: 'Professional Installation',
                    description:
                      'Our skilled craftsmen bring your design to life with meticulous attention to detail.',
                  },
                  {
                    step: '5',
                    title: 'Final Walkthrough',
                    description:
                      'We ensure every detail meets your expectations before considering the project complete.',
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{item.title}</h4>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Service Areas */}
              <h3 className="heading-3 text-gray-900 mb-4">
                Kitchen Remodeling Service Areas
              </h3>
              <p className="text-gray-600 mb-4">
                We provide kitchen remodeling services throughout Northeast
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
                  Get Your Free Kitchen Quote
                </h3>
                <p className="text-gray-600 mb-6">
                  Tell us about your project and we&apos;ll provide a detailed
                  estimate.
                </p>
                <ContactForm
                  source="Kitchen Remodeling Page"
                  defaultService="Kitchen Remodeling"
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready to Start Your Kitchen Remodel?"
        subtitle="Schedule a free in-home consultation and get a detailed quote for your project."
      />
    </>
  )
}
