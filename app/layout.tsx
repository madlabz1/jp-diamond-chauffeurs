import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'JP Diamond Chauffeurs | Executive Mercedes S-Class Chauffeur Service London',
  description: 'Bespoke luxury executive chauffeur services in London. Specializing in airport transfers, corporate VIP travel, and special engagements in our flagship Black Mercedes-Benz S-Class. Call 07834 388770.',
  keywords: [
    'Chauffeur London',
    'Mercedes S Class Chauffeur',
    'Executive Airport Transfer London',
    'Heathrow Chauffeur',
    'Gatwick Chauffeur Service',
    'JP Diamond Chauffeurs',
    'Mayfair Executive Travel',
    'VIP Private Hire London',
  ],
  authors: [{ name: 'JP Diamond Chauffeurs' }],
  openGraph: {
    title: 'JP Diamond Chauffeurs | The Pinnacle of London Executive Travel',
    description: 'Bespoke chauffeur services for airport transfers, corporate travel, and special occasions featuring our flagship Black Mercedes-Benz S-Class.',
    url: 'https://jpdiamondchauffeurs.co.uk',
    siteName: 'JP Diamond Chauffeurs',
    images: [
      {
        url: '/images/s_class_hero.jpg',
        width: 1200,
        height: 630,
        alt: 'JP Diamond Chauffeurs Mercedes S-Class',
      },
    ],
    locale: 'en_GB',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-obsidian text-white antialiased selection:bg-gold selection:text-obsidian min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
