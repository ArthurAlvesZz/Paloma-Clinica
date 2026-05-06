'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Sparkles } from 'lucide-react';
import Image from 'next/image';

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

const categorias = [
  {
    id: 'gordura-localizada',
    nome: 'Gordura Localizada',
    tratamentos: [
      { nome: 'Associação Inteligente', desc: 'Combinação de tecnologias de ponta com terapias manuais para acelerar o processo de apoptose (quebra) da gordura.' },
      { nome: 'Remodelagem Corporal', desc: 'Foco em áreas de difícil acesso (flancos, papada corpórea, culotes) para redesenhar o contorno de forma harmônica.' }
    ],
    imagem: 'https://picsum.photos/seed/paloma-gordura/800/1000'
  },
  {
    id: 'pos-operatorio',
    nome: 'Pós-Operatório',
    tratamentos: [
      { nome: 'Drenagem Linfática Especializada', desc: 'Terapias manuais suaves e precisas para redução de edemas e alívio imediato no pós-cirúrgico.' },
      { nome: 'Prevenção de Fibroses', desc: 'Intervenção estratégica e ultrassônica para garantir que o tecido cicatrize com maleabilidade e sem nodulações indesejadas.' },
      { nome: 'Acompanhamento Contínuo', desc: 'Otimização dos resultados do cirurgião, conferindo segurança no processo de recuperação até a alta estética.' }
    ],
    imagem: 'https://picsum.photos/seed/paloma-pos-operatorio/800/1000'
  },
  {
    id: 'flacidez-celulite',
    nome: 'Flacidez e Celulite',
    tratamentos: [
      { nome: 'Estímulo de Colágeno', desc: 'Bioestimuladores corporais e radiofrequência para reestruturar as fibras elásticas e devolver o tônus à pele.' },
      { nome: 'Tratamento de Nodulações', desc: 'Atuação na causa principal da celulite, melhorando a microcirculação e uniformizando a textura da região afetada.' }
    ],
    imagem: 'https://picsum.photos/seed/paloma-flacidez/800/1000'
  },
  {
    id: 'prevencao-bem-estar',
    nome: 'Drenagem e Relaxamento',
    tratamentos: [
      { nome: 'Drenagem de Retenção Hídrica', desc: 'Para mulheres que sofrem com peso nas pernas e inchaço constante. Estimula intensamente o sistema linfático.' },
      { nome: 'Massagem Relaxante e Terapêutica', desc: 'Foco em descompressão muscular, alivio de tensão e melhora do estresse corporal e mental acumulados.' },
      { nome: 'Protocolo Assinatura', desc: 'Uma mistura de técnicas exclusivas para desenhar o corpo enquanto promove profundo relaxamento sistêmico.' }
    ],
    imagem: 'https://picsum.photos/seed/paloma-bem-estar/800/1000'
  }
];

export default function Tratamentos() {
  const [categoriaAtiva, setCategoriaAtiva] = useState(categorias[0]);

  return (
    <section id="tratamentos" className="py-24 md:py-40 bg-stone-50 border-y border-stone-200">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Cabeçalho */}
        <FadeIn className="text-center mb-16 md:mb-24">
          <span className="text-xs font-bold tracking-[0.4em] uppercase text-stone-gold mb-4 inline-block">Portfólio Clínico</span>
          <h2 className="font-serif text-3xl md:text-5xl text-stone-900 leading-tight mb-8">
            Protocolos especializados para <br className="hidden md:block"/> a melhora contínua do <span className="italic font-light">seu corpo.</span>
          </h2>
          <p className="text-stone-600 font-light text-lg md:text-xl max-w-2xl mx-auto">
            Da gordura localizada ao pós-operatório avançado, avaliados com técnica, responsabilidade e segurança.
          </p>
        </FadeIn>

        <div className="grid lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20 items-start">
          
          {/* Navegação de Abas (Mobile: scroll horizontal) */}
          <div className="flex lg:flex-col overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 hide-scrollbar gap-2 lg:gap-4 sticky top-32 z-10">
            {categorias.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategoriaAtiva(cat)}
                className={`whitespace-nowrap lg:whitespace-normal text-left px-6 py-4 rounded-full lg:rounded-2xl transition-all duration-500 font-medium tracking-wide border flex items-center justify-between group ${
                  categoriaAtiva.id === cat.id 
                    ? 'bg-stone-900 border-stone-900 text-stone-100 shadow-lg' 
                    : 'bg-white border-stone-200 text-stone-500 hover:border-stone-gold/50 hover:bg-stone-50/50 hover:text-stone-900'
                }`}
              >
                <span className="text-xs uppercase tracking-widest">{cat.nome}</span>
                <ChevronRight className={`w-4 h-4 hidden lg:block transition-transform duration-300 ${
                  categoriaAtiva.id === cat.id ? 'text-stone-gold translate-x-1' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
                }`} />
              </button>
            ))}
          </div>

          {/* Conteúdo da Aba */}
          <div className="relative min-h-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={categoriaAtiva.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="grid md:grid-cols-2 gap-10 items-stretch"
              >
                {/* Imagem Ilustrativa (Opcional, dá um toque premium) */}
                <div className="relative aspect-[3/4] md:aspect-auto md:h-full rounded-[2rem] overflow-hidden shadow-2xl">
                  <Image 
                    src={categoriaAtiva.imagem} 
                    alt={categoriaAtiva.nome}
                    fill
                    className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-stone-950/20" />
                </div>

                {/* Lista de Tratamentos */}
                <div className="flex flex-col justify-center space-y-8">
                  <div>
                    <h3 className="font-serif text-3xl text-stone-900 mb-2">{categoriaAtiva.nome}</h3>
                    <div className="h-px w-12 bg-stone-gold mb-8" />
                  </div>
                  
                  {categoriaAtiva.tratamentos.map((t, idx) => (
                    <motion.div 
                      key={t.nome}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + (idx * 0.1), duration: 0.5 }}
                      className="group"
                    >
                      <h4 className="text-sm font-bold tracking-widest uppercase text-stone-900 flex items-center gap-3 mb-2">
                        <Sparkles className="w-3 h-3 text-stone-gold/50 group-hover:text-stone-gold transition-colors" />
                        {t.nome}
                      </h4>
                      <p className="text-stone-600 font-light text-sm leading-relaxed pl-6">
                        {t.desc}
                      </p>
                    </motion.div>
                  ))}
                  
                  <div className="pt-8 pl-6 border-t border-stone-200 mt-8">
                    <a 
                      href="#quiz" 
                      className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-stone-900 hover:text-stone-gold transition-colors group/btn"
                    >
                      Descobrir o ideal para mim
                      <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
