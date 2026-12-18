import type { Metadata } from 'next';
import { DM_Sans, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { BUSINESS_INFO } from '@/lib/site-data';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
});

function resolveAppUrl(): string {
  const raw =
    process.env.APP_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '') ||
    'https://sonaassociates.in';
  const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    return new URL(normalized).toString().replace(/\/$/, '');
  } catch {
    return 'https://sonaassociates.in';
  }
}

const appUrl = resolveAppUrl();

export const metadata: Metadata = {
  title: 'Sona Associates | West Delhi Real Estate Consultants',
  description:
    'Discover homes, builder floors, and rentals in Tilak Nagar & West Delhi with Sona Associates. Honest guidance and personalised support.',
  keywords: [
    'Sona Associates',
    'सोना एसोसिएट्स',
    'Real Estate Consultant Tilak Nagar',
    'Property Dealer Krishna Park Extension',
    'West Delhi Real Estate',
    'Builder Floors West Delhi',
    'Rent Property Tilak Nagar',
  ],
  metadataBase: new URL(appUrl),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Sona Associates | West Delhi Real Estate Consultants',
    description:
      'Discover homes, builder floors, and rentals in Tilak Nagar & West Delhi with Sona Associates. Honest guidance and personalised support.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Sona Associates',
    url: appUrl,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sona Associates | West Delhi Real Estate Consultants',
    description:
      'Honest guidance and personalised property assistance across Tilak Nagar, Krishna Park Extension, and West Delhi.',
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: BUSINESS_INFO.name,
  alternateName: BUSINESS_INFO.hindiName,
  description:
    'Trusted real estate consultancy in Krishna Park Extension, Tilak Nagar, West Delhi offering residential buying, renting, selling, and property consultation.',
  telephone: BUSINESS_INFO.phoneDisplay,
  url: appUrl,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Shop No. 1, WZ-45, Gali Number 7, Krishna Park Extension, Tilak Nagar',
    addressLocality: 'New Delhi',
    addressRegion: 'Delhi',
    postalCode: '110018',
    addressCountry: 'IN',
  },
  areaServed: [
    'Tilak Nagar',
    'Krishna Park Extension',
    'West Delhi',
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      closes: '20:00',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: String(BUSINESS_INFO.rating),
    reviewCount: String(BUSINESS_INFO.reviewCount),
    bestRating: '5',
    worstRating: '1',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${dmSans.variable}`}
    >
      <body className="bg-[#F8F8FC] text-[#19182B] antialiased selection:bg-[#5546C7] selection:text-white" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
