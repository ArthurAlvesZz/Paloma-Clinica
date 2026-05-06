'use client';

import { useState, useRef, useEffect, MouseEvent as ReactMouseEvent, TouchEvent as ReactTouchEvent } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, ShieldAlert, ArrowRight } from 'lucide-react';

/* -------------------------------------------------------------------------- */
/*                               DADOS DOS CASOS                              */
/* -------------------------------------------------------------------------- */

const CASES = [
  {
    id: 1,
    category: "Gordura Localizada",
    title: "Redução Abdominal",
    desc: "Associação de técnicas não invasivas para redução de medidas e melhora do contorno da cintura, preservando a saúde do tecido.",
    imageBefore: "https://picsum.photos/seed/antes-corpo-1/800/1000",
    imageAfter: "https://picsum.photos/seed/depois-corpo-1/800/1000",
  },
  {
    id: 2,
    category: "Pós-Operatório",
    title: "Recuperação de Lipo",
    desc: "Cuidado especializado com foco na eliminação de edemas e prevenção de fibroses, garantindo a suavidade no resultado cirúrgico.",
    imageBefore: "https://picsum.photos/seed/antes-corpo-2/800/1000",
    imageAfter: "https://picsum.photos/seed/depois-corpo-2/800/1000",
  },
  {
    id: 3,
    category: "Flacidez",
    title: "Firmeza de Coxas",
    desc: "Estímulo de colágeno e melhora da circulação para tratar a flacidez interna das coxas e devolver tônus à região.",
    imageBefore: "https://picsum.photos/seed/antes-corpo-3/800/1000",
    imageAfter: "https://picsum.photos/seed/depois-corpo-3/800/1000",
  },
  {
    id: 4,
    category: "Celulite",
    title: "Textura de Glúteos",
    desc: "Melhora significativa do relevo cutâneo através de protocolos que tratam a fibrose da celulite e a retenção de líquidos.",
    imageBefore: "https://picsum.photos/seed/antes-corpo-4/800/1000",
    imageAfter: "https://picsum.photos/seed/depois-corpo-4/800/1000",
  },
  {
    id: 5,
    category: "Braços",
    title: "Definição do Tríceps",
    desc: "Redução da gordura focal e melhora da firmeza na região do 'tchauzinho', harmonizando a parte superior do corpo.",
    imageBefore: "https://picsum.photos/seed/antes-corpo-5/800/1000",
    imageAfter: "https://picsum.photos/seed/depois-corpo-5/800/1000",
  },
  {
    id: 6,
    category: "Global",
    title: "Remodelagem Corporal",
    desc: "O Protocolo de Proporção Natural aplicado ao corpo todo: redução de medidas, drenagem e firmeza em uma visão estratégica.",
    imageBefore: "https://picsum.photos/seed/antes-corpo-6/800/1000",
    imageAfter: "https://picsum.photos/seed/depois-corpo-6/800/1000",
  }
];

/* -------------------------------------------------------------------------- */
/*                            COMPONENTE PRINCIPAL                            */
/* -------------------------------------------------------------------------- */

