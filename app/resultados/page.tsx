import Navbar from '@/components/Navbar';
import CTAFooter from '@/components/CTAFooter';
import SecaoAntesDepois from '@/components/SecaoAntesDepois';
import { professionalConfig } from '@/lib/config';

export const metadata = {
  title: `Resultados | ${professionalConfig.name}`,
  description: 'Confira os estudos de caso e resultados reais de pacientes que passaram pelos protocolos da Paloma Lídia Clínica.',
};

export default function ResultadosPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20">
        <SecaoAntesDepois />
      </main>
      <CTAFooter />
    </>
  );
}
