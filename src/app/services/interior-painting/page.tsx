import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import ContactForm from '@/components/ui/ContactForm'
import CTABanner from '@/components/sections/CTABanner'
import JsonLd from '@/components/seo/JsonLd'
import { generateServiceSchema, generateBreadcrumbSchema } from '@/lib/seo'
import { BUSINESS_INFO, LOCATIONS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Interior Painting Services Jacksonville FL | Professional Painters',
  description:
    'Professional interior painting services in Jacksonville, FL. Expert wall painting, ceiling painting, trim work, and cabinet painting. Quality finishes that last. Free estimates!',
  keywords: [
    'interior painting',
    'interior painters Jacksonville',
    'wall painting',
    'ceiling painting',
    'trim painting',
    'cabinet painting',
    'house painters near me',
    'interior painting contractors',
    'room painting services',
    'professional painters Jacksonville FL',
  ],
  alternates: {
    canonical: '/services/interior-painting',
  },
}

const features = [
  {
    title: 'Wall Painting',
    description:
      'Expert wall painting for any room. We prep surfaces properly for a smooth, lasting finish.',
  },
  {
    title: 'Ceiling Painting',
    description:
      'Specialized ceiling painting including high ceilings, textured ceilings, and popcorn removal.',
  },
  {
    title: 'Trim & Molding',
    description:
      'Precise trim, baseboard, crown molding, and door frame painting with clean lines.',
  },
  {
    title: 'Cabinet Painting',
    description:
      'Transform your kitchen or bathroom with professional cabinet painting and refinishing.',
  },
  {
    title: 'Accent Walls',
    description:
      'Create stunning focal points with accent walls, stripes, or decorative finishes.',
  },
  {
    title: 'Color Consultation',
    description:
      'Expert help selecting the perfect colors for your space and lighting conditions.',
  },
]

const galleryImages = [
  { src: '/images/interior-painting-staircase.jpg', alt: 'Interior staircase painting' },
  { src: '/images/interior-painting-high-ceiling.jpg', alt: 'High ceiling interior painting' },
  { src: '/images/interior-painting-open-concept.jpg', alt: 'Open concept interior painting' },
  { src: '/images/interior-painting-stairway.jpg', alt: 'Stairway interior painting' },
]

export default function InteriorPaintingPage() {
  const schemas = [
    generateServiceSchema({
      name: 'Interior Painting Services',
      description:
        'Professional interior painting services in Jacksonville, FL. Expert wall, ceiling, trim, and cabinet painting with quality materials and finishes.',
      url: `${BUSINESS_INFO.website}/services/interior-painting`,
    }),
    generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'Interior Painting', url: '/services/interior-painting' },
    ]),
  ]

  return (
    <>
      <JsonLd data={schemas} />

      {/* Hero Section */}
      <section className="relative text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/interior-painting-staircase.jpg"
            alt="Interior Painting Services Jacksonville"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/85 via-primary-900/70 to-primary-900/50" />
        </div>
        <div className="container-custom relative py-20">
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
                <li className="text-white">Interior Painting</li>
              </ol>
            </nav>
            <h1 className="heading-1 mb-6">
              Interior Painting Services in Jacksonville
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              Transform your home&apos;s interior with professional painting services.
              From single rooms to whole-home makeovers, we deliver flawless
              finishes that bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#quote" className="btn-accent">
                Get a Free Interior Painting Quote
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

      {/* Gallery Section */}
      <section className="py-12 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <div key={index} className="relative aspect-square rounded-lg overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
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
                Professional Interior Painters Near You
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                A fresh coat of paint can completely transform the look and feel
                of your home. At AAA Remodels, our skilled interior painters
                deliver beautiful results that enhance your living spaces and
                reflect your personal style.
              </p>
              <p className="text-gray-600 mb-8">
                We use premium paints and proven techniques to ensure a smooth,
                durable finish that stands the test of time. From proper surface
                preparation to meticulous clean-up, we handle every detail so you
                can enjoy your newly painted spaces worry-free.
              </p>

              {/* Features Grid */}
              <h3 className="heading-3 text-gray-900 mb-6">
                Our Interior Painting Services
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
                Our Interior Painting Process
              </h3>
              <div className="space-y-6 mb-12">
                {[
                  {
                    step: '1',
                    title: 'Free Consultation',
                    description:
                      'We assess your space, discuss colors and finishes, and provide a detailed written estimate.',
                  },
                  {
                    step: '2',
                    title: 'Surface Preparation',
                    description:
                      'We clean walls, fill holes, sand rough spots, and tape edges for clean lines.',
                  },
                  {
                    step: '3',
                    title: 'Furniture Protection',
                    description:
                      'All furniture and floors are carefully covered and protected from paint.',
                  },
                  {
                    step: '4',
                    title: 'Professional Application',
                    description:
                      'We apply primer where needed and two coats of quality paint for full coverage.',
                  },
                  {
                    step: '5',
                    title: 'Clean Up & Inspection',
                    description:
                      'We clean up completely and walk through with you to ensure satisfaction.',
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
                Interior Painting Service Areas
              </h3>
              <p className="text-gray-600 mb-4">
                We provide interior painting services throughout Northeast Florida:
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
                  Get Your Free Quote
                </h3>
                <p className="text-gray-600 mb-6">
                  Tell us about your interior painting project and we&apos;ll
                  provide a detailed estimate.
                </p>
                <ContactForm
                  source="Interior Painting Page"
                  defaultService="Interior Painting"
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready to Transform Your Interior?"
        subtitle="Schedule a free estimate and see what a fresh coat of paint can do."
      />
    </>
  )
}
