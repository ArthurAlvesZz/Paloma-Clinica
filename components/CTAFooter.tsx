'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ChevronRight, MapPin, Instagram, Phone, Clock, ArrowUpRight } from 'lucide-react';
import { professionalConfig } from '@/lib/config';
import LocationRouteModal from './LocationRouteModal';

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function CTAFooter() {
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  
  const WHATSAPP_LINK = `https://wa.me/${professionalConfig.whatsappNumber}?text=${encodeURIComponent(`Olá, ${professionalConfig.shortName}. Vim pelo site e gostaria de agendar uma avaliação estética.`)}`;
  
  const clinicAddressFull = "UMC - Uberlândia, MG";
  const clinicName = professionalConfig.name;
  const mapsQuery = encodeURIComponent("UMC Uberlândia MG");
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

  return (
    <footer id="contato" className="relative bg-stone-950 text-stone-50 overflow-hidden pt-32 md:pt-48 pb-10">
      {/* Background Image Subtil */}
      <div className="absolute inset-0 opacity-10 mix-blend-overlay">
        <Image
          src="https://picsum.photos/seed/clinica-dra-carolina-final/1920/1080"
          alt="Ambiente Clínico Dra Carolina"
          fill
          className="object-cover grayscale"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Título Central - CTA Primário */}
        <div className="text-center space-y-12 mb-32">
          <FadeIn>
            <span className="text-stone-gold uppercase tracking-[0.4em] text-[10px] font-bold mb-6 block">Decisão de Tratamento</span>
            <h2 className="font-serif text-5xl md:text-[5.5rem] text-white mt-6 mb-12 leading-[1.1] tracking-tighter">
              O autocuidado muda <br className="hidden md:block"/>
              <span className="italic font-light text-stone-gold">a forma como você se vê.</span>
            </h2>
            <p className="text-lg md:text-xl text-stone-400 font-light max-w-3xl mx-auto leading-relaxed border-l-2 border-stone-800 pl-6">
              Agende uma avaliação na clínica e entenda quais possibilidades fazem sentido para o seu corpo, sua pele e sua autoestima.
            </p>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-16">
              <a 
                href={WHATSAPP_LINK} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full sm:w-auto px-10 py-6 bg-stone-50 text-stone-950 font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-stone-gold hover:text-white transition-all duration-500 rounded-full shadow-[0_20px_40px_-15px_rgba(255,255,255,0.1)] flex items-center justify-center gap-4 group"
              >
                Agendar avaliação estética
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <Link 
                href="/#quiz" 
                className="w-full sm:w-auto px-10 py-5 bg-transparent border border-stone-800 text-stone-300 font-bold uppercase tracking-[0.2em] text-[10px] hover:border-stone-gold hover:text-stone-gold transition-all duration-300 rounded-full flex items-center justify-center gap-3"
              >
                Realizar Análise Inicial
              </Link>
            </div>
          </FadeIn>
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 md:gap-12 pt-20 border-t border-stone-900/50">
          {/* Coluna 1: Marca */}
          <FadeIn delay={0.3} className="space-y-6">
            <div>
              <h3 className="font-serif text-3xl text-stone-100">{professionalConfig.name}</h3>
              <p className="tracking-widest text-[9px] uppercase mt-3 text-stone-gold/80 font-bold">
                Cirurgiã-Dentista | CRO {professionalConfig.cro}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-stone-400 font-light pr-4">
              Harmonização Facial pautada e focada em proporções naturais, planejamento técnico e estrutura.
            </p>
          </FadeIn>

          {/* Coluna 2: Localização */}
          <FadeIn delay={0.4} className="space-y-6">
            <h4 className="font-serif text-xl text-stone-100 flex items-center gap-3">
              <MapPin className="w-5 h-5 text-stone-600" />
              Onde Estamos
            </h4>
            <div className="text-sm space-y-4 text-stone-400 font-light">
              <p>
                <strong className="text-stone-200 font-medium block mb-1">{clinicName}</strong>
                UMC, Uberlândia - MG
              </p>
              <p className="italic text-stone-500 text-xs text-balance">
                Ambiente projetado para o seu conforto e bem-estar.
              </p>
              <button 
                type="button"
                onClick={() => setIsLocationModalOpen(true)}
                className="inline-flex items-center gap-2 text-stone-gold hover:text-stone-300 text-xs uppercase tracking-widest font-bold transition-colors pt-2 group focus:outline-none focus:ring-2 focus:ring-stone-600 focus:ring-offset-2 focus:ring-offset-stone-950"
              >
                Ver rotas no mapa
                <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </FadeIn>

          {/* Coluna 3: Contatos e Horários */}
          <FadeIn delay={0.5} className="space-y-6">
            <h4 className="font-serif text-xl text-stone-100 flex items-center gap-3">
              <Clock className="w-5 h-5 text-stone-600" />
              Atendimento Clínico
            </h4>
            <div className="text-sm space-y-4 text-stone-400 font-light">
              <div className="flex flex-col gap-1">
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="text-stone-200 hover:text-stone-gold transition-colors font-medium flex items-center gap-2">
                  <Phone className="w-3 h-3" /> (00) 00000-0000
                </a>
              </div>
              <div className="pt-2">
                <strong className="text-stone-300 text-xs block mb-1">Funcionamento</strong>
                <p>Seg a Sex: 09h às 19h</p>
                <p className="italic text-stone-500 text-[11px] mt-2 text-balance">
                  Atendimentos com horário agendado para garantir exclusividade e atenção a você.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Coluna 4: Social & Links */}
          <FadeIn delay={0.6} className="space-y-6">
            <h4 className="font-serif text-xl text-stone-100 flex items-center gap-3">
              <Instagram className="w-5 h-5 text-stone-600" />
              Acompanhe
            </h4>
            <div className="text-sm space-y-6 text-stone-400 font-light">
              <div>
                <a href={professionalConfig.instagram} target="_blank" rel="noopener noreferrer" className="text-stone-200 hover:text-stone-gold transition-colors font-medium block mb-1">
                  @dracarolinachiapinoto
                </a>
                <p className="italic text-stone-500 text-xs text-balance">
                  Resultados sofisticados e naturais que respeitam seus contornos originais.
                </p>
              </div>

              <div className="pt-4 border-t border-stone-900/50 flex flex-col gap-3 text-xs">
                <Link href="#" className="hover:text-stone-100 transition-colors">Aviso Legal</Link>
                <Link href="#" className="hover:text-stone-100 transition-colors">Privacidade e Uso de Imagem</Link>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Legal e Copyrights */}
        <div className="mt-20 pt-8 border-t border-stone-800/60 flex flex-col items-center justify-center text-center space-y-6">
          <p className="text-stone-500 text-[10px] uppercase tracking-widest font-bold">
            © {new Date().getFullYear()} {professionalConfig.name}. Todos os direitos reservados.
          </p>
          <p className="text-stone-600 max-w-3xl text-[10px] leading-relaxed italic text-balance">
            Este site tem caráter informativo. Avaliações estéticas e protocolos dependem de consulta presencial. 
            Imagens ilustrativas ou autorizadas. Resultados variam conforme protocolo, rotina e resposta do organismo.
          </p>
        </div>
      </div>
      
      <LocationRouteModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
        clinicName={clinicName}
        address={clinicAddressFull}
        mapsUrl={mapsUrl}
      />
    </footer>
  );
}

