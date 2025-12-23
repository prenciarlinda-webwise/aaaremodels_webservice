import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import CTABanner from '@/components/sections/CTABanner'
import JsonLd from '@/components/seo/JsonLd'
import { generateBreadcrumbSchema } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Project Gallery | Home Remodeling Portfolio | AAA Remodels',
  description:
    'Browse our portfolio of kitchen renovations, bathroom remodels, painting projects, and home transformations in Jacksonville, FL. See the quality of our work and get inspired for your project.',
  alternates: {
    canonical: '/gallery',
  },
}

const projects = [
  {
    title: 'Modern White Kitchen',
    category: 'Kitchen',
    location: 'Jacksonville, FL',
    description: 'Complete kitchen transformation with white shaker cabinets, marble countertops, and modern appliances.',
    image: '/images/kitchen-remodel-white-cabinets.jpg',
  },
  {
    title: 'Gray Kitchen Remodel',
    category: 'Kitchen',
    location: 'St. Augustine, FL',
    description: 'Modern kitchen with gray cabinetry, stone island accent, and contemporary fixtures.',
    image: '/images/kitchen-remodel-gray-cabinets.jpg',
  },
  {
    title: 'Exterior Brick Painting',
    category: 'Painting',
    location: 'Mandarin, Jacksonville',
    description: 'Complete exterior transformation with white brick paint, giving this home a fresh modern look.',
    image: '/images/exterior-painting-white-brick-2.jpg',
  },
  {
    title: 'Modern Black & White Exterior',
    category: 'Painting',
    location: 'Orange Park, FL',
    description: 'Bold exterior painting with contrasting black and white color scheme.',
    image: '/images/exterior-painting-black-white.jpg',
  },
  {
    title: 'Open Concept Living',
    category: 'Home Renovation',
    location: 'Riverside, Jacksonville',
    description: 'Beautiful open floor plan with fresh interior paint and hardwood flooring.',
    image: '/images/interior-painting-open-concept.jpg',
  },
  {
    title: 'Interior Stairway Painting',
    category: 'Painting',
    location: 'Ponte Vedra Beach',
    description: 'Professional interior painting with meticulous masking and clean lines.',
    image: '/images/interior-painting-staircase.jpg',
  },
  {
    title: 'High Ceiling Interior',
    category: 'Painting',
    location: 'Nocatee, FL',
    description: 'Expert painting of high ceiling living spaces with attention to detail.',
    image: '/images/interior-painting-high-ceiling.jpg',
  },
  {
    title: 'Green Exterior Refresh',
    category: 'Painting',
    location: 'Jacksonville, FL',
    description: 'Charming single-story home transformed with a fresh green exterior paint.',
    image: '/images/exterior-painting-green-house.jpg',
  },
  {
    title: 'Painted Stairway',
    category: 'Painting',
    location: 'Fleming Island, FL',
    description: 'Clean interior stairway painting with crisp white walls and wood accents.',
    image: '/images/interior-painting-stairway.jpg',
  },
  {
    title: 'Beige House Exterior',
    category: 'Painting',
    location: 'Jacksonville, FL',
    description: 'Classic beige exterior painting with white trim details.',
    image: '/images/exterior-painting-beige-house.jpg',
  },
  {
    title: 'Porch & Column Painting',
    category: 'Painting',
    location: 'Fernandina Beach, FL',
    description: 'Detailed porch and column painting with crisp white finish.',
    image: '/images/exterior-painting-porch-columns.jpg',
  },
  {
    title: 'Modern White Exterior',
    category: 'Painting',
    location: 'Yulee, FL',
    description: 'Clean modern exterior painting with white finish and dark roof accent.',
    image: '/images/exterior-painting-modern-white.jpg',
  },
  {
    title: 'Gray House Painting',
    category: 'Painting',
    location: 'St. Johns, FL',
    description: 'Contemporary gray exterior with contrasting black trim and white garage door.',
    image: '/images/exterior-painting-gray-house.jpg',
  },
  {
    title: 'Large Brick Home Painting',
    category: 'Painting',
    location: 'Mandarin, Jacksonville',
    description: 'Complete exterior brick painting transformation on two-story home.',
    image: '/images/exterior-painting-white-brick-1.jpg',
  },
]

export default function GalleryPage() {
  const schemas = [
    generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Gallery', url: '/gallery' },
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
                <li className="text-white">Gallery</li>
              </ol>
            </nav>
            <h1 className="heading-1 mb-6">Project Gallery</h1>
            <p className="text-xl text-primary-100">
              Explore our portfolio of completed projects and see the quality
              and craftsmanship we bring to every home.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="heading-2 text-gray-900 mb-4">Our Work</h2>
            <p className="text-lg text-gray-600">
              Every project is unique. Browse through our recent renovations
              to see the transformations we&apos;ve created for Jacksonville
              homeowners.
            </p>
          </div>

          {/* Project Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                {/* Image */}
                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-primary-600 mb-3">
                    {project.location}
                  </p>
                  <p className="text-gray-600">{project.description}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Why Trust Us */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 mx-auto mb-4">
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Quality Materials</h3>
              <p className="text-gray-600">
                We use only premium materials and trusted brands for lasting
                results.
              </p>
            </div>
            <div>
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 mx-auto mb-4">
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Expert Craftsmen</h3>
              <p className="text-gray-600">
                Our skilled team brings years of experience to every project.
              </p>
            </div>
            <div>
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 mx-auto mb-4">
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Happy Clients</h3>
              <p className="text-gray-600">
                Our satisfied customers are our best advertisement.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready to Create Your Own Transformation?"
        subtitle="Let's discuss your vision and bring it to life."
      />
    </>
  )
}
