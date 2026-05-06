'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const METHOD_STEPS = [
  {
    id: "01",
    title: "Escuta e avaliação",
    desc: "Tudo começa entendendo sua rotina, histórico, queixas e o que você deseja melhorar no seu contorno corporal.",
  },
  {
    id: "02",
    title: "Mapeamento corporal",
    desc: "A análise considera biotipo, densidade de gordura, níveis de flacidez e retenção hídrica, sem promessas irreais.",
  },
  {
    id: "03",
    title: "Protocolo personalizado",
    desc: "Desenhamos um plano claro, focado em reduzir medidas, tratar celulite ou acelerar sua recuperação pós-cirúrgica.",
  },
  {
    id: "04",
    title: "Acompanhamento",
    desc: "As sessões são ajustadas conforme sua evolução, garantindo que o seu corpo responda bem ao estímulo.",
  },
  {
    id: "05",
    title: "Autocuidado",
    desc: "O resultado se mantém com nossos direcionamentos para a sua rotina e a continuidade dos cuidados em casa.",
  }
];

const PROFILE_POINTS = [
  { id: "01", cx: 50, cy: 15 }, // Escuta
  { id: "02", cx: 30, cy: 40 }, // Mapeamento
  { id: "03", cx: 50, cy: 55 }, // Protocolo
  { id: "04", cx: 65, cy: 75 }, // Acompanhamento
  { id: "05", cx: 45, cy: 90 }, // Autocuidado
];

export default function MetodoProporcao() {
  const [hoveredStep, setHoveredStep] = useState<string | null>(null);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
  };

  return (
    <section id="metodo" className="relative bg-stone-950 py-24 md:py-32 xl:py-40 text-stone-50 overflow-hidden">
      
      {/* Background premium */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-stone-900/40 via-stone-950 to-stone-950 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-stone-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* LADO ESQUERDO: Ilustração SVG + Texto de Apoio */}
        <div className="order-2 lg:order-1 relative w-full flex flex-col justify-center items-center lg:items-start max-w-lg mx-auto lg:mx-0 lg:max-w-none">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="w-full aspect-square max-w-[400px] xl:max-w-[500px] mb-8 relative"
          >
            {/* Brilho Fundo */}
            <div className="absolute inset-0 bg-stone-gold/10 rounded-full blur-[80px] pointer-events-none" />

            <svg viewBox="0 0 100 100" className="w-full h-full relative z-10" fill="none" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              
              {/* Linha abstrata do corpo feminino Mapeamento */}
              <motion.path 
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.5 }}
                viewport={{ once: true }}
                transition={{ duration: 2.5, ease: "easeInOut" }}
                d="M 40 10 C 35 20 25 35 30 50 C 35 65 40 70 30 90 M 60 10 C 65 20 75 35 70 50 C 65 65 60 70 70 90"
                className="text-stone-300"
              />

              {/* Cintura / Centro */}
              <motion.path 
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.3 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.8 }}
                d="M 30 50 C 40 55 60 55 70 50"
                className="text-stone-400"
              />

              {/* Contorno interno */}
              <motion.path 
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.2 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 1.2 }}
                d="M 45 25 C 45 40 55 40 55 25 M 35 75 C 45 65 55 65 65 75"
                className="text-stone-500"
              />

              {/* Linhas de Proporção Matemáticas */}
              <motion.path 
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.15 }}
                viewport={{ once: true }}
                transition={{ duration: 2, delay: 1.5 }}
                d="M 20 50 L 80 50 M 50 10 L 50 90 M 25 30 L 75 30"
                strokeDasharray="1 3"
                className="text-stone-gold"
              />

              {/* Pontos Interativos Sutis */}
              {PROFILE_POINTS.map((point) => {
                const isHovered = hoveredStep === point.id;
                return (
                  <motion.g key={`point-${point.id}`} className="transition-all duration-300">
                    <circle 
                      cx={point.cx} 
                      cy={point.cy} 
                      r="1.5" 
                      className={`transition-colors duration-500 ${isHovered ? 'fill-stone-gold' : 'fill-stone-600'}`} 
                    />
                    {isHovered && (
                      <circle 
                        cx={point.cx} 
                        cy={point.cy} 
                        r="4" 
                        className="fill-stone-gold/20 animate-ping" 
                      />
                    )}
                  </motion.g>
                );
              })}
            </svg>
          </motion.div>

        </div>

        {/* LADO DIREITO: Título, Intro e Etapas */}
        <div className="order-1 lg:order-2 flex flex-col justify-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12 text-center lg:text-left"
          >
            <span className="text-[10px] tracking-[0.4em] uppercase text-stone-gold font-bold mb-4 flex items-center justify-center lg:justify-start gap-2">
              <span className="w-4 h-px bg-stone-gold/60"></span> O Método em ação
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-5xl text-white leading-[1.1] mb-6">
              O resultado não vem de um procedimento isolado, mas de uma <span className="italic font-light text-stone-gold">estratégia.</span>
            </h2>
            <p className="text-stone-400 font-light text-base md:text-lg leading-relaxed">
              O Protocolo de Proporção Natural desenha um caminho contínuo para sua autoestima, cuidando das proporções, curvas e saúde do seu corpo. A verdadeira transformação acontece quando aliamos técnica apurada, visão estética emoldurada e respeito às suas formas inatas.
            </p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            className="space-y-4 md:space-y-6"
          >
            {METHOD_STEPS.map((step) => (
              <motion.div 
                key={step.id}
                variants={itemVariants}
                onMouseEnter={() => setHoveredStep(step.id)}
                onMouseLeave={() => setHoveredStep(null)}
                className={`p-6 md:p-8 rounded-2xl border transition-all duration-300 ${
                  hoveredStep === step.id 
                    ? 'bg-stone-900/80 border-stone-700 shadow-lg' 
                    : 'bg-stone-900/30 border-stone-800/50 hover:bg-stone-900/60'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-6">
                  <span className={`text-2xl md:text-3xl font-serif font-light transition-colors duration-300 ${
                    hoveredStep === step.id ? 'text-stone-gold' : 'text-stone-600'
                  }`}>
                    {step.id}
                  </span>
                  <div>
                    <h3 className={`text-lg md:text-xl font-medium mb-2 transition-colors duration-300 ${
                      hoveredStep === step.id ? 'text-stone-100' : 'text-stone-300'
                    }`}>
                      {step.title}
                    </h3>
                    <p className={`font-light leading-relaxed transition-colors duration-300 ${
                      hoveredStep === step.id ? 'text-stone-300' : 'text-stone-500'
                    }`}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Final */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 text-center lg:text-left"
          >
            <a 
              href="#quiz" 
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-transparent border border-stone-700 text-stone-300 hover:text-white hover:border-stone-gold uppercase tracking-widest text-xs font-bold rounded-full transition-all duration-300 group"
            >
              Iniciar Análise Estética <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
  
