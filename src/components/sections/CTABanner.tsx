import Link from 'next/link'
import { BUSINESS_INFO } from '@/lib/constants'

interface CTABannerProps {
  title?: string
  subtitle?: string
  showPhone?: boolean
}

export default function CTABanner({
  title = 'Ready to Transform Your Home?',
  subtitle = "Get a free, no-obligation estimate for your remodeling project. Let's bring your vision to life.",
  showPhone = true,
}: CTABannerProps) {
  return (
    <section className="bg-gradient-to-r from-primary-700 to-primary-900 text-white py-16">
      <div className="container-custom text-center">
        <h2 className="heading-2 mb-4">{title}</h2>
        <p className="text-xl text-primary-100 max-w-2xl mx-auto mb-8">
          {subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/contact" className="btn-accent text-lg px-8 py-4">
            Get Your Free Quote
          </Link>
          {showPhone && (
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="btn-outline-white text-lg px-8 py-4"
            >
              <svg
                className="w-5 h-5 mr-2"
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
              Call {BUSINESS_INFO.phone}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
