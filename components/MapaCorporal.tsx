'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, ArrowRight, ScanFace, Crosshair, ChevronDown, CheckCircle2 } from 'lucide-react';

const REGIONS = [
  {
    id: "abdomen",
    nome: "Abdômen",
    queixaComum: "Sensação de inchaço constante, acúmulo de gordura resistente à dieta ou flacidez pós-gestação.",
    importancia: "É o centro de equilíbrio do corpo. A redução de medidas nesta área melhora a postura e o caimento das roupas.",
    abordagens: [
      "Associação de ultrassom e terapias manuais",
      "Drenagem focada para redução de medidas",
      "Bioestimuladores para firmeza abdominal"
    ],
    aviso: "Resultados dependem também de hábitos saudáveis associados ao protocolo. Não realizamos promessas de emagrecimento sem esforço.",
    cta: "Avaliar meu abdômen",
    x: 50,
    y: 55
  },
  {
    id: "flancos",
    nome: "Flancos (Cintura)",
    queixaComum: "A temida gordurinha lateral que marca na calça jeans ou no biquíni e não sai com facilidade.",
    importancia: "O tratamento dos flancos acentua a curva natural da cintura, devolvendo o formato em violão ao corpo.",
    abordagens: [
      "Terapias de quebra de gordura pontual",
      "Massagem modeladora de alta definição",
      "Protocolos combinados focais"
    ],
    aviso: "A sensibilidade pode ser um pouco maior nessa região durante as manobras, sendo sempre ajustada ao seu conforto.",
    cta: "Entender redução de flancos",
    x: 65,
    y: 55
  },
  {
    id: "gluteos",
    nome: "Glúteos e Culotes",
    queixaComum: "Presença de celulites (casca de laranja), flacidez ou acúmulo de gordura lateral (culote).",
    importancia: "Melhorar a oxigenação e textura dessa área traz conforto ao vestir e aumenta exponencialmente a confiança feminina.",
    abordagens: [
      "Tratamento de nodulações celulíticas",
      "Estímulo de colágeno para efeito 'lifting'",
      "Redução da gordura do culote"
    ],
    aviso: "Celulite tem graus diferentes. A avaliação determinará o tempo necessário para uma melhora visual significativa.",
    cta: "Conhecer tratamentos",
    x: 65,
    y: 70
  },
  {
    id: "pernas",
    nome: "Pernas e Coxas",
    queixaComum: "Pernas pesadas, retenção hídrica ao fim do dia ou flacidez na parte interna das coxas.",
    importancia: "Pernas leves são sinônimo de saúde vascular. O tratamento devolve o fluxo, elimina toxinas e firma o tecido.",
    abordagens: [
      "Drenagem Linfática profunda",
      "Tratamento de flacidez de terço interno",
      "Alívio terapêutico para pernas cansadas"
    ],
    aviso: "A drenagem linfática verdadeira é indolor e rítmica, diferente de massagens com força excessiva.",
    cta: "Agendar drenagem",
    x: 40,
    y: 85
  },
  {
    id: "bracos",
    nome: "Braços e Colo",
    queixaComum: "Gordurinha no do \"tchauzinho\" (tríceps) ou flacidez que impede o uso de blusas sem manga.",
    importancia: "Braços torneados e um colo liso melhoram as proporções superiores e transmitem cuidado e jovialidade.",
    abordagens: [
      "Redução focal de gordura no tríceps",
      "Estímulo tensional na região do braço",
      "Hidratação e tratamento do colo"
    ],
    aviso: "A musculação associada aos estímulos estéticos nos braços entrega os melhores e mais duradouros resultados.",
    cta: "Cuidar dos meus braços",
    x: 25,
    y: 45
  },
  {
    id: "costas",
    nome: "Dorso e Costas",
    queixaComum: "Gordurinha que salta no sutiã e tensões musculares crônicas nos ombros e costas.",
    importancia: "É impossível pensar em estética sem qualidade de vida. As costas acumulam o peso da sua rotina.",
    abordagens: [
      "Massagem relaxante com descompressão",
      "Redução das dobras da região escapular",
      "Liberação miofascial"
    ],
    aviso: "Sessões podem promover alívio imediato, mas tensões crônicas pedem um plano de cuidado recorrente.",
    cta: "Alívio e estética nas costas",
    x: 75,
    y: 40
  },
  {
    id: "pos-operatorio",
    nome: "Pós-Operatório Geral",
    queixaComum: "Inchaço extremo, dor e medo de fibrose após uma cirurgia de lipoaspiração ou abdominoplastia.",
    importancia: "O resultado da sua cirurgia depende em até 40% do seu pós-operatório. Ele não é uma opção, é uma necessidade médica.",
    abordagens: [
      "Prevenção e tratamento de fibroses",
      "Desobstrução do sistema linfático",
      "Conforto e segurança no processo de cura"
    ],
    aviso: "Pós-operatório requer especialização real. Trabalhamos em contato com a indicação médica para segurança absoluta.",
    cta: "Iniciar Pós-Operatório",
    x: 50,
    y: 65
  }
];

