'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { professionalConfig } from '@/lib/config';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={containerRef} className="relative w-full h-[100dvh] min-h-[700px] overflow-hidden bg-ivory flex flex-col">
      
      {/* Background Image with Cinematic Pan and Parallax */}
      <motion.div
        initial={{ scale: 1.1, filter: 'blur(10px)' }}
        animate={{ scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 2, ease: "easeOut" }}
        style={{ y, scale, opacity }}
        className="absolute inset-0 z-0 origin-center"
      >
        <div className="absolute inset-0 bg-stone-950/40 mix-blend-multiply z-10 transition-colors duration-1000" />
        <Image
          src="https://picsum.photos/seed/paloma-pele-corpo-estetica/1920/1080"
          alt="Estética Corporal e Facial"
          fill
          className="object-cover grayscale"
          priority
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent z-10 opacity-80" />
      </motion.div>

      <div className="relative z-10 flex-grow flex items-center justify-center pt-20">
        <div className="max-w-7xl mx-auto px-6 w-full mt-20 md:mt-0">
          <div className="max-w-4xl">
            
            {/* Tagline / Concept */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-3 mb-8"
            >
              <motion.div 
                initial={{ width: 0 }} animate={{ width: 32 }} transition={{ duration: 0.8, delay: 0.5 }}
                className="h-px bg-stone-gold/50" 
              />
              <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-stone-gold font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> Técnica e Naturalidade
              </span>
            </motion.div>

            {/* Headline */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-[1.1] tracking-tighter mb-8 overflow-hidden">
              <motion.span 
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
              >
                {professionalConfig.heroTitle}
              </motion.span>
            </h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
              className="text-lg md:text-xl text-stone-300 font-light max-w-2xl leading-relaxed mb-10"
            >
              {professionalConfig.heroSubtitle}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row gap-4 mb-10"
            >
              <a href={`https://wa.me/${professionalConfig.whatsappNumber}?text=${encodeURIComponent(`Olá, ${professionalConfig.shortName}. Vim pelo site e gostaria de agendar uma avaliação estética.`)}`} target="_blank" rel="noopener noreferrer" className="px-8 py-4 md:py-5 bg-stone-gold text-stone-950 uppercase tracking-widest text-xs font-bold rounded-full hover:bg-stone-100 transition-all duration-500 shadow-[0_0_0_rgba(212,175,55,0)] hover:shadow-[0_10px_30px_rgba(212,175,55,0.4)] hover:-translate-y-1 flex items-center justify-center gap-2 group">
                Agendar avaliação estética <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#protocolos" className="px-8 py-4 md:py-5 bg-transparent border border-stone-500/50 text-stone-50 uppercase tracking-widest text-xs font-bold rounded-full hover:border-stone-gold hover:text-stone-gold transition-all duration-300 flex items-center justify-center backdrop-blur-sm">
                Conhecer Protocolos
              </a>
            </motion.div>

            {/* Microproofs */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="flex flex-wrap items-center gap-2 text-stone-400 text-[10px] md:text-xs tracking-wider uppercase font-medium"
            >
              <CheckCircle2 className="w-4 h-4 text-stone-gold/50" />
              {professionalConfig.name} • Estética em {professionalConfig.location} • Especialista em gordura localizada e pós-operatório • +8 anos gerando resultados e autoestima
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
