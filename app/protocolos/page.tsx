'use client';

import Navbar from '@/components/Navbar';
import CTAFooter from '@/components/CTAFooter';
import { motion } from 'motion/react';
import { professionalConfig } from '@/lib/config';

const protocols = [
  {
    category: "Gordura Localizada",
    title: "Remodelagem 360°",
    desc: "Associação estratégica de ultrassom de alta potência e terapias manuais para redução de medidas e contorno abdominal.",
  },
  {
    category: "Pós-Operatório",
    title: "Recuperação Especializada",
    desc: "Drenagem linfática manual técnica, prevenção de fibroses e auxílio na cicatrização para cirurgias corporais.",
  },
  {
    category: "Flacidez e Celulite",
    title: "Bioestímulo Tixotrópico",
    desc: "Tratamentos que devolvem a firmeza à pele através do estímulo natural de colágeno e melhora da circulação profunda.",
  },
  {
    category: "Retenção e Detox",
    title: "Drenagem Método Paloma Lídia",
    desc: "Protocolo exclusivo de desobstrução linfática que reduz o inchaço, elimina toxinas e proporciona leveza imediata.",
  },
  {
    category: "Bem-estar corporal",
    title: "Liberação de Tensões",
    desc: "Massagens terapêuticas e relaxantes que cuidam da saúde muscular nas costas e ombros, aliando estética e alívio.",
  },
  {
    category: "Personalizado",
    title: "Plano de Autocuidado",
    desc: "Direcionamento completo para manutenção dos resultados em casa, com indicação de ativos e hábitos específicos.",
  }
];

export default function ProtocolosPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-stone-50 pt-40 pb-24">
        <section className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <span className="text-stone-gold uppercase tracking-[0.3em] font-bold text-[10px] block mb-4">Estratégias Sob Medida</span>
            <h1 className="font-serif text-5xl md:text-7xl text-stone-900 mb-8 tracking-tight">Protocolos</h1>
            <p className="text-stone-600 font-light text-xl max-w-3xl mx-auto leading-relaxed italic">
              Não acreditamos em tratamentos isolados. Nossos protocolos são jornadas desenhadas para entregar o máximo de resultado com segurança e naturalidade.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {protocols.map((protocol, i) => (
              <motion.div 
                key={protocol.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white p-10 rounded-[2rem] border border-stone-100 shadow-[0_10px_40px_-15px_rgba(44,40,36,0.05)] hover:shadow-[0_20px_50px_-15px_rgba(44,40,36,0.1)] transition-all duration-300 flex flex-col group"
              >
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-stone-300 group-hover:text-stone-gold transition-colors mb-6 block">
                  {protocol.category}
                </span>
                <h3 className="font-serif text-2xl text-stone-900 mb-4">{protocol.title}</h3>
                <p className="text-stone-500 font-light leading-relaxed flex-grow text-sm">
                  {protocol.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
      <CTAFooter />
    </>
  );
}
