import type { StaticImageData } from 'next/image';
import heroResidenceImg from '@/src/assets/images/hero_modern_residence_1797580485956.jpg';
import aboutInteriorImg from '@/src/assets/images/about_indian_interior_1797580484993.jpg';
import builderFloorImg from '@/src/assets/images/prop_builder_floor_1797580486548.jpg';
import apartmentImg from '@/src/assets/images/prop_modern_apartment_1797580486491.jpg';
import independentHomeImg from '@/src/assets/images/prop_independent_home_1797580484678.jpg';
import rentalSuiteImg from '@/src/assets/images/prop_rental_suite_1797580486372.jpg';

export const BUSINESS_INFO = {
  name: 'Sona Associates',
  hindiName: 'सोना एसोसिएट्स',
  tagline: 'Your Trusted Real Estate Partner.',
  category: 'Real Estate Consultant',
  rating: 4.7,
  reviewCount: 48,
  phoneRaw: '919718494948',
  phoneDisplay: '+91 97184 94948',
  phoneHref: 'tel:+919718494948',
  address:
    'Shop No. 1, WZ-45, Gali Number 7, Krishna Park Extension, Tilak Nagar, Delhi, 110018',
  serviceArea: 'Tilak Nagar, Krishna Park Extension and West Delhi',
  openingHours: 'Open until 8 PM',
  defaultWhatsappMessage:
    'Hello Sona Associates, I am interested in finding a property. Please share more details.',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Sona+Associates+Shop+No.+1+WZ-45+Gali+Number+7+Krishna+Park+Extension+Tilak+Nagar+Delhi+110018',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Sona+Associates,+Shop+No.+1,+WZ-45,+Gali+Number+7,+Krishna+Park+Extension,+Tilak+Nagar,+Delhi,+110018',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Sona%20Associates,%20Shop%20No.%201,%20WZ-45,%20Gali%20Number%207,%20Krishna%20Park%20Extension,%20Tilak%20Nagar,%20Delhi,%20110018&t=&z=16&ie=UTF8&iwloc=&output=embed',
  // Replace with verified Google Business Profile review link once confirmed
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Sona+Associates+Krishna+Park+Extension+Tilak+Nagar+Delhi',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export const HERO_MEDIA = {
  image: heroResidenceImg,
  alt: 'Modern residential architecture representing West Delhi luxury homes',
};

export const ABOUT_MEDIA = {
  image: aboutInteriorImg,
  alt: 'Sunlit modern Indian apartment living room interior',
};

export const TRUST_PILLARS = [
  {
    number: '01',
    title: 'Trusted Guidance',
    description: 'Honest advice throughout your property journey.',
  },
  {
    number: '02',
    title: 'Fair Dealings',
    description: 'Transparent communication and reliable assistance.',
  },
  {
    number: '03',
    title: 'Personalised Support',
    description: 'Property recommendations around your needs.',
  },
  {
    number: '04',
    title: 'Customer Satisfaction',
    description: 'A strong reputation backed by customer reviews.',
  },
] as const;

export const ABOUT_HIGHLIGHTS = [
  'Personalised property assistance',
  'Guidance for buying and renting',
  'Transparent and fair dealings',
  'Support throughout the property process',
] as const;

export type ServiceIconKey = 'house' | 'key-round' | 'handshake' | 'messages-square';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
  inquiryIntent: 'Buy' | 'Rent' | 'Sell' | 'Consultation';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'buy-property',
    number: '01',
    title: 'Buy Property',
    description: 'Find a suitable home or investment property.',
    icon: 'house',
    inquiryIntent: 'Buy',
  },
  {
    id: 'rent-property',
    number: '02',
    title: 'Rent Property',
    description: 'Explore rental options that match your needs.',
    icon: 'key-round',
    inquiryIntent: 'Rent',
  },
  {
    id: 'sell-property',
    number: '03',
    title: 'Sell Property',
    description: 'Get assistance throughout your property sale.',
    icon: 'handshake',
    inquiryIntent: 'Sell',
  },
  {
    id: 'property-consultation',
    number: '04',
    title: 'Property Consultation',
    description: 'Get personalised guidance for property decisions.',
    icon: 'messages-square',
    inquiryIntent: 'Consultation',
  },
];

export type PropertyCategory =
  | 'All'
  | 'Residential'
  | 'Apartments'
  | 'Builder Floors'
  | 'Rental Properties';

export interface ShowcasePropertyItem {
  id: string;
  title: string;
  category: Exclude<PropertyCategory, 'All'>;
  location: string;
  bedroomsLabel: string;
  bathroomsLabel: string;
  areaLabel: string;
  priceLabel: string;
  image: StaticImageData;
  imageAlt: string;
  note: string;
}

