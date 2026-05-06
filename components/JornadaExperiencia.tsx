'use client';

import { motion } from 'motion/react';
import { Ear, ScanEye, Map, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import { professionalConfig } from '@/lib/config';

const JORNADA = [
  {
    id: 1,
    icon: Ear,
    titulo: 'Escuta e alinhamento',
    tag: 'Etapa 1',
    desc: 'Onde tudo começa. Entendemos suas expectativas, queixas principais e o que realmente afeta a sua autoestima no dia a dia.',
    beneficio: 'A segurança de ser verdadeiramente acolhida.'
  },
  {
    id: 2,
    icon: ScanEye,
    titulo: 'Acesso e mapeamento',
    tag: 'Etapa 2',
    desc: 'Avaliamos seu biotipo, estrutura corporal, histórico e características da pele com precisão antes de indicar qualquer protocolo.',
    beneficio: 'Você entende as necessidades do seu corpo.'
  },
  {
    id: 3,
    icon: Map,
    titulo: 'Protocolo personalizado',
    tag: 'Etapa 3',
    desc: 'Construção de uma estratégia sob medida, focada em tratar gordura localizada ou cuidar do seu pós-operatório com excelência.',
    beneficio: 'Clareza total do que será feito e por quê.'
  },
  {
    id: 4,
    icon: ShieldCheck,
    titulo: 'Atendimento clínico',
    tag: 'Etapa 4',
    desc: 'Execução das técnicas escolhidas com foco no alívio, tratamento e melhora estética, respeitando o seu conforto.',
    beneficio: 'Naturalidade e tranquilidade clínica.'
  },
  {
    id: 5,
    icon: Sparkles,
    titulo: 'Acompanhamento',
    tag: 'Etapa 5',
    desc: 'O resultado se constrói no processo. Acompanhamos a sua evolução de perto para garantir o sucesso do plano e a sua máxima satisfação.',
    beneficio: 'A confiança de continuar sendo assistida.'
  }
];

export default function JornadaExperiencia() {
  return (
    <section id="jornada" className="py-16 md:py-24 bg-stone-50 border-t border-stone-200 text-stone-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Cabeçalho */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-[10px] tracking-[0.4em] uppercase text-stone-500 font-bold mb-4 block">
            Jornada do Paciente
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-stone-900 leading-tight mb-6">
            A Experiência <span className="italic font-light text-stone-600">{professionalConfig.shortName}</span>
          </h2>
          <p className="text-stone-700 font-light text-lg md:text-xl leading-relaxed">
            O cuidado estético não é uma consulta de cinco minutos. Ele começa muito antes do primeiro toque. Desenhamos uma jornada focada no seu bem-estar completo.
          </p>
        </div>

        {/* Timeline Estrutura */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Linha Central Visível Desktop e Mobile */}
          <div className="absolute left-[38px] md:left-1/2 top-4 bottom-10 w-px bg-gradient-to-b from-stone-300 via-stone-400 to-transparent md:-translate-x-1/2 z-0" />

          {JORNADA.map((step, index) => {
            const isEven = index % 2 === 0;
            return (
              <div key={step.id} className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between mb-12 md:mb-16 last:mb-0 group">
                
                {/* Lado Esquerdo Desktop (Ou Oculto para Impares) */}
                <div className={`hidden md:block w-full md:w-5/12 ${isEven ? 'text-right' : 'opacity-0'}`}>
                   {isEven && (
                     <motion.div 
                       initial={{ opacity: 0, x: -30 }}
                       whileInView={{ opacity: 1, x: 0 }}
                       viewport={{ once: true, margin: "-100px" }}
                       transition={{ duration: 0.8 }}
                       className="pr-12"
                     >
                        <span className="text-xs uppercase tracking-widest text-stone-400 font-bold block mb-3">{step.tag}</span>
                        <h3 className="font-serif text-2xl lg:text-3xl text-stone-800 mb-4">{step.titulo}</h3>
                        <p className="text-stone-500 font-light mb-6 leading-relaxed">{step.desc}</p>
                        <span className="inline-flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-stone-600 bg-stone-100 px-4 py-2 rounded-full">
                          <Sparkles className="w-3 h-3 text-stone-gold" /> {step.beneficio}
                        </span>
                     </motion.div>
                   )}
                </div>

                {/* Ícone Central */}
                <motion.div 
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="shrink-0 w-20 h-20 bg-stone-50 border border-stone-200 rounded-full flex items-center justify-center z-10 md:mx-4 shadow-sm group-hover:border-stone-gold/50 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.15)] transition-all duration-500 relative"
                >
                  <div className="absolute inset-2 bg-stone-100 rounded-full flex items-center justify-center group-hover:bg-ivory/30 transition-colors duration-500">
                    <step.icon className="w-7 h-7 text-stone-400 group-hover:text-stone-gold transition-colors duration-500" />
                  </div>
                </motion.div>

                {/* Lado Direito Desktop e Todo Mobile (Ou Oculto para Pares em Desktop) */}
                <div className={`w-full md:w-5/12 pl-24 md:pl-0 -mt-16 md:mt-0 ${!isEven ? 'md:text-left' : 'md:opacity-0'}`}>
                   {/* Contexto Mobile que exibe sempre à direita / Layout impar Desktop */}
                   <motion.div 
                     initial={{ opacity: 0, x: 30 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true, margin: "-100px" }}
                     transition={{ duration: 0.8 }}
                     className={`${!isEven ? 'md:pl-12' : 'md:hidden'}`}
                   >
                      <span className="text-xs uppercase tracking-widest text-stone-400 font-bold block mb-3">{step.tag}</span>
                      <h3 className="font-serif text-2xl md:text-2xl lg:text-3xl text-stone-800 mb-4">{step.titulo}</h3>
                      <p className="text-stone-500 font-light mb-6 leading-relaxed text-sm md:text-base">{step.desc}</p>
                      <span className="inline-flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-stone-600 bg-stone-100 px-4 py-2 rounded-full">
                        <Sparkles className="w-3 h-3 text-stone-gold" /> {step.beneficio}
                      </span>
                   </motion.div>
                </div>
                
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 md:mt-24 flex justify-center text-center"
        >
          <div className="max-w-xl">
             <p className="text-stone-700 italic font-light mb-8">
               A verdadeira diferença não está apenas na técnica, mas na construção de uma estratégia contínua para o seu autocuidado.
             </p>
             <a href="#protocolos" className="inline-flex items-center justify-center gap-4 px-10 py-5 bg-stone-900 border border-stone-800 text-stone-50 text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-stone-gold hover:text-stone-900 hover:border-stone-gold transition-all duration-500 group">
                Conhecer Protocolos
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
             </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
