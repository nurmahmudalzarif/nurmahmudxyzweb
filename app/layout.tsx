import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://nurmahmud.xyz'),
  title: {
    default: 'Nur Mahmud Al Zarif | Smart Contract & Blockchain Developer',
    template: '%s | Nur Mahmud Al Zarif',
  },
  description: 'Professional Smart Contract Developer specializing in Solidity, Rust, Ethereum, and Web3 technologies. Building secure, efficient, and innovative blockchain solutions.',
  keywords: ['Smart Contract Developer', 'Blockchain Developer', 'Solidity', 'Rust', 'Ethereum', 'Web3', 'DeFi', 'NFT', 'DAO', 'Freelance Developer', 'Bangladesh'],
  authors: [{ name: 'Nur Mahmud Al Zarif', url: 'https://nurmahmud.xyz' }],
  creator: 'Nur Mahmud Al Zarif',
  publisher: 'Nur Mahmud Al Zarif',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://nurmahmud.xyz',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nurmahmud.xyz',
    siteName: 'Nur Mahmud Al Zarif - Smart Contract Developer',
    title: 'Nur Mahmud Al Zarif | Smart Contract & Blockchain Developer',
    description: 'Professional Smart Contract Developer specializing in Solidity, Rust, Ethereum, and Web3 technologies.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Nur Mahmud Al Zarif - Smart Contract Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nur Mahmud Al Zarif | Smart Contract & Blockchain Developer',
    description: 'Professional Smart Contract Developer specializing in Solidity, Rust, Ethereum, and Web3 technologies.',
    images: ['/og-image.jpg'],
  },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  verification: {
    google: 'your-google-verification-code',
  },
  other: {
    'theme-color': '#0a0a0a',
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Nur Mahmud Al Zarif',
  url: 'https://nurmahmud.xyz',
  jobTitle: 'Smart Contract & Blockchain Developer',
  description: 'Professional Smart Contract Developer specializing in Solidity, Rust, Ethereum, and Web3 technologies.',
  email: 'nurmahmudalzarif@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bogra',
    addressCountry: 'Bangladesh',
  },
  sameAs: [
    'https://github.com/nurmahmudalzarif/',
    'https://www.linkedin.com/in/nurmahmud',
  ],
  knowsAbout: [
    'Solidity',
    'Rust',
    'Ethereum',
    'Web3',
    'DeFi',
    'Smart Contracts',
    'Blockchain Development',
  ],
  offers: {
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      name: 'Smart Contract Development',
      description: 'Secure and efficient smart contract development for blockchain projects.',
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark">
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
