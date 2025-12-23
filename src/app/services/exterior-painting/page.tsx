import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import ContactForm from '@/components/ui/ContactForm'
import CTABanner from '@/components/sections/CTABanner'
import JsonLd from '@/components/seo/JsonLd'
import { generateServiceSchema, generateBreadcrumbSchema } from '@/lib/seo'
import { BUSINESS_INFO, LOCATIONS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Exterior Painting Services Jacksonville FL | House Painters',
  description:
    'Professional exterior painting services in Jacksonville, FL. Expert house painting, brick painting, stucco painting, and deck staining. Weather-resistant finishes. Free estimates!',
  keywords: [
    'exterior painting',
    'exterior painters Jacksonville',
    'house painting',
    'brick painting',
    'stucco painting',
    'deck staining',
    'exterior house painters near me',
    'exterior painting contractors',
    'home exterior painting',
    'professional painters Jacksonville FL',
  ],
  alternates: {
    canonical: '/services/exterior-painting',
  },
}

const features = [
  {
    title: 'House Painting',
    description:
      'Complete exterior house painting including siding, trim, fascia, soffits, and shutters.',
  },
  {
    title: 'Brick Painting',
    description:
      'Transform dated brick with modern painted finishes using breathable masonry paint.',
  },
  {
    title: 'Stucco Painting',
    description:
      'Expert stucco painting with elastomeric coatings designed for Florida weather.',
  },
  {
    title: 'Deck & Fence Staining',
    description:
      'Protect and beautify wood decks, fences, and pergolas with quality stains and sealers.',
  },
  {
    title: 'Pressure Washing',
    description:
      'Thorough pressure washing to prepare surfaces and ensure proper paint adhesion.',
  },
  {
    title: 'Door & Garage Painting',
    description:
      'Refresh your front door, garage doors, and entry areas for instant curb appeal.',
  },
]

const galleryImages = [
  { src: '/images/exterior-painting-white-brick-2.jpg', alt: 'White brick exterior painting' },
  { src: '/images/exterior-painting-black-white.jpg', alt: 'Modern black and white exterior' },
  { src: '/images/exterior-painting-beige-house.jpg', alt: 'Beige house exterior painting' },
  { src: '/images/exterior-painting-gray-house.jpg', alt: 'Gray house exterior painting' },
]

export default function ExteriorPaintingPage() {
  const schemas = [
    generateServiceSchema({
      name: 'Exterior Painting Services',
      description:
        'Professional exterior painting services in Jacksonville, FL. Expert house painting, brick painting, and deck staining with weather-resistant finishes.',
      url: `${BUSINESS_INFO.website}/services/exterior-painting`,
    }),
    generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
      { name: 'Exterior Painting', url: '/services/exterior-painting' },
    ]),
  ]

  return (
    <>
      <JsonLd data={schemas} />

      {/* Hero Section */}
      <section className="relative text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/exterior-painting-white-brick-2.jpg"
            alt="Exterior Painting Services Jacksonville"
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
                <li className="text-white">Exterior Painting</li>
              </ol>
            </nav>
            <h1 className="heading-1 mb-6">
              Exterior Painting Services in Jacksonville
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              Boost your home&apos;s curb appeal with professional exterior painting.
              We use premium, weather-resistant paints designed to withstand
              Florida&apos;s sun, humidity, and storms.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#quote" className="btn-accent">
                Get a Free Exterior Painting Quote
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
                Professional Exterior House Painters
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Your home&apos;s exterior is the first thing people see. A quality
                paint job not only enhances curb appeal but also protects your
                home from the elements. At AAA Remodels, we deliver exterior
                painting results that look great and last for years.
              </p>
              <p className="text-gray-600 mb-8">
                Florida&apos;s climate is tough on exterior paint. That&apos;s why we
                use premium, UV-resistant paints and proper preparation
                techniques to ensure a beautiful, durable finish. Whether you
                need your entire home painted or just want to refresh the trim,
                we have the expertise to get it done right.
              </p>

              {/* Before/After Section */}
              <h3 className="heading-3 text-gray-900 mb-6">
                See the Transformation
              </h3>
              <div className="grid md:grid-cols-2 gap-6 mb-12">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                  <Image
                    src="/images/exterior-painting-before.jpg"
                    alt="House before exterior painting"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                    Before
                  </div>
                </div>
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                  <Image
                    src="/images/exterior-painting-white-brick-2.jpg"
                    alt="House after exterior painting"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute bottom-4 left-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm">
                    After
                  </div>
                </div>
              </div>

              {/* Features Grid */}
              <h3 className="heading-3 text-gray-900 mb-6">
                Our Exterior Painting Services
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
                Our Exterior Painting Process
              </h3>
              <div className="space-y-6 mb-12">
                {[
                  {
                    step: '1',
                    title: 'Free Estimate',
                    description:
                      'We assess your home, discuss colors, and provide a detailed written estimate.',
                  },
                  {
                    step: '2',
                    title: 'Pressure Washing',
                    description:
                      'We thoroughly clean all surfaces to remove dirt, mildew, and loose paint.',
                  },
                  {
                    step: '3',
                    title: 'Surface Preparation',
                    description:
                      'We scrape, sand, caulk, and prime as needed for proper adhesion.',
                  },
                  {
                    step: '4',
                    title: 'Protection',
                    description:
                      'Windows, doors, landscaping, and walkways are carefully masked and protected.',
                  },
                  {
                    step: '5',
                    title: 'Professional Application',
                    description:
                      'We apply premium exterior paint using spraying and brushwork for even coverage.',
                  },
                  {
                    step: '6',
                    title: 'Final Inspection',
                    description:
                      'We walk through with you to ensure complete satisfaction with the results.',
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
                Exterior Painting Service Areas
              </h3>
              <p className="text-gray-600 mb-4">
                We provide exterior painting services throughout Northeast Florida:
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
                  Tell us about your exterior painting project and we&apos;ll
                  provide a detailed estimate.
                </p>
                <ContactForm
                  source="Exterior Painting Page"
                  defaultService="Exterior Painting"
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready to Boost Your Curb Appeal?"
        subtitle="Schedule a free estimate and transform your home's exterior."
      />
    </>
  )
}
