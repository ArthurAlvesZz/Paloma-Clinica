'use client';

import { motion } from 'motion/react';
import { ArrowRight, Compass, Sparkles, Droplet, ScanFace, Waves, AlignVerticalSpaceAround, Sun, Moon } from 'lucide-react';

const QUEIXAS = [
  {
    id: 'gordura',
    Icon: AlignVerticalSpaceAround,
    titulo: 'Gordura Localizada',
    emocional: "Minhas roupas não caem bem por conta da gordurinha abdominal ou nos flancos.",
    explicacao: "O acúmulo de adiposidade em regiões específicas é muito resistente apenas à dieta e exercício.",
    abordagem: "Protocolos que combinam tecnologias avançadas e massagens para redução de medidas.",
    microcopy: "Descubra como tratar",
    cta: "Avaliar meu caso"
  },
  {
    id: 'pos',
    Icon: Compass,
    titulo: 'Pós-Operatório',
    emocional: "Fiz uma cirurgia, sinto muito inchaço, dor ou estou formando fibroses.",
    explicacao: "O trauma cirúrgico exige cuidados imediatos e contínuos para evitar complicações.",
    abordagem: "Drenagem linfática especializada, ultrassom e acompanhamento da cicatrização sem causar dor.",
    microcopy: "Como cuidamos do seu pós",
    cta: "Avaliar meu pós-operatório"
  },
  {
    id: 'flacidez',
    Icon: Droplet,
    titulo: 'Pele e Flacidez',
    emocional: "Acabei perdendo peso ou tive filhos e sinto a pele corporal frouxa.",
    explicacao: "A perda de colágeno e a distensão da pele geram falta de firmeza nas coxas, braços e abdômen.",
    abordagem: "Estímulo de colágeno e tratamentos focados em firmeza e tração da derme.",
    microcopy: "Entender a firmeza da pele",
    cta: "Conhecer cuidados"
  },
  {
    id: 'retencao',
    Icon: Waves,
    titulo: 'Inchaço e Retenção',
    emocional: "Chego ao fim do dia me sentindo pesada, com as pernas inchadas e cansadas.",
    explicacao: "O mau funcionamento do sistema linfático e circulatório provoca acúmulo de líquidos e toxinas.",
    abordagem: "Aceleração do sistema linfático e desintoxicação para alívio imediato e contínuo.",
    microcopy: "Entender o alívio",
    cta: "Desinchar agora"
  }
];

export default function QueixasSolucoes() {
  return (
    <section id="queixas-solucoes" className="py-24 md:py-40 bg-stone-100 text-stone-900 border-t border-stone-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* CABEÇALHO */}
        <div className="text-center max-w-3xl mx-auto mb-20 md:mb-28">
           <span className="text-[10px] tracking-[0.4em] uppercase text-stone-500 font-bold mb-4 block">
             Autopercepção
           </span>
           <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight mb-8">
             O que você deseja <span className="italic font-light text-stone-600">melhorar?</span>
           </h2>
           <p className="text-stone-500 font-light text-lg md:text-xl leading-relaxed">
             Não vendemos pacotes fechados. Tudo começa com a sua observação do próprio reflexo e as suas queixas. Compreenda o que os sinais indicam.
           </p>
        </div>

        {/* GRID DE CARDS - BENTO STYLE (4 colunas no Desktop) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {QUEIXAS.map((item, idx) => (
             <motion.div
               key={item.id}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, margin: "-50px" }}
               transition={{ duration: 0.6, delay: idx * 0.1 }}
               className="group relative bg-white border border-stone-200 rounded-3xl p-8 flex flex-col h-full overflow-hidden hover:border-stone-gold/40 hover:shadow-2xl transition-all duration-500"
             >
                {/* Ícone */}
                <div className="shrink-0 mb-8 bg-stone-50 w-14 h-14 rounded-full flex items-center justify-center border border-stone-100 group-hover:scale-110 transition-transform duration-500 group-hover:bg-ivory/50">
                  <item.Icon className="w-6 h-6 text-stone-400" />
                </div>

                {/* Conteúdo Base */}
                <div className="flex-grow flex flex-col z-10">
                   <h3 className="font-serif text-2xl text-stone-800 mb-4">{item.titulo}</h3>
                   <p className="text-stone-600/80 font-light italic mb-6 leading-relaxed flex-grow">
                     &ldquo;{item.emocional}&rdquo;
                   </p>

                   {/* Hover Overlay Detail (Desktop) / Normal Flow (Mobile) */}
                   <div className="mt-auto relative pt-6 border-t border-stone-100 overflow-hidden">
                      <div className="md:absolute md:inset-0 md:-translate-y-full md:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 bg-white/95 backdrop-blur-sm z-20 flex flex-col justify-center gap-4">
                         <div>
                            <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400 block mb-1">A Causa</span>
                            <p className="text-sm font-light text-stone-600 leading-relaxed">{item.explicacao}</p>
                         </div>
                         <div>
                            <span className="text-[10px] font-bold uppercase tracking-widest text-stone-gold block mb-1">Abordagens Avaliadas</span>
                            <p className="text-sm font-light text-stone-800">{item.abordagem}</p>
                         </div>
                      </div>
                      
                      <div className="relative z-10 flex items-center justify-between group-hover:opacity-0 transition-opacity duration-300 md:block hidden">
                         <span className="text-xs font-bold uppercase text-stone-500 tracking-wider">
                           {item.microcopy}
                         </span>
                         <ArrowRight className="w-4 h-4 text-stone-400" />
                      </div>

                      {/* Mobile Always visible tech/cause (using simpler flow to avoid hover requirement) */}
                      <div className="md:hidden space-y-4 mt-2">
                        <div>
                            <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400 block mb-1">A Causa Médica</span>
                            <p className="text-sm font-light text-stone-600 leading-relaxed">{item.explicacao}</p>
                         </div>
                         <div>
                            <span className="text-[10px] font-bold uppercase tracking-widest text-stone-gold block mb-1">Abordagens Estudadas</span>
                            <p className="text-sm font-light text-stone-800">{item.abordagem}</p>
                         </div>
                      </div>

                   </div>
                </div>

                {/* CTA - Sempre fixo embaixo no Hover ou Scroll */}
                <div className="mt-8 relative z-30 pt-4 md:opacity-0 md:translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 border-t border-stone-gold/20">
                   <a 
                     href="#quiz" 
                     className="flex items-center justify-center w-full bg-stone-900 text-stone-50 hover:bg-stone-gold hover:text-stone-900 px-6 py-4 rounded-full text-[10px] font-bold uppercase tracking-widest transition-colors duration-300 gap-2"
                   >
                     {item.cta} <ArrowRight className="w-3 h-3" />
                   </a>
                </div>

             </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
