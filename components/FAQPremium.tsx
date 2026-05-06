'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, ArrowRight, ShieldCheck } from 'lucide-react';
import { professionalConfig } from '@/lib/config';

const faqData = [
  {
    id: 'gordura-funciona',
    question: "Tratamento para gordura localizada funciona para todo mundo?",
    shortAnswer: "Sim, mas os resultados exigem o protocolo correto e adesão à rotina.",
    expandedAnswer: "Cada organismo reage de maneira diferente. O que garante o resultado é uma avaliação bem feita para identificar o tipo de tecido e a associação das técnicas ideais para você, acompanhados da sua rotina.",
    ctaText: "Agendar avaliação de Gordura Localizada",
    ctaLink: "#protocolos"
  },
  {
    id: 'pos-operatorio-inicio',
    question: "Posso fazer tratamento no pós-operatório?",
    shortAnswer: "Sim! Na verdade, é altamente recomendado.",
    expandedAnswer: "O pós-operatório (como drenagem linfática especializada e uso de tecnologias para evitar fibrose) é fundamental. Quanto antes iniciar com liberação médica, mais rápido o inchaço diminui e melhor será a evolução cicatricial."
  },
  {
    id: 'quantas-sessoes',
    question: "Quantas sessões são necessárias?",
    shortAnswer: "O número de sessões é desenhado na sua avaliação inicial.",
    expandedAnswer: "Não vendemos promessas ou pacotes genéricos. Um bom resultado pode demandar 5, 10 ou mais sessões, dependendo da queixa (gordura, flacidez ou retenção). O importante é a constância e o acompanhamento progressivo."
  },
  {
    id: 'depende-rotina',
    question: "O resultado depende da minha rotina?",
    shortAnswer: "Completamente. O tratamento de estética complementa seu estilo de vida.",
    expandedAnswer: "Os recursos utilizados na clínica aceleram e ativam vias do seu metabolismo que sozinhas demorariam a responder. Mas a ingestão de água, qualidade do sono e movimento físico garantem que o resultado permaneça."
  },
  {
    id: 'manutencao',
    question: "Preciso fazer manutenção?",
    shortAnswer: "O autocuidado é contínuo.",
    expandedAnswer: "Após alcançarmos o resultado planejado no protocolo inicial, recomendamos retornos para manutenção mensal ou quinzenal. Manter o corpo desinchado e livre das toxinas ajuda a preservar sua saúde e o contorno corporal conquistado.",
  },
  {
    id: 'dor',
    question: "Os procedimentos estéticos doem?",
    shortAnswer: "Na sua grande maioria, não. Avaliamos a queixa para que seja um processo confortável.",
    expandedAnswer: "Algumas técnicas podem causar desconfortos passageiros (em um pós-operatório recente, por exemplo), mas a prioridade é sempre acolher e realizar a terapia com máximo contato manual e sensibilidade.",
  },
  {
    id: 'qual-preciso',
    question: "Posso começar mesmo sem saber o que quero tratar?",
    shortAnswer: "Com certeza. A avaliação serve justamente para isso.",
    expandedAnswer: "Você só precisa trazer a sua queixa ou a vontade de se sentir melhor. O diagnóstico, o planejamento e o passo a passo são nossa responsabilidade.",
    ctaText: "Iniciar Análise Estética",
    ctaLink: "#quiz"
  },
  {
    id: 'valor',
    question: "Quanto custa?",
    shortAnswer: "Os valores dependem integralmente do diagnóstico presencial.",
    expandedAnswer: `A ${professionalConfig.shortName} trabalhará com planos personalizados de tratamento. Passar preços de sessões isoladas por mensagem é algo que não fazemos, pois acreditamos em um trabalho sob medida, focado em trazer resultados reais para resolver o que te incomoda.`,
    ctaText: "Agende sua avaliação",
    ctaLink: "#"
  }
];