export default function SecaoAntesDepois() {
  const [activeCase, setActiveCase] = useState(0);
  const currentCase = CASES[activeCase];

  return (
    <section className="py-32 md:py-48 bg-stone-50 overflow-hidden" id="resultados">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* CABEÇALHO */}
        <div className="text-center mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-stone-gold font-bold mb-4 block">
              Casos Clínicos
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-stone-900 leading-tight mb-6">
              Resultados de um <br className="hidden md:block"/>
              <span className="italic font-light text-stone-gold">projeto coerente.</span>
            </h2>
            <p className="text-stone-500 font-light text-base max-w-2xl mx-auto leading-relaxed">
              A verdadeira excelência não mora em milagres ou antes e depois instantâneos irreais. Ela mora na dedicação, protocolo associado com maestria e uma rotina alinhada. Deslize para visualizar o poder de uma estratégia focada no seu bem-estar e estética.
            </p>
          </motion.div>
        </div>

        {/* NAVEGAÇÃO / FILTROS */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {CASES.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setActiveCase(idx)}
              className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-widest font-bold transition-all duration-300 ${
                activeCase === idx 
                  ? 'bg-stone-900 text-stone-50 shadow-md' 
                  : 'bg-white border text-stone-500 hover:border-stone-gold hover:text-stone-gold'
              }`}
              aria-pressed={activeCase === idx}
            >
              {item.category}
            </button>
          ))}
        </div>

        {/* CONTEÚDO (GRID SLIDER + TEXTO) */}
        <div className="grid lg:grid-cols-[1fr_400px] gap-12 lg:gap-20 items-center">
          
          {/* O SLIDER */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentCase.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-full"
              >
                <ImageComparisonSlider 
                  imageBefore={currentCase.imageBefore} 
                  imageAfter={currentCase.imageAfter} 
                  alt={currentCase.title}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* DESCRIÇÃO DO CASO */}
          <div className="space-y-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentCase.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <div className="w-12 h-px bg-stone-gold/60 mb-6" />
                <span className="text-[10px] tracking-[0.2em] font-bold text-stone-400 uppercase block mb-2">Estudo de Caso</span>
                <h3 className="font-serif text-3xl md:text-4xl text-stone-900 mb-6">{currentCase.title}</h3>
                <p className="font-light text-stone-600 text-lg leading-relaxed">
                  {currentCase.desc}
                </p>
                <div className="mt-12 flex items-start gap-4 p-5 bg-stone-100 rounded-2xl border border-stone-200">
                   <ShieldAlert className="w-5 h-5 text-stone-400 shrink-0 mt-0.5" />
                   <p className="text-[10px] text-stone-500 uppercase tracking-widest leading-relaxed">
                     Aviso ético: Imagens publicadas mediante autorização. Resultados individuais podem variar conforme anatomia, técnica indicada, resposta biológica e plano de tratamento.
                   </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <motion.div 
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               viewport={{ once: true }}
               className="pt-6 flex flex-col gap-4 items-start"
            >
              <a 
                href="#avaliacao" 
                className="inline-flex justify-center items-center gap-3 w-full sm:w-auto px-8 py-4 bg-stone-900 text-stone-50 hover:bg-stone-gold transition-colors duration-300 text-xs font-bold uppercase tracking-widest rounded-full"
                aria-label="Agendar Análise Estética"
              >
                Agendar Minha Análise
                <ArrowRight className="w-4 h-4 transition-transform" />
              </a>
              
              <a 
                href="#protocolos" 
                className="inline-flex justify-center items-center gap-3 w-full sm:w-auto px-8 py-4 bg-transparent border border-stone-300 text-stone-900 hover:border-stone-gold hover:text-stone-gold transition-colors duration-300 text-xs font-bold uppercase tracking-widest rounded-full"
                aria-label="Entender a Estratégia"
              >
                Entender a Estratégia
              </a>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                           COMPONENTE DE SLIDER                             */
/* -------------------------------------------------------------------------- */

interface ImageComparisonSliderProps {
  imageBefore: string;
  imageAfter: string;
  alt: string;
}

function ImageComparisonSlider({ imageBefore, imageAfter, alt }: ImageComparisonSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isTouchDragging, setIsTouchDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: ReactMouseEvent) => {
    // No desktop (hovering), just follow the mouse
    if (typeof window !== "undefined" && window.innerWidth > 768) {
      handleMove(e.clientX);
    }
  };

  const handleTouchDrag = (e: ReactTouchEvent) => {
    if (!isTouchDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const startDrag = () => setIsTouchDragging(true);

  // Global listeners for smooth releasing on touch devices
  useEffect(() => {
    const handleTouchEnd = () => setIsTouchDragging(false);
    if (isTouchDragging) {
      window.addEventListener('touchend', handleTouchEnd);
    }
    return () => {
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isTouchDragging]);

  return (
    <div 
      className="relative aspect-[4/5] md:aspect-[3/4] lg:aspect-[4/5] w-full rounded-[2rem] overflow-hidden select-none cursor-crosshair group shadow-xl"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onTouchStart={startDrag}
      onTouchMove={handleTouchDrag}
      style={{ touchAction: 'none' }} // Impede scroll scrollbar no mobile enquanto arrasta
      role="slider"
      aria-valuenow={sliderPosition}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Imagem interativa antes e depois do tratamento"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setSliderPosition(p => Math.max(0, p - 5));
        if (e.key === 'ArrowRight') setSliderPosition(p => Math.min(100, p + 5));
      }}
    >
      {/* IMAGEM DE FUNDO (DEPOIS) */}
      <Image
        src={imageAfter}
        alt={`Depois: ${alt}`}
        fill
        className="object-cover"
        priority
        referrerPolicy="no-referrer"
      />
      
      {/* LABEL: DEPOIS */}
      <div className="absolute top-6 right-6 px-4 py-2 bg-stone-900/40 backdrop-blur-md rounded-full text-[10px] uppercase tracking-widest font-bold text-white z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        Depois
      </div>

      {/* IMAGEM DE FRENTE CORTADA (ANTES) */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
      >
        <Image
          src={imageBefore}
          alt={`Antes: ${alt}`}
          fill
          className="object-cover"
          priority
          referrerPolicy="no-referrer"
        />
        
        {/* LABEL: ANTES */}
        <div className="absolute top-6 left-6 px-4 py-2 bg-white/60 backdrop-blur-md rounded-full text-[10px] uppercase tracking-widest font-bold text-stone-900 z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          Antes
        </div>
      </div>

      {/* LINHA SEPARADORA E HANDLE */}
      <div 
        className="absolute top-0 bottom-0 w-[1px] bg-white pointer-events-none z-20 flex items-center justify-center transition-all duration-75 opacity-75"
        style={{ left: `calc(${sliderPosition}%)` }}
      >
        {/* Glow dourado da linha central para dar um ar premium ("laser scan") */}
        <div className="absolute inset-y-0 w-12 bg-stone-gold/20 blur-xl mix-blend-screen" />
        
        {/* O BOTÃO INTERATIVO */}
        <div className={`w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/50 flex items-center justify-center shadow-lg transition-transform duration-300 ${isTouchDragging ? 'scale-110' : 'scale-100 group-hover:scale-110'}`}>
           <ChevronLeft className="w-4 h-4 text-white -mr-1" />
           <ChevronRight className="w-4 h-4 text-white -ml-1" />
        </div>
      </div>

      {/* INSTRUÇÃO MOBILE */}
      <div className="md:hidden absolute bottom-6 left-0 right-0 flex justify-center pointer-events-none z-20">
         <span className="px-5 py-2 bg-stone-900/60 backdrop-blur-md rounded-full text-[10px] uppercase tracking-widest font-bold text-stone-100 shadow-sm border border-stone-800/40">
           Deslize para comparar
         </span>
      </div>
    </div>
  );
}
