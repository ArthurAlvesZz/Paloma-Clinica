'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { professionalConfig } from '@/lib/config';

// === Perguntas do Quiz ===
const QUIZ_QUESTIONS = [
  {
    id: "incomodo",
    question: "O que mais te incomoda hoje?",
    options: [
      { value: 'gordura', text: "Gordura localizada ou perda de contorno corporal." },
      { value: 'inchaco', text: "Inchaço constante, sensação de retenção ou pós-operatório." },
      { value: 'flacidez', text: "Flacidez em regiões específicas, celulite ou pele sem viço." },
      { value: 'autoestima', text: "Desconforto com o corpo ou cansaço da rotina." }
    ]
  },
  {
    id: "regiao",
    question: "Qual região você mais gostaria de avaliar?",
    options: [
      { value: 'abdomen', text: "Abdômen, flancos ou costas." },
      { value: 'pernas', text: "Pernas, coxas ou glúteos." },
      { value: 'pele', text: "Rosto, pele ou braços." },
      { value: 'corpo', text: "O corpo como um todo." }
    ]
  },
  {
    id: "objetivo",
    question: "Qual o seu principal objetivo?",
    options: [
      { value: 'medidas', text: "Reduzir medidas de maneira saudável." },
      { value: 'cicatrizacao', text: "Cuidar do pós-operatório e recuperar minha pele." },
      { value: 'firmeza', text: "Buscar firmeza e vitalidade." },
      { value: 'cuidado', text: "Começar uma rotina de autocuidado que funcione." }
    ]
  },
  {
    id: "historico",
    question: "Você já realizou algum tratamento estético antes?",
    options: [
      { value: 'nunca', text: "Nunca fiz nada, quero começar com segurança." },
      { value: 'gostei', text: "Já fiz e gostei dos resultados, quero manter ou melhorar." },
      { value: 'nao_gostei', text: "Já fiz mas não tive o resultado esperado." },
      { value: 'pos_cirurgico', text: "Estou ou estarei em um pós-operatório." }
    ]
  },
  {
    id: "tempo",
    question: "Quando deseja realizar sua avaliação?",
    options: [
      { value: 'urgente', text: "O quanto antes, já estou decidida ou em pós-operatório." },
      { value: 'medio_prazo', text: "Nas próximas semanas." },
      { value: 'estudo', text: "Estou apenas pesquisando por enquanto." },
      { value: 'duvidas', text: "Gostaria de agendar para tirar algumas dúvidas primeiro." }
    ]
  }
];

// Lógica de segmentação de perfil
const getProfile = (answers: Record<string, string>) => {
  const { incomodo, regiao, historico } = answers;
  
  if (historico === 'pos_cirurgico' || incomodo === 'inchaco') {
    return 'pos_operatorio';
  } else if (incomodo === 'gordura' || regiao === 'abdomen') {
    return 'reducao_medidas';
  } else if (incomodo === 'flacidez' || regiao === 'pele') {
    return 'firmeza_pele';
  }
  return 'autocuidado';
};

const PROFILES = {
  reducao_medidas: {
    title: "Protocolo de Redução e Contorno",
  },
  pos_operatorio: {
    title: "Cuidado Pós-Operatório & Retenção",
  },
  firmeza_pele: {
    title: "Protocolo de Firmeza e Pele",
  },
  autocuidado: {
    title: "Plano Personalizado de Autocuidado",
  }
};