export const PROPERTY_CATEGORIES: PropertyCategory[] = [
  'All',
  'Residential',
  'Apartments',
  'Builder Floors',
  'Rental Properties',
];

/**
 * Demonstration showcase categories only.
 * Replace with verified Sona Associates inventory when actual listings are provided.
 */
export const SHOWCASE_PROPERTIES: ShowcasePropertyItem[] = [
  {
    id: 'showcase-builder-floors',
    title: 'Independent Builder Floors',
    category: 'Builder Floors',
    location: 'Tilak Nagar & Krishna Park Ext.',
    bedroomsLabel: '2, 3 & 4 BHK Options',
    bathroomsLabel: 'Attached Baths',
    areaLabel: 'Custom Floor Sizes',
    priceLabel: 'Available on Request',
    image: builderFloorImg,
    imageAlt: 'Representative modern builder floor living and dining space',
    note: 'Sample Category Showcase',
  },
  {
    id: 'showcase-apartments',
    title: 'Modern Residential Apartments',
    category: 'Apartments',
    location: 'West Delhi Pockets',
    bedroomsLabel: '2 & 3 BHK Layouts',
    bathroomsLabel: 'Modern Fittings',
    areaLabel: 'Multiple Size Options',
    priceLabel: 'Available on Request',
    image: apartmentImg,
    imageAlt: 'Representative boutique modern apartment exterior',
    note: 'Sample Category Showcase',
  },
  {
    id: 'showcase-residential',
    title: 'Family Residential Homes',
    category: 'Residential',
    location: 'Tilak Nagar & Nearby',
    bedroomsLabel: 'Multi-Room Configurations',
    bathroomsLabel: 'Full Utilities',
    areaLabel: 'Plot & Built-Up Options',
    priceLabel: 'Available on Request',
    image: independentHomeImg,
    imageAlt: 'Representative contemporary independent residential home',
    note: 'Sample Category Showcase',
  },
  {
    id: 'showcase-rentals',
    title: 'Ready-to-Move Rental Homes',
    category: 'Rental Properties',
    location: 'Krishna Park Ext. & West Delhi',
    bedroomsLabel: '1, 2 & 3 BHK Rentals',
    bathroomsLabel: 'Family & Working Friendly',
    areaLabel: 'Furnished & Semi-Furnished',
    priceLabel: 'Rent Shared on Enquiry',
    image: rentalSuiteImg,
    imageAlt: 'Representative bright furnished bedroom suite for rent',
    note: 'Sample Category Showcase',
  },
];

export const WHY_CHOOSE_FEATURES = [
  'Customer-first approach',
  'Honest and transparent dealings',
  'Responsive communication',
  'Personalised property recommendations',
  'Dedicated assistance throughout the deal',
] as const;

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Share Your Requirements',
    description: 'Tell us your preferred location, budget and property needs.',
  },
  {
    number: '02',
    title: 'Explore Your Options',
    description: 'Get assistance finding suitable property options.',
  },
  {
    number: '03',
    title: 'Find Your Property',
    description: 'Get personalised support throughout the process.',
  },
] as const;

export interface CustomerReview {
  name: string;
  quote: string;
  sourceLabel: string;
}

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    name: 'Vipul Kapoor',
    quote:
      'The two brothers are very polite and professional. They put all their efforts into helping me find a perfect home.',
    sourceLabel: 'Google Review Excerpt',
  },
  {
    name: 'Rhythm Madaan',
    quote:
      'Wonderful experience. Really helped me find a perfect place in literally 1 day.',
    sourceLabel: 'Google Review Excerpt',
  },
  {
    name: 'Simranjeet Singh',
    quote:
      'Had a great experience with Prince and Paras. Professional, honest, and very helpful throughout the property deal.',
    sourceLabel: 'Google Review Excerpt',
  },
  {
    name: 'Ishaan Arora',
    quote:
      'Brilliant service and resolve all issues with owner quickly.',
    sourceLabel: 'Google Review Excerpt',
  },
];

export const SEARCH_OPTIONS = {
  locations: [
    'Tilak Nagar',
    'Krishna Park Extension',
    'West Delhi',
    'Janakpuri & Nearby',
    'Vikaspuri & Nearby',
    'Subhash Nagar & Nearby',
  ],
  propertyTypes: [
    'Residential Home',
    'Apartment',
    'Builder Floor',
    'Rental Property',
  ],
  intents: ['Buy', 'Rent', 'Sell / Consult'],
  budgets: [
    'Share Budget on Call',
    'Up to ₹60 Lakhs',
    '₹60 Lakhs – ₹1.2 Crore',
    '₹1.2 Crore – ₹2.5 Crore',
    '₹2.5 Crore+',
    'Monthly Rent: ₹15,000 – ₹30,000',
    'Monthly Rent: ₹30,000 – ₹60,000',
    'Monthly Rent: ₹60,000+',
  ],
} as const;
