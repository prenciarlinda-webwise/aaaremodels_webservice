export const BUSINESS_INFO = {
  name: 'AAA Remodels LLC',
  phone: '(904) 258-1619',
  phoneRaw: '9042581619',
  email: 'aaaremodelsllc@gmail.com',
  website: 'https://www.aaaremodelsllc.com',
  address: {
    street: '9505 Armelle Way Unit 3',
    city: 'Jacksonville',
    state: 'FL',
    zip: '32222',
    full: '9505 Armelle Way Unit 3, Jacksonville, FL 32222',
  },
  serviceRadius: 35, // miles
  hours: {
    weekdays: '8:00 AM - 5:00 PM',
    saturday: '8:00 AM - 5:00 PM',
    sunday: 'Closed',
    display: 'Mon-Sat: 8AM-5PM',
  },
  social: {
    facebook: '',
    instagram: '',
    google: '',
  },
}

export const SERVICE_CATEGORIES = [
  {
    id: 'home-remodeling',
    title: 'Home Remodeling',
    description: 'Complete home transformation services from kitchens to whole-home renovations',
    services: [
      {
        id: 'kitchen-remodeling',
        title: 'Kitchen Remodeling',
        shortDescription: 'Transform your kitchen into the heart of your home',
        slug: '/services/kitchen-remodeling',
        icon: 'kitchen',
        image: '/images/kitchen-remodel-white-cabinets.jpg',
      },
      {
        id: 'bathroom-remodeling',
        title: 'Bathroom Remodeling',
        shortDescription: 'Create your dream spa-like bathroom retreat',
        slug: '/services/bathroom-remodeling',
        icon: 'bathroom',
        image: '/images/interior-painting-stairway.jpg',
      },
      {
        id: 'home-renovation',
        title: 'Whole Home Renovation',
        shortDescription: 'Complete home transformations from top to bottom',
        slug: '/services/home-renovation',
        icon: 'home',
        image: '/images/interior-painting-open-concept.jpg',
      },
    ],
  },
  {
    id: 'painting',
    title: 'Painting Services',
    description: 'Professional interior and exterior painting for residential and commercial properties',
    services: [
      {
        id: 'interior-painting',
        title: 'Interior Painting',
        shortDescription: 'Walls, ceilings, trim, and cabinet painting',
        slug: '/services/interior-painting',
        icon: 'painting',
        image: '/images/interior-painting-staircase.jpg',
      },
      {
        id: 'exterior-painting',
        title: 'Exterior Painting',
        shortDescription: 'House painting, brick painting, and deck staining',
        slug: '/services/exterior-painting',
        icon: 'painting',
        image: '/images/exterior-painting-white-brick-2.jpg',
      },
    ],
  },
]

// Flat list for backwards compatibility
export const SERVICES = SERVICE_CATEGORIES.flatMap(cat => cat.services)

export const LOCATIONS = [
  {
    id: 'jacksonville-fl',
    title: 'Jacksonville, FL',
    county: 'Duval County',
    slug: '/home-remodeling-jacksonville-fl',
    areas: [
      'Jacksonville Beach',
      'Atlantic Beach',
      'Neptune Beach',
      'Arlington',
      'Mandarin',
      'Southside',
      'Riverside',
      'San Marco',
      'Avondale',
      'Ortega',
    ],
  },
  {
    id: 'st-augustine-fl',
    title: 'St. Augustine, FL',
    county: 'St. Johns County',
    slug: '/home-remodeling-st-augustine-fl',
    areas: [
      'St. Augustine Beach',
      'Nocatee',
      'World Golf Village',
    ],
  },
  {
    id: 'ponte-vedra-fl',
    title: 'Ponte Vedra, FL',
    county: 'St. Johns County',
    slug: '/home-remodeling-ponte-vedra-fl',
    areas: [
      'Ponte Vedra Beach',
      'Nocatee',
      'St. Johns',
      'Fruit Cove',
    ],
  },
  {
    id: 'orange-park-fl',
    title: 'Orange Park, FL',
    county: 'Clay County',
    slug: '/home-remodeling-orange-park-fl',
    areas: [
      'Orange Park',
      'Fleming Island',
      'Middleburg',
      'Green Cove Springs',
      'Oakleaf',
    ],
  },
  {
    id: 'fernandina-beach-fl',
    title: 'Fernandina Beach, FL',
    county: 'Nassau County',
    slug: '/home-remodeling-fernandina-beach-fl',
    areas: [
      'Fernandina Beach',
      'Amelia Island',
    ],
  },
  {
    id: 'yulee-fl',
    title: 'Yulee, FL',
    county: 'Nassau County',
    slug: '/home-remodeling-yulee-fl',
    areas: [
      'Yulee',
      'Callahan',
      'Hilliard',
    ],
  },
]

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  {
    label: 'Services',
    href: '/services',
    children: SERVICE_CATEGORIES.map((cat) => ({
      label: cat.title,
      href: '/services',
      isCategory: true,
      children: cat.services.map((s) => ({ label: s.title, href: s.slug })),
    })),
  },
  {
    label: 'Locations',
    href: '/locations',
    children: LOCATIONS.map((l) => ({ label: l.title, href: l.slug })),
  },
  { label: 'Gallery', href: '/gallery' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]
