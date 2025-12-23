import Link from 'next/link'
import { LOCATIONS } from '@/lib/constants'

export default function ServiceAreaMap() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="heading-2 text-gray-900 mb-4">
              Serving Jacksonville & Surrounding Areas
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              AAA Remodels proudly serves homeowners throughout Northeast
              Florida. From the beaches to Orange Park, St. Augustine to
              Fernandina Beach, we bring quality home remodeling to your
              neighborhood.
            </p>

            {/* Location Links */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {LOCATIONS.map((location) => (
                <Link
                  key={location.id}
                  href={location.slug}
                  className="group p-4 bg-gray-50 rounded-lg hover:bg-primary-50 transition-colors"
                >
                  <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 mb-1">
                    {location.title}
                  </h3>
                  <p className="text-sm text-gray-500">{location.county}</p>
                </Link>
              ))}
            </div>

            <p className="text-gray-600">
              Don&apos;t see your area?{' '}
              <Link href="/contact" className="link-hover font-semibold">
                Contact us
              </Link>{' '}
              to find out if we serve your location.
            </p>
          </div>

          {/* Google Map */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d440732.70984101313!2d-82.01344592342306!3d30.344574810972148!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88e5b716f1ceafeb%3A0xc4cd7d3896fcc7e2!2sJacksonville%2C%20FL%2C%20USA!5e0!3m2!1sen!2s!4v1766476791887!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="AAA Remodels Service Area - Jacksonville, FL"
                className="absolute inset-0 w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
