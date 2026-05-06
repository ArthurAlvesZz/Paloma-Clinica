'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';

export default function ManifestoNaturalidade() {
  return (
    <section id="manifesto" className="py-32 lg:py-40 bg-stone-900 text-stone-50 relative overflow-hidden">
      {/* Background sutil */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-stone-gold/20 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-stone-800/20 via-stone-900 to-stone-900 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center relative z-10">
        
        {/* Lado Esquerdo: Manifesto */}
        <div className="space-y-10 order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-stone-gold font-bold"> O Manifesto</span>
            <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-tight mt-6">
              Seu corpo tem uma história. <br/>
              <span className="italic font-light text-stone-gold">Seu cuidado precisa ter estratégia.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-xl md:text-2xl text-stone-300 font-light leading-relaxed">
              Protocolos estéticos não devem ser genéricos. Eles precisam respeitar sua rotina, seu corpo e seus objetivos.
            </p>
            <p className="text-stone-400 font-light text-lg">
              Na Paloma Lídia Clínica, cada cuidado começa com uma avaliação individual. O objetivo é compreender suas linhas, estruturas e qual caminho faz sentido para realçar sua autoconfiança de forma saudável.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="pt-4"
          >
            <a 
              href="#metodo" 
              className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-stone-50 hover:text-stone-gold transition-colors group"
            >
              Entender a Proporção Natural
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>

        {/* Lado Direito: Imagem e Evitamos/Buscamos */}
        <div className="relative order-1 lg:order-2 space-y-12">
          
          {/* Imagem Editorial */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative aspect-[4/3] rounded-[2rem] overflow-hidden"
          >
            <div className="absolute inset-0 bg-stone-900/20 mix-blend-multiply z-10" />
            <Image 
               src="https://picsum.photos/seed/paloma-lidia-manifesto/800/600" 
               alt="Corpo Estético e Saúde" 
              fill 
              className="object-cover grayscale contrast-125 opacity-80"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Comparativo de Postura */}
          <div className="grid sm:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
               <h4 className="flex items-center gap-2 text-stone-400 uppercase tracking-widest text-xs font-bold mb-6 border-b border-stone-800 pb-4">
                 <XCircle className="w-4 h-4" /> O que evitamos
               </h4>
               <ul className="space-y-4 text-stone-500 font-light text-sm leading-relaxed">
                 <li className="relative pl-4 before:absolute before:left-0 before:top-2 before:w-1.5 before:h-px before:bg-stone-700">Protocolos generalizados que ignoram seu biotipo</li>
                 <li className="relative pl-4 before:absolute before:left-0 before:top-2 before:w-1.5 before:h-px before:bg-stone-700">Promessas milagrosas sem fundamentação</li>
                 <li className="relative pl-4 before:absolute before:left-0 before:top-2 before:w-1.5 before:h-px before:bg-stone-700">Falta de acompanhamento durante sua evolução</li>
               </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
               <h4 className="flex items-center gap-2 text-stone-300 uppercase tracking-widest text-xs font-bold mb-6 border-b border-stone-700 pb-4">
                 <CheckCircle2 className="w-4 h-4 text-stone-gold" /> O que buscamos
               </h4>
               <ul className="space-y-4 text-stone-300 font-light text-sm leading-relaxed">
                 <li className="relative pl-4 before:absolute before:left-0 before:top-2 before:w-1.5 before:h-px before:bg-stone-gold">Avaliação detalhada, escuta ativa e acolhimento</li>
                 <li className="relative pl-4 before:absolute before:left-0 before:top-2 before:w-1.5 before:h-px before:bg-stone-gold">Estratégias personalizadas e resultados reais</li>
                 <li className="relative pl-4 before:absolute before:left-0 before:top-2 before:w-1.5 before:h-px before:bg-stone-gold">Cuidado contínuo com sua saúde e autoestima</li>
               </ul>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