export default function MapaCorporal() {
  const [activeId, setActiveId] = useState(REGIONS[0].id);
  const activeRegion = REGIONS.find(r => r.id === activeId)!;

  return (
    <section id="mapa-corporal" className="py-24 md:py-40 bg-stone-950 text-stone-50 overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-stone-900 via-stone-950 to-stone-950 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Cabeçalho */}
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
           <div className="max-w-2xl">
             <span className="text-[10px] tracking-[0.4em] uppercase text-stone-gold font-bold mb-4 block flex items-center gap-2">
                <Crosshair className="w-4 h-4" /> Mapeamento Estético
             </span>
             <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
               O seu corpo tem um <span className="italic font-light text-stone-gold">mapa.</span>
             </h2>
           </div>
           <p className="text-stone-400 font-light text-lg max-w-md leading-relaxed md:text-right">
              Antes de iniciar qualquer protocolo, analisamos como cada queixa dialoga com o todo: proporções, níveis de inchaço, gordura e capacidade de regeneração celular da sua pele.
           </p>
        </div>

        {/* Desktop Layout - Mapa Interativo */}
        <div className="hidden lg:grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-24 items-start">
           
           {/* LADO ESQUERDO: Ilustração SVG Corpo */}
           <div className="relative w-full aspect-square max-w-[500px] mx-auto flex items-center justify-center">
              {/* Brilho Fundo */}
              <div className="absolute inset-0 bg-stone-gold/10 rounded-full blur-[120px] pointer-events-none" />
              
              <div className="relative w-full h-full max-w-[400px]">
                 {/* Blueprint Corpo SVG Fino e Minimalista */}
                 <svg viewBox="0 0 100 120" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {/* Cabeça e Pescoço */}
                    <path d="M 43 15 C 43 8 57 8 57 15 C 57 22 53 28 50 30 C 47 28 43 22 43 15 Z" className="text-stone-600 opacity-20" />
                    <path d="M 47 30 C 47 33 53 33 53 30" className="text-stone-600 opacity-30" />
                    
                    {/* Ombros e Braços */}
                    <path d="M 47 32 C 35 32 30 38 28 45 L 25 70 M 53 32 C 65 32 70 38 72 45 L 75 70" className="text-stone-600 opacity-30" />
                    
                    {/* Busto e Cintura */}
                    <path d="M 35 40 C 35 55 40 65 43 70 M 65 40 C 65 55 60 65 57 70" className="text-stone-600 opacity-40" />
                    <path d="M 38 52 C 45 55 55 55 62 52" className="text-stone-gold opacity-20" strokeDasharray="1 3" />
                    <path d="M 41 62 C 45 64 55 64 59 62" className="text-stone-gold opacity-20" strokeDasharray="1 3" />
                    
                    {/* Quadril e Pernas */}
                    <path d="M 43 70 C 35 75 35 85 36 100 L 38 120 M 57 70 C 65 75 65 85 64 100 L 62 120" className="text-stone-600 opacity-40" />
                    <path d="M 50 78 L 48 100 L 48 120 M 50 78 L 52 100 L 52 120" className="text-stone-600 opacity-20" />
                 </svg>

                 {/* Pontos de Interação */}
                 {REGIONS.map((region) => {
                   const isActive = activeId === region.id;
                   return (
                     <button
                       key={region.id}
                       onClick={() => setActiveId(region.id)}
                       onMouseEnter={() => setActiveId(region.id)}
                       className="absolute w-12 h-12 -translate-x-1/2 -translate-y-1/2 rounded-full focus:outline-none flex items-center justify-center group z-20 cursor-pointer"
                       style={{ left: `${region.x}%`, top: `${(region.y / 120) * 100}%` }}
                       aria-label={`Visualizar informações de: ${region.nome}`}
                     >
                       <AnimatePresence>
                         {isActive && (
                           <motion.div 
                             className="absolute inset-0 rounded-full border border-stone-gold"
                             initial={{ opacity: 0, scale: 0.8 }}
                             animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
                             exit={{ opacity: 0, scale: 0.8 }}
                             transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                           />
                         )}
                       </AnimatePresence>
                       
                       <div className={`relative w-2 h-2 rounded-full transition-all duration-300 pointer-events-none 
                         ${isActive ? 'bg-stone-gold shadow-[0_0_15px_rgba(212,175,55,0.8)] scale-[2] z-10' : 'bg-stone-500 group-hover:bg-stone-400 group-hover:scale-150'}`} 
                       />
                       
                       <div className={`absolute left-full ml-4 px-3 py-1.5 bg-stone-900/95 backdrop-blur-md border border-stone-800 rounded-full text-[10px] whitespace-nowrap uppercase tracking-widest text-stone-300 font-bold transition-all duration-300 pointer-events-none 
                         ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-3'}
                       `}>
                         {region.nome}
                       </div>
                     </button>
                   );
                 })}
              </div>
           </div>

           {/* LADO DIREITO: Painel de Informações Desktop */}
           <div className="relative min-h-[500px] flex items-center bg-stone-900/40 p-8 xl:p-12 rounded-3xl border border-stone-800/50">
              <AnimatePresence mode="wait">
                 <motion.div
                   key={activeId}
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: -10 }}
                   transition={{ duration: 0.3, ease: "easeOut" }}
                   className="w-full flex flex-col"
                 >
                    <div className="flex items-center gap-3 mb-8">
                       <ScanFace className="w-6 h-6 text-stone-gold" />
                       <h3 className="font-serif text-3xl md:text-4xl text-stone-100">{activeRegion.nome}</h3>
                    </div>

                    <div className="space-y-8 flex-grow">
                       
                       <div className="space-y-3">
                          <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-stone-500">
                             <div className="w-1 h-3 bg-stone-700/50 rounded-sm" /> Queixa Comum
                          </span>
                          <p className="text-stone-300 italic font-light leading-relaxed md:text-lg border-l border-stone-800 pl-4 py-1">
                            &ldquo;{activeRegion.queixaComum}&rdquo;
                          </p>
                       </div>

                       <div className="space-y-3">
                          <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-stone-500">
                             <div className="w-1 h-3 bg-stone-500 rounded-sm" /> Importância Corporal
                          </span>
                          <p className="text-stone-400 font-light text-sm md:text-base leading-relaxed">
                            {activeRegion.importancia}
                          </p>
                       </div>

                       <div className="space-y-4 pt-2">
                          <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-stone-gold">
                             <div className="w-1 h-3 bg-stone-gold rounded-sm" /> Possíveis Abordagens
                          </span>
                          <ul className="grid gap-3">
                             {activeRegion.abordagens.map((abordagem, i) => (
                               <li key={i} className="flex items-start gap-3 text-stone-300 font-light text-sm">
                                  <CheckCircle2 className="w-4 h-4 text-stone-700 shrink-0 mt-0.5" />
                                  {abordagem}
                               </li>
                             ))}
                          </ul>
                       </div>

                       <div className="bg-stone-950/50 p-5 rounded-2xl border border-stone-800/80 flex items-start gap-4">
                          <ShieldCheck className="w-5 h-5 text-stone-gold shrink-0" />
                          <div>
                            <span className="text-[9px] font-bold uppercase tracking-widest text-stone-500 block mb-1">Aviso Criterioso</span>
                            <p className="text-stone-400 text-xs md:text-sm font-light leading-relaxed">
                              {activeRegion.aviso}
                            </p>
                          </div>
                       </div>
                    </div>

                    <div className="mt-8 pt-6">
                       <a href="#tratamentos" className="group inline-flex items-center justify-start gap-3 text-xs font-bold uppercase tracking-widest text-stone-gold hover:text-white transition-colors duration-300 border-b border-stone-800 hover:border-stone-gold pb-1 w-max">
                         {activeRegion.cta} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                       </a>
                    </div>
                 </motion.div>
              </AnimatePresence>
           </div>
        </div>

        {/* Mobile Layout - Accordions */}
        <div className="lg:hidden space-y-4">
           {/* Hint do rosto minimalista para não perder contexto estético */}
           <div className="mb-10 opacity-40">
             <svg viewBox="0 0 100 100" className="w-32 h-32 mx-auto" fill="none" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round">
                <path d="M 43 15 C 43 8 57 8 57 15 C 57 22 53 28 50 30 C 47 28 43 22 43 15 Z" className="text-stone-600" />
                <path d="M 47 30 C 47 33 53 33 53 30" className="text-stone-600" />
                <path d="M 35 40 C 35 55 40 65 43 70 M 65 40 C 65 55 60 65 57 70" className="text-stone-600" />
             </svg>
             <p className="text-center text-[10px] uppercase tracking-widest text-stone-500 mt-4">Aperte para explorar as regiões</p>
           </div>

           {REGIONS.map((region) => {
             const isOpen = activeId === region.id;
             return (
               <div key={`mob-${region.id}`} className={`border text-left rounded-2xl overflow-hidden transition-colors duration-300 ${isOpen ? 'bg-stone-900/60 border-stone-700' : 'bg-stone-900/20 border-stone-800'}`}>
                 <button
                   onClick={() => setActiveId(isOpen ? '' : region.id)}
                   className="w-full flex items-center justify-between p-5 md:p-6"
                 >
                   <span className={`font-serif text-xl md:text-2xl transition-colors ${isOpen ? 'text-stone-gold' : 'text-stone-300'}`}>
                     {region.nome}
                   </span>
                   <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180 text-stone-gold' : 'text-stone-600'}`} />
                 </button>
                 
                 <AnimatePresence initial={false}>
                   {isOpen && (
                     <motion.div
                       initial={{ height: 0, opacity: 0 }}
                       animate={{ height: 'auto', opacity: 1 }}
                       exit={{ height: 0, opacity: 0 }}
                       transition={{ duration: 0.3 }}
                       className="overflow-hidden"
                     >
                       <div className="p-5 md:p-6 pt-0 space-y-6">
                         
                         <div className="space-y-2">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-stone-500">Queixa Comum</span>
                            <p className="text-stone-300 italic font-light text-sm">
                              &ldquo;{region.queixaComum}&rdquo;
                            </p>
                         </div>

                         <div className="space-y-2">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-stone-500">Importância Corporal</span>
                            <p className="text-stone-400 font-light text-sm">
                              {region.importancia}
                            </p>
                         </div>

                         <div className="space-y-3">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-stone-gold">Abordagens</span>
                            <ul className="grid gap-2">
                               {region.abordagens.map((abordagem, i) => (
                                 <li key={i} className="flex items-start gap-2 text-stone-300 font-light text-sm">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-stone-600 shrink-0 mt-0.5" />
                                    {abordagem}
                                 </li>
                               ))}
                            </ul>
                         </div>

                         <div className="bg-stone-950/80 p-4 rounded-xl border border-stone-800 flex gap-3">
                            <ShieldCheck className="w-4 h-4 text-stone-gold shrink-0 mt-0.5" />
                            <p className="text-stone-400 text-xs font-light">
                              {region.aviso}
                            </p>
                         </div>
                       </div>
                     </motion.div>
                   )}
                 </AnimatePresence>
               </div>
             );
           })}
        </div>

      </div>
    </section>
  );
}

