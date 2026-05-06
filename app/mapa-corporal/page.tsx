import Navbar from '@/components/Navbar';
import CTAFooter from '@/components/CTAFooter';
import MapaCorporal from '@/components/MapaCorporal';
import { professionalConfig } from '@/lib/config';

export const metadata = {
  title: `Mapa Corporal | ${professionalConfig.name}`,
  description: 'Explore o mapeamento estético corporal e entenda as principais queixas e abordagens para um corpo mais harmonioso.',
};

export default function MapaCorporalPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <MapaCorporal />
      </main>
      <CTAFooter />
    </>
  );
}
