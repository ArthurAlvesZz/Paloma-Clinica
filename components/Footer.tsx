import Link from 'next/link';
import { professionalConfig } from '@/lib/config';

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-400 py-16 md:py-24 border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Brand & Positioning */}
        <div className="md:col-span-5 space-y-6">
          <div>
            <h3 className="font-serif text-2xl text-stone-100">{professionalConfig.name}</h3>
            <p className="tracking-widest text-xs uppercase mt-2 text-stone-500">
              Cirurgiã-Dentista · {professionalConfig.cro}
            </p>
          </div>
          <p className="text-sm leading-relaxed max-w-sm">
            Harmonização facial com {professionalConfig.mainProtocol}: planejamento, técnica e proporção para realçar a beleza sem perder a identidade.
          </p>
        </div>

        {/* Local SEO & Clinic Info */}
        <div className="md:col-span-4 space-y-6">
          <h4 className="font-serif text-lg text-stone-100">Atendimento</h4>
          <address className="not-italic text-sm space-y-3">
            <p><strong>Clínica em Uberlândia</strong></p>
            <p>{professionalConfig.city}</p>
            <p>Harmonização Facial</p>
          </address>
        </div>

        {/* Links & Legal */}
        <div className="md:col-span-3 space-y-6">
          <h4 className="font-serif text-lg text-stone-100">Políticas</h4>
          <ul className="text-sm space-y-3 flex flex-col">
            <Link href="#" className="hover:text-stone-100 transition-colors">Termos de Uso</Link>
            <Link href="#" className="hover:text-stone-100 transition-colors">Política de Privacidade</Link>
            <Link href="#" className="hover:text-stone-100 transition-colors">Aviso Ético - CRO</Link>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-stone-900 flex flex-col justify-between items-center text-xs space-y-4 md:space-y-0 text-center">
        <p>© {new Date().getFullYear()} {professionalConfig.name}. Todos os direitos reservados.</p>
        <p className="text-stone-600 max-w-2xl text-center mt-4">
          Este site é estritamente informativo e atende às normas do Conselho Regional de Odontologia. Resultados são individuais e avaliados clinicamente. Nenhuma informação substitui a consulta presencial.
        </p>
      </div>
    </footer>
  );
}
