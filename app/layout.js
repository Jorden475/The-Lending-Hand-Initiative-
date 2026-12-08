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
    'The Lending Hand Initiative',
    'Jorden Albright patient advocate',
    'APOL1 kidney disease',
    'APOL1-mediated FSGS',
    'FSGS patient advocacy',
    'rare kidney disease awareness',
    'kidney disease health equity',
    'Black Americans kidney disease',
    'kidney disease patient advocacy Atlanta',
    'CKD community outreach',
    'NephCure advocacy',
    'FDA APOL1 advisory council',
    'Congressional Black Caucus kidney health',
    'Georgia Kidney Champion Award',
    'kidney disease speaking engagements',
    'patient engagement pharmaceutical',
    'APOL1 community outreach',
    'kidney disease nonprofit Georgia',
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
  email: 'Jorden@lendinghandinitiative.org',
  telephone: '+14042854529',
  logo: {
    '@type': 'ImageObject',
    url: 'https://www.thelendinghandinitiative.org/logo.png',
    width: 512,
    height: 512,
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Atlanta',
    addressRegion: 'GA',
    addressCountry: 'US',
  },
  description:
    'Atlanta-based patient advocacy organization founded by Jorden Albright, an APOL1-mediated FSGS patient. The Lending Hand Initiative bridges pharmaceutical companies, nonprofits, and healthcare institutions with rare kidney disease communities through lived patient expertise, federal advisory board engagement, and community outreach — with a focus on health equity for Black Americans.',
  foundingLocation: { '@type': 'Place', name: 'Atlanta, Georgia, United States' },
  areaServed: 'United States',
  knowsAbout: [
    'APOL1-mediated kidney disease',
    'FSGS (Focal Segmental Glomerulosclerosis)',
    'chronic kidney disease',
    'rare kidney disease',
    'patient advocacy',
    'health equity',
    'kidney disease awareness',
    'Black Americans and kidney disease',
    'FDA advisory councils',
    'community health outreach',
    'clinical trial patient engagement',
  ],
  memberOf: [
    { '@type': 'Organization', name: 'FDA Kidney Health Initiative (KHI) APOL1 Advisory Council' },
    { '@type': 'Organization', name: 'American Kidney Fund Patient Advisory Council' },
    { '@type': 'Organization', name: 'International Society of Glomerular Disease (ISGD)' },
    { '@type': 'Organization', name: 'National Organization for Rare Disorders (NORD)' },
    { '@type': 'Organization', name: 'NephCure Kidney International' },
  ],
  founder: {
    '@type': 'Person',
    '@id': 'https://www.thelendinghandinitiative.org/#founder',
    name: 'Jorden Albright',
  },
  award: 'Georgia Kidney Champion Award — National Kidney Foundation, 2026',
  sameAs: [
    'https://www.linkedin.com/in/jorden-albright-4627271b2',
    'https://www.instagram.com/jordenalbright/',
    'https://www.instagram.com/facestrugglegainstrength/',
  ],
};

const founderSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://www.thelendinghandinitiative.org/#founder',
  name: 'Jorden Albright',
  jobTitle: 'Founder & Patient Advocate',
  description:
    'Jorden Albright is an Atlanta-based patient advocate and founder of The Lending Hand Initiative, diagnosed in 2022 with APOL1-mediated FSGS. He serves on the FDA/KHI APOL1 Kidney Disease Roundtable, the American Kidney Fund Patient Advisory Council, and the APOL1 Kidney Disease Roadmap Implementation Roundtable. A sought-after speaker at the Congressional Black Caucus (2023, 2024), NephCure summits, NORD Rare Disease Forum, and multiple pharma-sponsored panels, he has reached over 70,000 radio listeners through Soulivity Today. He holds a NORD Rare Disease Drug Development Certificate and an AKF Kidney Health Coach certification (both 2025). Recipient of the 2026 Georgia Kidney Champion Award from the National Kidney Foundation.',
  worksFor: { '@id': 'https://www.thelendinghandinitiative.org/#organization' },
  affiliation: [
    { '@type': 'Organization', name: 'The Lending Hand Initiative' },
    { '@type': 'Organization', name: 'FDA Kidney Health Initiative APOL1 Advisory Council' },
    { '@type': 'Organization', name: 'American Kidney Fund Patient Advisory Council' },
    { '@type': 'Organization', name: 'APOL1 Kidney Disease Roadmap Implementation Roundtable' },
    { '@type': 'Organization', name: 'NephCure Kidney International' },
    { '@type': 'Organization', name: 'Congressional Black Caucus' },
    { '@type': 'Organization', name: 'Rise Property Group' },
  ],
  hasCredential: [
    { '@type': 'EducationalOccupationalCredential', name: 'NORD Rare Disease Drug Development Certificate', dateCreated: '2025-08' },
    { '@type': 'EducationalOccupationalCredential', name: 'American Kidney Fund Kidney Health Coach', dateCreated: '2025-08' },
  ],
  award: 'Georgia Kidney Champion Award — National Kidney Foundation, 2026',
  knowsAbout: [
    'APOL1-mediated kidney disease',
    'FSGS',
    'chronic kidney disease patient advocacy',
    'health equity',
    'rare disease drug development',
    'community outreach',
    'patient engagement',
  ],
  sameAs: [
    'https://www.linkedin.com/in/jorden-albright-4627271b2',
    'https://www.instagram.com/jordenalbright/',
    'https://www.instagram.com/facestrugglegainstrength/',
  ],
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
        text: 'The Lending Hand Initiative is an Atlanta-based patient advocacy organization founded by Jorden Albright, an APOL1-mediated FSGS patient. It helps pharmaceutical companies, nonprofits, and healthcare institutions reach rare kidney disease communities through lived patient expertise, community outreach, and health equity strategies — with a focus on Black Americans disproportionately affected by APOL1-related kidney disease.',
      },
    },
    {
      '@type': 'Question',
      name: 'Who is Jorden Albright?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Jorden Albright is an Atlanta-based patient advocate diagnosed with APOL1-mediated FSGS in 2022. He is the founder of The Lending Hand Initiative and serves on the FDA Kidney Health Initiative APOL1 Advisory Council and the American Kidney Fund Patient Advisory Council. He has spoken at the Congressional Black Caucus, NephCure summits, NORD Rare Disease Forum, and with organizations including AstraZeneca, Biogen, and Maze Therapeutics. He is the 2026 Georgia Kidney Champion Award recipient.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is APOL1-mediated kidney disease (FSGS)?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'APOL1-mediated kidney disease is a genetic form of kidney disease caused by high-risk variants in the APOL1 gene, more common in people of African ancestry. Approximately 13% of Black Americans carry two high-risk APOL1 variants, significantly increasing their lifetime risk of FSGS (Focal Segmental Glomerulosclerosis) and kidney failure. Black Americans develop kidney failure at nearly 4 times the rate of white Americans.',
      },
    },
    {
      '@type': 'Question',
      name: 'What services does The Lending Hand Initiative offer?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The Lending Hand Initiative offers patient perspective consulting, community outreach strategy, partnership development, trusted community voice identification, speaking and panel engagements, and patient-centered messaging for pharmaceutical companies, nonprofits, and healthcare institutions working in the kidney disease space.',
      },
    },
    {
      '@type': 'Question',
      name: 'Who does The Lending Hand Initiative work with?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The Lending Hand Initiative partners with pharmaceutical companies (AstraZeneca, Biogen, Maze Therapeutics, Travere Therapeutics, Apellis, Boehringer Ingelheim), government bodies (Congressional Black Caucus, FDA Kidney Health Initiative, Governor Brian Kemp\'s Rare Disease Advisory Council), and patient advocacy organizations (NephCure, National Kidney Foundation, American Kidney Fund, NORD, ISGD).',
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
        <meta name="geo.placename" content="Atlanta, Georgia, United States" />
        <meta name="geo.position" content="33.7490;-84.3880" />
        <meta name="ICBM" content="33.7490, -84.3880" />
        {/* JSON-LD structured data */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(founderSchema) }} />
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
