'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import Image from 'next/image';
import { GraduationCap, MapPin, Building2, ShieldCheck, ArrowRight, BookOpen } from 'lucide-react';
import { professionalConfig } from '@/lib/config';

const AUTHORITIES = [
  {
    icon: <GraduationCap className="w-5 h-5" />,
    title: "Esteticista e Cosmetóloga",
    desc: "Formação técnica superior focada em resultados verdadeiros, saúde estética e bem-estar corporal."
  },
  {
    icon: <Building2 className="w-5 h-5" />,
    title: "Especialista Corporal",
    desc: "Foco integral em tratamentos de gordura localizada, pós-operatório e estética avançada."
  },
  {
    icon: <MapPin className="w-5 h-5" />,
    title: "Praia Grande, SP",
    desc: "Atendimento presencial em ambiente boutique, focado no seu acolhimento e privacidade."
  },
  {
    icon: <ShieldCheck className="w-5 h-5" />,
    title: "+8 anos de Experiência",
    desc: "Mais de oito anos transformando a autoestima de mulheres através de protocolos seguros e eficientes."
  }
];

// Palavras flutuantes que circundam a imagem
const FLOATING_WORDS = [
  { text: "Autoestima", style: "top-10 -left-6 md:-left-12 opacity-80" },
  { text: "Estratégia", style: "top-1/4 -right-8 md:-right-16 opacity-60 delay-100" },
  { text: "Cuidado", style: "bottom-1/3 -left-4 md:-left-10 opacity-70 delay-200" },
  { text: "Evolução", style: "bottom-10 right-4 md:right-10 opacity-75 delay-400" },
  { text: "Autocuidado", style: "bottom-24 -right-6 md:-right-14 opacity-90 delay-300" },
  { text: "Confiança", style: "-top-4 right-10 opacity-50 delay-500" },
];

export default function AutoridadePalomaLidia() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  
  return (
    <section 
      id="a-clinica" 
      ref={containerRef}
      className="py-32 md:py-48 bg-ivory relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-r from-transparent via-stone-gold/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 lg:gap-32 items-center">
        
        {/* Lado Esquerdo - A Imagem */}
        <div className="relative order-2 md:order-1">
           {/* Floating Words Background */}
           <div className="absolute inset-0 z-0 pointer-events-none">
             {FLOATING_WORDS.map((word, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1, delay: i * 0.15 }}
                  className={`absolute font-serif italic text-stone-300 text-2xl md:text-3xl lg:text-4xl select-none ${word.style}`}
                >
                  {word.text}
                </motion.div>
             ))}
           </div>

           <motion.div 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="relative aspect-[3/4] md:aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl z-10 border border-stone-200/50"
           >
              <motion.div style={{ y: imgY }} className="absolute inset-0 -top-[15%] h-[130%]">
                <Image 
                  src="https://picsum.photos/seed/paloma-lidia-perfil/800/1000" 
                  alt={`${professionalConfig.name} - Esteticista e Cosmetóloga`} 
                  fill 
                  className="object-cover grayscale"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              
              <div className="absolute inset-0 bg-stone-gold/5 mix-blend-multiply" />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-10 left-10 right-10 text-stone-50">
                <div className="flex items-center gap-3 mb-3">
                   <div className="h-px w-8 bg-stone-gold/60" />
                   <p className="text-[10px] tracking-widest uppercase font-bold text-stone-gold">Esteticista e Cosmetóloga</p>
                </div>
                <h3 className="font-serif text-3xl">Autoestima real<br/>com estratégia clínica.</h3>
              </div>
           </motion.div>
           
           <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-stone-gold/10 rounded-full blur-[60px] -z-10" />
        </div>

        {/* Lado Direito - O Racional */}
        <div className="relative order-1 md:order-2 space-y-12">
           <motion.div
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
           >
              <span className="text-stone-400 text-[10px] font-bold uppercase tracking-[0.4em] mb-4 block">Sobre a {professionalConfig.shortName}</span>
              <h2 className="font-serif text-5xl lg:text-7xl text-stone-900 leading-tight mb-8">
                Cuidado que<br/>respeita a sua <br/>
                <span className="italic font-light text-stone-gold">história e seu corpo.</span>
              </h2>
              
              <div className="space-y-6 text-stone-600 font-light text-base md:text-lg leading-relaxed">
                <p>
                  Sou esteticista e cosmetóloga apaixonada por transformar vidas através do autocuidado. Com mais de 8 anos de experiência, entendi que a estética não é sobre seguir padrões, mas sobre encontrar o equilíbrio que te faz sentir bem no próprio corpo.
                </p>
                <p>
                  Minha atuação é pautada na ciência e no planejamento individualizado. Especialista em <strong>gordura localizada e pós-operatório</strong>, e graduanda em Biomedicina, entrego protocolos seguros que aliam técnica avançada e acolhimento humano.
                </p>
              </div>
           </motion.div>

           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8, delay: 0.2 }}
             className="grid sm:grid-cols-2 gap-6 pt-4"
           >
             {AUTHORITIES.map((auth, idx) => (
                <div key={idx} className="bg-white p-6 rounded-3xl border border-stone-200/50 shadow-sm hover:border-stone-gold/40 transition-colors group">
                   <div className="w-10 h-10 rounded-full bg-stone-50 border border-stone-100 flex items-center justify-center text-stone-400 mb-4 group-hover:bg-stone-gold/10 group-hover:text-stone-gold group-hover:border-stone-gold/20 transition-all">
                     {auth.icon}
                   </div>
                   <h4 className="font-serif text-lg text-stone-900 mb-2">{auth.title}</h4>
                   <p className="text-sm font-light text-stone-500 leading-relaxed">{auth.desc}</p>
                </div>
             ))}
           </motion.div>

           <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8, delay: 0.4 }}
             className="pt-6"
           >
              <div className="p-6 md:p-8 bg-stone-900 rounded-[2.5rem] relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="absolute top-0 right-0 w-32 h-32 bg-stone-gold/20 rounded-full blur-[40px]" />
                
                <div className="relative z-10 max-w-sm">
                  <p className="text-stone-300 font-serif text-xl italic mb-1">&quot;Meu trabalho não é criar rostos padronizados. É devolver a firmeza, as luzes e as sombras do seu rosto para que você se reconheça em sua versão mais sofisticada e natural.&quot;</p>
                  <p className="text-stone-500 text-[10px] uppercase tracking-widest font-bold">— {professionalConfig.shortName}</p>
                </div>
                
                <a 
                  href={`https://wa.me/${professionalConfig.whatsappNumber}?text=${encodeURIComponent(`Olá, ${professionalConfig.shortName}. Vim pelo site e gostaria de agendar uma avaliação estética.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 shrink-0 w-14 h-14 bg-stone-gold text-stone-950 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300"
                  aria-label="Agendar Avaliação"
                >
                  <ArrowRight className="w-6 h-6 -rotate-45" />
                </a>
              </div>
           </motion.div>
           
        </div>
      </div>
    </section>
  );
}
