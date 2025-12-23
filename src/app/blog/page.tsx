import { Metadata } from 'next'
import Link from 'next/link'
import JsonLd from '@/components/seo/JsonLd'
import { generateBreadcrumbSchema } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Home Remodeling Blog | Tips & Ideas | AAA Remodels Jacksonville',
  description:
    'Expert home remodeling tips, trends, and ideas from AAA Remodels. Learn about kitchen renovations, bathroom updates, and home improvement in Jacksonville, FL.',
  alternates: {
    canonical: '/blog',
  },
}

const blogPosts = [
  {
    slug: 'kitchen-remodeling-trends-2024',
    title: 'Top Kitchen Remodeling Trends for 2024',
    excerpt:
      'Discover the latest kitchen design trends that Jacksonville homeowners are loving, from smart technology and sustainable materials to bold colors and statement lighting.',
    date: 'December 15, 2024',
    readTime: '12 min read',
    category: 'Kitchen',
  },
  {
    slug: 'bathroom-renovation-roi',
    title: 'Bathroom Renovation ROI: Is It Worth the Investment?',
    excerpt:
      'A complete analysis of bathroom renovation returns for Jacksonville homeowners. Learn which upgrades deliver the best ROI and how to budget wisely.',
    date: 'December 10, 2024',
    readTime: '11 min read',
    category: 'Bathroom',
  },
  {
    slug: 'choosing-right-contractor',
    title: 'How to Choose the Right Remodeling Contractor in Jacksonville',
    excerpt:
      'A comprehensive guide to finding a trustworthy contractor, including license verification, insurance checks, red flags to avoid, and key questions to ask.',
    date: 'December 5, 2024',
    readTime: '13 min read',
    category: 'Tips',
  },
  {
    slug: 'florida-home-humidity-tips',
    title: 'Protecting Your Florida Home from Humidity Damage',
    excerpt:
      'Everything you need to know about humidity-resistant materials, proper ventilation, and smart design choices for Jacksonville\'s subtropical climate.',
    date: 'November 28, 2024',
    readTime: '14 min read',
    category: 'Maintenance',
  },
  {
    slug: 'small-bathroom-ideas',
    title: '10 Small Bathroom Ideas That Make a Big Impact',
    excerpt:
      'Transform your small bathroom into a functional and stylish retreat with proven design strategies, clever storage solutions, and space-maximizing techniques.',
    date: 'November 20, 2024',
    readTime: '13 min read',
    category: 'Bathroom',
  },
]

export default function BlogPage() {
  const schemas = [
    generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Blog', url: '/blog' },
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
                <li className="text-white">Blog</li>
              </ol>
            </nav>
            <h1 className="heading-1 mb-6">Home Remodeling Blog</h1>
            <p className="text-xl text-primary-100">
              Expert tips, trends, and inspiration for your next home
              improvement project in Jacksonville and Northeast Florida.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="bg-gradient-to-br from-primary-100 to-primary-200 h-48 flex items-center justify-center">
                  <span className="text-primary-600 font-heading font-bold text-xl">
                    {post.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3 hover:text-primary-600">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-primary-600 font-semibold hover:text-primary-800 inline-flex items-center gap-2"
                  >
                    Read More
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 py-16">
        <div className="container-custom text-center">
          <h2 className="heading-2 text-white mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
            Get inspired by our blog, then contact us for a free estimate on
            your home remodeling project.
          </p>
          <Link href="/contact" className="btn-accent">
            Get a Free Quote
          </Link>
        </div>
      </section>
    </>
  )
}