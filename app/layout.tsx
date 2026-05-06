import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { professionalConfig } from '@/lib/config';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' });

export const metadata: Metadata = {
  title: `${professionalConfig.name} | Estética Corporal e Facial em Praia Grande`,
  description: professionalConfig.heroSubtitle,
  keywords: "estética em Praia Grande, clínica de estética em Praia Grande, Paloma Lídia Clínica, gordura localizada Praia Grande, pós-operatório estética Praia Grande, estética corporal Praia Grande, tratamentos estéticos Praia Grande, esteticista Praia Grande, protocolos estéticos personalizados",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    "name": `${professionalConfig.name} - Estética Corporal e Facial`,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Praia Grande",
      "addressRegion": "SP",
      "addressCountry": "BR"
    },
    "url": "https://palomalidiaclinica.com.br", // Replace with real URL when known
    "telephone": `+${professionalConfig.whatsappNumber}`,
    "sameAs": [
      professionalConfig.instagram
    ]
  };

  return (
    <html lang="pt-BR" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-ivory text-stone-900 antialiased font-sans flex flex-col min-h-screen" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
