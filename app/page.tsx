'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import CTAFooter from '@/components/CTAFooter';
import Image from 'next/image';
import QuizAvaliacao from '@/components/QuizAvaliacao';
import MetodoProporcao from '@/components/MetodoProporcao';
import QueixasSolucoes from '@/components/QueixasSolucoes';
import MapaCorporal from '@/components/MapaCorporal';

import JornadaExperiencia from '@/components/JornadaExperiencia';
import FAQPremium from '@/components/FAQPremium';
import Hero from '@/components/Hero';
import ManifestoNaturalidade from '@/components/ManifestoNaturalidade';

import AutoridadePalomaLidia from '@/components/AutoridadePalomaLidia';
import SecaoAntesDepois from '@/components/SecaoAntesDepois';
import Tratamentos from '@/components/Tratamentos';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ShieldCheck, Heart, Sparkles, MapPin, Feather, Target, AlertCircle, Plus, Minus, ArrowRight, Eye, UserCheck, XCircle, MousePointer2, Microscope, CheckCircle2 } from 'lucide-react';
import { useRef, useState } from 'react';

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

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="flex-grow pt-20">
        
        {/* 1. HERO CINEMATOGRÁFICO */}
        <Hero />

        {/* 2. DOR E ACOLHIMENTO */}
        <section className="py-32 bg-ivory">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-12">
              <FadeIn>
                <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-stone-900 leading-tight">
                  Você sente que está se cuidando <br/><span className="italic font-light text-stone-gold">menos do que gostaria?</span>
                </h2>
              </FadeIn>
              <div className="space-y-8 text-stone-700 font-light text-xl leading-relaxed">
                 <p className="border-l-2 border-stone-gold/20 pl-8">
                   A rotina, o cansaço, mudanças no corpo, gordura localizada e processos pós-cirúrgicos podem afetar a autoestima. A avaliação estética existe para entender sua realidade e criar um protocolo possível, seguro e personalizado.
                 </p>
                 <ul className="pl-8 space-y-4 text-base md:text-lg">
                   <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-stone-gold/60 shrink-0" /> Gordura localizada e perda de contorno</li>
                   <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-stone-gold/60 shrink-0" /> Inchaço e retenção de líquidos</li>
                   <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-stone-gold/60 shrink-0" /> Desconfortos no pós-operatório</li>
                   <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-stone-gold/60 shrink-0" /> Pele sem viço ou ressecada</li>
                   <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-stone-gold/60 shrink-0" /> Falta de tempo para o autocuidado</li>
                 </ul>
              </div>
            </div>
            <div className="relative aspect-square">
               <div className="absolute inset-0 bg-stone-100 rounded-full animate-slow-spin-p" />
               <Image 
                 src="https://picsum.photos/seed/paloma-cuidado-corpo/1000/1000" 
                 alt="Cuidado Estético e Autoestima" 
                 fill 
                 className="object-cover rounded-full p-4 grayscale"
                 referrerPolicy="no-referrer"
               />
            </div>
          </div>
        </section>

        {/* 3. MANIFESTO DE NATURALIDADE (Fusão Manifesto + Ética) */}
        <ManifestoNaturalidade />

        {/* 4. MÉTODO PROPORÇÃO NATURAL */}
        <MetodoProporcao />

        {/* 5. O QUE VOCÊ DESEJA MELHORAR? (Queixas + Soluções) */}
        <QueixasSolucoes />

        {/* 6. MAPA CORPORAL */}
        <MapaCorporal />

        {/* 7. A EXPERIÊNCIA DA PALOMA LÍDIA */}
        <JornadaExperiencia />

        {/* 8. AUTORIDADE DA PALOMA LÍDIA */}
        <AutoridadePalomaLidia />

        {/* 9. TRATAMENTOS */}
        <Tratamentos />

        {/* 10. RESULTADOS INTERATIVOS (ANTES/DEPOIS) */}
        <SecaoAntesDepois />

        {/* 10. QUIZ: ANÁLISE INICIAL */}
        <section id="quiz" className="py-32 bg-ivory relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-stone-gold/20" />
          <div className="max-w-4xl mx-auto px-6">
             <FadeIn className="mb-20 text-center">
               <span className="text-xs tracking-[0.4em] uppercase text-stone-gold font-bold mb-4 block">Experiência Digital</span>
               <h2 className="font-serif text-5xl md:text-7xl text-stone-900 mb-8 leading-tight">Análise Estética Inicial</h2>
               <p className="mt-8 text-stone-600 font-light text-xl leading-relaxed max-w-2xl mx-auto italic">O primeiro passo é entender o que você busca. Preencha nossa análise rápida para direcionarmos sua avaliação.</p>
             </FadeIn>
             <FadeIn delay={0.2}>
               <div className="shadow-[0_40px_100px_-20px_rgba(44,40,36,0.1)] rounded-[3rem] overflow-hidden bg-white border border-stone-200/50">
                 <QuizAvaliacao />
               </div>
             </FadeIn>
          </div>
        </section>

        {/* 13. FAQ */}
        <FAQPremium />

      </main>
      
      <CTAFooter />
    </>
  );
}

