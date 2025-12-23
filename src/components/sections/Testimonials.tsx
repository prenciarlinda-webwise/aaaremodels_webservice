import TestimonialCard from '@/components/ui/TestimonialCard'

const testimonials = [
  {
    quote:
      'AAA Remodels transformed our outdated kitchen into a modern masterpiece. The team was professional, clean, and finished on time. Highly recommend!',
    author: 'Sarah M.',
    location: 'Jacksonville Beach',
    service: 'Kitchen Remodeling',
    rating: 5,
  },
  {
    quote:
      'We hired them for a complete bathroom renovation and couldn\'t be happier. They listened to our ideas and delivered beyond our expectations.',
    author: 'Michael T.',
    location: 'Mandarin',
    service: 'Bathroom Remodeling',
    rating: 5,
  },
  {
    quote:
      'From start to finish, the experience was fantastic. Fair pricing, great communication, and beautiful results. Our home looks brand new!',
    author: 'Jennifer R.',
    location: 'Riverside',
    service: 'Whole Home Renovation',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="section-padding bg-primary-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="heading-2 text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-600">
            Don&apos;t just take our word for it. Here&apos;s what Jacksonville
            homeowners have to say about working with AAA Remodels.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>

        {/* Google Reviews CTA */}
        <div className="text-center mt-10">
          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-800 font-semibold transition-colors"
          >
            See More Reviews on Google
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
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
