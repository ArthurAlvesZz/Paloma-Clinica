import Navbar from '@/components/Navbar';
import CTAFooter from '@/components/CTAFooter';
import AutoridadePalomaLidia from '@/components/AutoridadePalomaLidia';
import { professionalConfig } from '@/lib/config';

export const metadata = {
  title: `A Clínica | ${professionalConfig.name}`,
  description: `Conheça a história, filosofia de cuidado e a infraestrutura da ${professionalConfig.name} em Praia Grande.`,
};

export default function ClinicaPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-32 pb-24">
        <AutoridadePalomaLidia />
      </main>
      <CTAFooter />
    </>
  );
}
