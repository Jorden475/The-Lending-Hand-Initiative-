import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata = {
  metadataBase: new URL('https://www.thelendinghandinitiative.org'),
  title: {
    default: 'The Lending Hand Initiative | Patient Advocacy & Rare Kidney Disease Awareness',
    template: '%s | The Lending Hand Initiative',
  },
  description:
    'Helping organizations reach rare kidney disease communities — building awareness, strengthening trust, and ensuring no one faces a diagnosis without the information and support they need.',
  keywords: [
    'kidney disease patient advocacy',
    'APOL1 kidney disease',
    'rare kidney disease awareness',
    'health equity kidney',
    'CKD community outreach',
    'The Lending Hand Initiative',
    'Jaime Albright MSW',
    'APOL1-mediated kidney disease',
    'Black Americans kidney disease',
    'NephCure advocacy',
    'kidney health equity',
    'patient engagement rare disease',
    'Congressional Black Caucus kidney',
    'FDA APOL1 advisory',
  ],
  alternates: {
    canonical: 'https://www.thelendinghandinitiative.org',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'health',
  openGraph: {
    title: 'The Lending Hand Initiative',
    description:
      'Helping organizations reach rare kidney disease communities — building awareness, strengthening trust, and ensuring no one faces a diagnosis without the information and support they need.',
    url: 'https://www.thelendinghandinitiative.org',
    siteName: 'The Lending Hand Initiative',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'The Lending Hand Initiative — Patient Advocacy & Rare Kidney Disease Awareness',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Lending Hand Initiative',
    description:
      'Helping organizations reach rare kidney disease communities — building awareness, strengthening trust, and ensuring no one faces a diagnosis without the information and support they need.',
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://www.thelendinghandinitiative.org/#organization',
  name: 'The Lending Hand Initiative',
  url: 'https://www.thelendinghandinitiative.org',
  logo: {
    '@type': 'ImageObject',
    url: 'https://www.thelendinghandinitiative.org/logo.png',
    width: 512,
    height: 512,
  },
  description:
    'The Lending Hand Initiative helps pharmaceutical companies, nonprofits, and healthcare institutions reach rare kidney disease communities through patient advocacy, community outreach, and health equity strategies — with a focus on APOL1-mediated kidney disease and Black Americans.',
  foundingLocation: { '@type': 'Place', name: 'Georgia, United States' },
  areaServed: 'United States',
  knowsAbout: [
    'APOL1-mediated kidney disease',
    'chronic kidney disease',
    'rare kidney disease',
    'patient advocacy',
    'health equity',
    'kidney disease awareness',
    'FSGS',
    'Black Americans and kidney disease',
    'FDA advisory councils',
    'community health outreach',
  ],
  memberOf: [
    { '@type': 'Organization', name: 'FDA Kidney Health Initiative APOL1 Advisory Council' },
    { '@type': 'Organization', name: 'International Society of Glomerular Disease' },
    { '@type': 'Organization', name: 'National Organization for Rare Disorders (NORD)' },
  ],
  founder: {
    '@type': 'Person',
    '@id': 'https://www.thelendinghandinitiative.org/#founder',
    name: 'Jorden Albright',
  },
  award: '2026 Georgia Kidney Champion Award',
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://www.thelendinghandinitiative.org/#founder',
  name: 'Jorden Albright',
  jobTitle: 'Founder & Patient Advocate',
  description:
    'Rare kidney disease patient advocate and founder of The Lending Hand Initiative. Lived experience with APOL1-mediated kidney disease. Recognized speaker, federal advisory board member, and health equity advocate focused on reaching underserved kidney disease communities.',
  worksFor: { '@id': 'https://www.thelendinghandinitiative.org/#organization' },
  founder: { '@id': 'https://www.thelendinghandinitiative.org/#organization' },
  affiliation: [
    { '@type': 'Organization', name: 'The Lending Hand Initiative' },
    { '@type': 'Organization', name: 'FDA Kidney Health Initiative APOL1 Advisory Council' },
    { '@type': 'Organization', name: 'NephCure Kidney International' },
    { '@type': 'Organization', name: 'Congressional Black Caucus' },
  ],
  knowsAbout: [
    'APOL1 kidney disease',
    'chronic kidney disease patient advocacy',
    'health equity',
    'community outreach',
    'rare disease awareness',
  ],
  award: '2026 Georgia Kidney Champion Award',
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://www.thelendinghandinitiative.org/#website',
  name: 'The Lending Hand Initiative',
  url: 'https://www.thelendinghandinitiative.org',
  publisher: { '@id': 'https://www.thelendinghandinitiative.org/#organization' },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is The Lending Hand Initiative?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The Lending Hand Initiative is a patient advocacy organization that helps pharmaceutical companies, nonprofits, and healthcare institutions reach rare kidney disease communities — with a focus on APOL1-mediated kidney disease and health equity for Black Americans.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is APOL1 kidney disease?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'APOL1-mediated kidney disease (AMKD) is a genetic form of kidney disease more common in people of African ancestry. Approximately 13% of Black Americans carry two high-risk APOL1 gene variants, significantly increasing their lifetime risk of kidney failure and FSGS.',
      },
    },
    {
      '@type': 'Question',
      name: 'Who does The Lending Hand Initiative work with?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The Lending Hand Initiative partners with pharmaceutical companies (AstraZeneca, Biogen, Maze Therapeutics, Travere Therapeutics), government bodies (Congressional Black Caucus, FDA Kidney Health Initiative), and patient advocacy organizations (NephCure, National Kidney Foundation, American Kidney Fund, NORD).',
      },
    },
    {
      '@type': 'Question',
      name: 'How does The Lending Hand Initiative support kidney disease awareness?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Through speaking engagements, radio outreach reaching over 70,000 listeners, federal advisory board participation, HBCU partnerships, and community-based health equity programs focused on underserved populations.',
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo.png" type="image/png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        {/* GEO meta tags */}
        <meta name="geo.region" content="US-GA" />
        <meta name="geo.placename" content="Georgia, United States" />
        <meta name="geo.position" content="32.1656;-82.9001" />
        <meta name="ICBM" content="32.1656, -82.9001" />
        {/* JSON-LD structured data */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      </head>
      <body className="antialiased">
        <Navbar />
        <main className="pt-28">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