export default function QuizFacial() {
  const [step, setStep] = useState<'START' | 'QUESTIONS' | 'LEAD_CAPTURE' | 'RESULT'>('START');
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({ name: '', phone: '' });
  const [profileKey, setProfileKey] = useState<keyof typeof PROFILES>('autocuidado');

  const handleStart = () => setStep('QUESTIONS');

  const handleAnswer = (val: string) => {
    const questionId = QUIZ_QUESTIONS[currentQuestionIdx].id;
    const newAnswers = { ...answers, [questionId]: val };
    setAnswers(newAnswers);

    if (currentQuestionIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
    } else {
      const derivedProfile = getProfile(newAnswers);
      setProfileKey(derivedProfile as keyof typeof PROFILES);
      setStep('LEAD_CAPTURE');
    }
  };

  const submitLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    
    // Onde a integração com CRM aconteceria no futuro
    
    setStep('RESULT');
  };

  const getWhatsAppLink = () => {
    const defaultPhone = professionalConfig.whatsappNumber; // Telefone real aqui
    const msg = `Olá, ${professionalConfig.shortName}. Respondi à Análise Estética Inicial no site e gostaria de agendar uma avaliação. Foco: ${PROFILES[profileKey].title}.`;
    return `https://wa.me/${defaultPhone}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div id="quiz" className="w-full bg-white min-h-[500px] flex flex-col justify-center border-y border-stone-100 py-16 md:py-24">
      <AnimatePresence mode="wait">
        
        {/* === TELA 1: INTRO === */}
        {step === 'START' && (
          <motion.div 
            key="start"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="p-8 md:p-16 text-center space-y-8"
          >
            <div className="mx-auto w-16 h-16 rounded-full bg-stone-50 border border-stone-100 flex items-center justify-center text-stone-gold mb-8 shadow-sm">
              <ShieldCheck className="w-8 h-8" strokeWidth={1.5} />
            </div>
            
            <span className="text-[10px] tracking-[0.2em] uppercase text-stone-400 font-bold mb-4 block">Avaliação Digital</span>
            <h3 className="font-serif text-4xl md:text-5xl text-stone-900 leading-tight">Análise Estética Inicial</h3>
            <p className="text-stone-500 font-light max-w-2xl mx-auto leading-relaxed text-sm md:text-lg italic">
              Esta ferramenta nos ajuda a entender melhor suas queixas e direcionar nosso contato inicial. Ela não substitui a avaliação presencial, mas é o primeiro passo para o seu novo protocolo.
            </p>
            <div className="pt-8">
              <button 
                onClick={handleStart}
                className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-stone-900 text-stone-50 hover:bg-stone-gold transition-all duration-500 uppercase tracking-widest text-[11px] font-bold rounded-full hover:shadow-[0_15px_30px_-5px_rgba(212,175,55,0.4)] hover:-translate-y-1"
              >
                Iniciar minha análise inicial
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[10px] text-stone-400 font-light uppercase tracking-widest pt-6">Tempo de preenchimento: 1 minuto</p>
          </motion.div>
        )}

        {/* === TELA 2: PERGUNTAS === */}
        {step === 'QUESTIONS' && (
          <motion.div 
            key="questions"
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
            className="p-6 md:p-16 flex flex-col max-w-4xl mx-auto w-full"
          >
            {/* Header com Progresso */}
            <div className="mb-10 pb-6 border-b border-stone-100">
               <div className="flex justify-between items-end mb-4">
                 <span className="text-[10px] uppercase tracking-[0.2em] text-stone-400 font-bold">
                   Passo 0{currentQuestionIdx + 1}
                 </span>
                 <span className="text-[10px] uppercase tracking-widest text-stone-300 font-bold">
                   0{QUIZ_QUESTIONS.length}
                 </span>
               </div>
               <div className="flex gap-2">
                 {QUIZ_QUESTIONS.map((_, i) => (
                    <div key={i} className={`h-1 rounded-full overflow-hidden flex-1 ${i < currentQuestionIdx ? 'bg-stone-gold' : i === currentQuestionIdx ? 'bg-stone-200' : 'bg-stone-100'}`}>
                      {i === currentQuestionIdx && (
                        <motion.div 
                          className="h-full bg-stone-gold" 
                          initial={{ width: "0%" }}
                          animate={{ width: "100%" }}
                          transition={{ duration: 0.5 }}
                        />
                      )}
                    </div>
                 ))}
               </div>
            </div>

            <h4 className="font-serif text-2xl md:text-4xl text-stone-900 mb-10 max-w-3xl leading-snug">
              {QUIZ_QUESTIONS[currentQuestionIdx].question}
            </h4>

            <div className="grid gap-4 w-full">
              {QUIZ_QUESTIONS[currentQuestionIdx].options.map((opt) => (
                 <button 
                   key={opt.value}
                   onClick={() => handleAnswer(opt.value)}
                   className="w-full text-left p-6 md:p-8 bg-stone-50 border border-stone-200 hover:border-stone-gold hover:bg-white hover:shadow-[0_10px_30px_-10px_rgba(212,175,55,0.2)] hover:-translate-y-1 transition-all duration-300 rounded-2xl group flex justify-between items-center gap-6"
                 >
                   <span className="text-stone-600 font-light text-base md:text-lg leading-relaxed group-hover:text-stone-900 transition-colors">
                     {opt.text}
                   </span>
                   <div className="w-10 h-10 rounded-full border border-stone-300 flex items-center justify-center shrink-0 group-hover:border-stone-gold group-hover:bg-stone-gold/10 transition-colors">
                     <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-stone-gold transition-colors" />
                   </div>
                 </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* === TELA 3: CAPTURA DO LEAD === */}
        {step === 'LEAD_CAPTURE' && (
          <motion.div 
            key="lead"
            initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }}
            className="p-8 md:p-16 text-center max-w-2xl mx-auto"
          >
            <div className="mx-auto w-16 h-16 bg-stone-50 border border-stone-100 rounded-full flex items-center justify-center mb-8 shadow-sm">
               <CheckCircle2 className="w-8 h-8 text-stone-gold" strokeWidth={1.5} />
            </div>
            <h3 className="font-serif text-3xl md:text-4xl text-stone-900 mb-6">Mapeamento Concluído</h3>
            <p className="text-stone-500 font-light text-sm md:text-base mb-10 leading-relaxed italic">
              Concluímos a estruturação de um direcionamento seguro. Para processar a análise e enviar a indicação para nossa equipe clínica, insira seus dados abaixo.
            </p>

            <form onSubmit={submitLead} className="space-y-4">
              <input 
                type="text" 
                required 
                placeholder="Seu nome" 
                className="w-full bg-stone-50 border border-stone-200 px-6 py-5 rounded-xl outline-none focus:border-stone-gold focus:ring-1 focus:ring-stone-gold transition-all font-light text-stone-700 text-base"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
              <input 
                type="tel" 
                required 
                placeholder="Seu WhatsApp (apenas números)" 
                className="w-full bg-stone-50 border border-stone-200 px-6 py-5 rounded-xl outline-none focus:border-stone-gold focus:ring-1 focus:ring-stone-gold transition-all font-light text-stone-700 text-base"
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
              <div className="pt-4 flex items-start gap-4 text-left">
                <input type="checkbox" required id="consent" className="mt-1 accent-stone-gold w-4 h-4 rounded border-stone-300" />
                <label htmlFor="consent" className="text-stone-500 text-[11px] font-light leading-relaxed cursor-pointer select-none">
                  Autorizo o uso destes dados para enviar minha análise ao WhatsApp da clínica. Compreendo que esta etapa online não substitui a avaliação estética fornecida presencialmente.
                </label>
              </div>
              <button 
                type="submit"
                className="w-full mt-8 px-8 py-5 bg-stone-900 text-stone-50 hover:bg-stone-gold transition-all duration-300 uppercase tracking-widest text-xs font-bold rounded-xl hover:shadow-[0_15px_30px_-5px_rgba(212,175,55,0.4)] hover:-translate-y-1"
              >
                Gerar Análise e Enviar Formato
              </button>
            </form>
          </motion.div>
        )}

        {/* === TELA 4: RESULTADO === */}
        {step === 'RESULT' && (
          <motion.div 
            key="result"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="p-8 md:p-16 max-w-3xl mx-auto space-y-10"
          >
            <div className="bg-stone-50 p-8 md:p-12 rounded-[2rem] border border-stone-200/60 relative overflow-hidden text-center md:text-left shadow-sm">
               <div className="absolute top-0 right-0 w-32 h-32 bg-stone-gold/5 rounded-full blur-[40px]" />
               
               <span className="text-[10px] tracking-[0.2em] uppercase text-stone-400 font-bold mb-4 block">Direcionamento de Plano</span>
               <h4 className="font-serif text-3xl md:text-4xl text-stone-900 mb-8 relative z-10 text-stone-gold">{PROFILES[profileKey].title}</h4>
               
               <div className="space-y-6 mb-10 relative z-10">
                 <p className="text-stone-600 font-light leading-relaxed text-base md:text-lg">
                   Obrigada, <strong className="font-medium text-stone-900">{formData.name}</strong>.
                 </p>
                 <p className="text-stone-600 font-light leading-relaxed text-base md:text-lg">
                   De acordo com os seus relatos, notamos uma indicação para o <strong>{PROFILES[profileKey].title}</strong>. Nossa abordagem foca em resultados reais e cuidado contínuo, sem promessas irrealistas.
                 </p>
                 <p className="text-stone-600 font-light leading-relaxed text-base md:text-lg">
                   <strong>Nenhuma avaliação digital substitui o olhar do profissional presencialmente</strong>.
                 </p>
               </div>

               <div className="pt-8 border-t border-stone-200 relative z-10">
                 <p className="text-stone-500 text-xs font-light italic mb-6">
                   Envie seu direcionamento para a nossa clínica clicando abaixo e agende sua avaliação para darmos o próximo passo.
                 </p>
                 <a 
                   href={getWhatsAppLink()} 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="inline-flex items-center justify-center gap-4 w-full px-8 py-5 bg-stone-900 text-stone-50 text-[11px] uppercase tracking-widest font-bold hover:bg-stone-gold transition-all duration-300 rounded-xl hover:shadow-[0_15px_30px_-5px_rgba(212,175,55,0.4)] group"
                 >
                   <span>Agendar Avaliação no WhatsApp</span>
                   <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                 </a>
               </div>
            </div>

            <p className="text-stone-400 font-light leading-relaxed text-[10px] text-center max-w-2xl mx-auto uppercase tracking-wider">
              Conteúdo informativo. A indicação de qualquer tratamento ou protocolo depende estritamente de avaliação presencial na Paloma Lídia Clínica.
            </p>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