export default function FAQPremium() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const getWhatsAppLink = () => {
    const defaultPhone = professionalConfig.whatsappNumber; 
    const msg = `Olá, gostaria de agendar uma avaliação estética na ${professionalConfig.brandName}.`;
    return `https://wa.me/${defaultPhone}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section id="faq" className="py-32 bg-stone-50 border-t border-stone-200/50">
      <div className="max-w-4xl mx-auto px-6">
        
        <div className="text-center mb-20 space-y-6">
          <span className="text-[10px] tracking-[0.3em] uppercase text-stone-400 font-bold block">
            Segurança em Primeiro Lugar
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-stone-900 leading-tight">
            Transparência que<br/> Gera Confiança
          </h2>
          <p className="text-stone-500 font-light max-w-2xl mx-auto text-sm md:text-base italic leading-relaxed">
            Elimine as dúvidas antes de agendar sua avaliação. Nossas respostas baseiam-se na realidade clínica e no nosso compromisso em não prometer milagres.
          </p>
        </div>

        <div className="space-y-4">
          {faqData.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div 
                key={faq.id} 
                className={`border bg-white transition-all duration-500 rounded-3xl overflow-hidden ${
                  isOpen ? 'border-stone-gold/40 shadow-lg shadow-stone-200/50' : 'border-stone-200/60 hover:border-stone-300'
                }`}
              >
                <button
                  onClick={() => toggle(faq.id)}
                  className="w-full text-left p-6 md:p-8 flex items-start justify-between gap-6 relative"
                >
                  <div className="pr-8">
                    <h3 className={`font-serif text-xl md:text-2xl transition-colors duration-300 ${isOpen ? 'text-stone-900' : 'text-stone-700 hover:text-stone-900'}`}>
                      {faq.question}
                    </h3>
                  </div>
                  <div className={`shrink-0 w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-500 ${
                    isOpen ? 'border-stone-gold bg-stone-50 text-stone-gold rotate-180' : 'border-stone-200 text-stone-400 bg-white'
                  }`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      key="faq-content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                    >
                      <div className="px-6 pb-8 md:px-8 pt-2">
                        <div className="space-y-6">
                           <p className="text-stone-800 font-medium text-sm md:text-base leading-relaxed border-l-2 border-stone-800 pl-4 py-1">
                             {faq.shortAnswer}
                           </p>
                           <p className="text-stone-500 font-light text-sm md:text-base leading-relaxed pl-4">
                             {faq.expandedAnswer}
                           </p>

                           {faq.ctaText && (
                             <div className="pt-4 ml-4">
                               <a 
                                 href={faq.ctaLink === '#' ? getWhatsAppLink() : faq.ctaLink}
                                 target={faq.ctaLink === '#' ? "_blank" : undefined}
                                 rel={faq.ctaLink === '#' ? "noopener noreferrer" : undefined}
                                 className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-stone-900 font-bold hover:text-stone-gold transition-colors duration-300 group"
                               >
                                 {faq.ctaText}
                                 <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                               </a>
                             </div>
                           )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-20 pt-16 border-t border-stone-200/60 text-center">
           <h4 className="font-serif text-2xl text-stone-900 mb-6">Ainda tem dúvidas sobre os tratamentos?</h4>
           <p className="text-stone-500 font-light text-sm mb-8 mx-auto max-w-lg leading-relaxed">
             Entre em contato conosco de forma fácil. Estamos disponíveis no WhatsApp para tirar suas dúvidas e ajudar você a iniciar seu novo cuidado.
           </p>
           <a 
             href={getWhatsAppLink()} 
             target="_blank" 
             rel="noopener noreferrer"
             className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-white border border-stone-200 text-stone-900 hover:border-stone-gold hover:text-stone-gold transition-all duration-300 uppercase tracking-widest text-[11px] font-bold rounded-xl hover:shadow-[0_15px_30px_-5px_rgba(212,175,55,0.15)] hover:-translate-y-1"
           >
             Falar via WhatsApp
           </a>
        </div>
      </div>
    </section>
  );
}
