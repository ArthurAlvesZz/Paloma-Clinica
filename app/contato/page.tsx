import Navbar from '@/components/Navbar';
import CTAFooter from '@/components/CTAFooter';
import { professionalConfig } from '@/lib/config';
import { MapPin, Phone, Instagram, Clock, MessageCircle } from 'lucide-react';

export const metadata = {
  title: `Contato | ${professionalConfig.name}`,
  description: `Entre em contato com a ${professionalConfig.name} em Praia Grande. Agende sua avaliação estética pelo WhatsApp.`,
};

export default function ContatoPage() {
  const WHATSAPP_LINK = `https://wa.me/${professionalConfig.whatsappNumber}?text=${encodeURIComponent(`Olá, ${professionalConfig.shortName}. Vim pelo site e gostaria de agendar uma avaliação estética.`)}`;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-ivory pt-40 pb-24">
        <section className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <span className="text-stone-gold uppercase tracking-[0.3em] font-bold text-[10px] block mb-4">Atendimento Premium</span>
            <h1 className="font-serif text-5xl md:text-7xl text-stone-900 mb-8 tracking-tight">Contato</h1>
            <p className="text-stone-600 font-light text-xl max-w-3xl mx-auto leading-relaxed italic">
              Estamos prontos para acolher você e planejar sua jornada de autocuidado.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="bg-white p-12 rounded-[3rem] border border-stone-200 shadow-sm space-y-12">
              <div className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-full bg-stone-50 flex items-center justify-center text-stone-gold">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-stone-900">Localização</h3>
                    <p className="text-stone-500 font-light">{professionalConfig.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-full bg-stone-50 flex items-center justify-center text-stone-gold">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-stone-900">Telefone / WhatsApp</h3>
                    <p className="text-stone-500 font-light">{professionalConfig.whatsapp}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-full bg-stone-50 flex items-center justify-center text-stone-gold">
                    <Instagram className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-stone-900">Instagram</h3>
                    <p className="text-stone-500 font-light">@palomalidia.clinica</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-full bg-stone-50 flex items-center justify-center text-stone-gold">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-stone-900">Horário</h3>
                    <p className="text-stone-500 font-light">Segunda a Sexta: 09h às 19h</p>
                    <p className="text-stone-500 font-light">Sábado: 09h às 13h</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-stone-100">
                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-4 w-full px-8 py-5 bg-stone-900 text-stone-50 text-[11px] uppercase tracking-widest font-bold hover:bg-stone-gold transition-all duration-300 rounded-xl hover:shadow-2xl group"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Falar no WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="h-[600px] bg-stone-200 rounded-[3rem] overflow-hidden border border-stone-200">
               {/* Embed do Google Maps simplificado ou Imagem */}
               <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d116584.28628373305!2d-46.52243764817551!3d-24.015011985472856!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce1c4c1e483259%3A0xe54d852a4208a0!2sPraia%20Grande%2C%20SP!5e0!3m2!1spt-BR!2sbr!4v1714930000000!5m2!1spt-BR!2sbr" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
               />
            </div>
          </div>
        </section>
      </main>
      <CTAFooter />
    </>
  );
}
