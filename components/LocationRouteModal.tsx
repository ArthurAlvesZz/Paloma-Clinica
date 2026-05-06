'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Copy, ExternalLink, X, CheckCircle2 } from 'lucide-react';

interface LocationRouteModalProps {
  isOpen: boolean;
  onClose: () => void;
  clinicName: string;
  address: string;
  mapsUrl: string;
}

export default function LocationRouteModal({
  isOpen,
  onClose,
  clinicName,
  address,
  mapsUrl
}: LocationRouteModalProps) {
  const [copied, setCopied] = useState(false);

  // Focus and scroll lock management
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      
      const handleEsc = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleEsc);
      
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleEsc);
      };
    }
  }, [isOpen, onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${clinicName}, ${address}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleOpenMaps = () => {
    window.open(mapsUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="location-modal-title">
          
          {/* Overlay Escuro */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-stone-950/80 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg bg-stone-900 border border-stone-800 rounded-[32px] overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header com fundo leve */}
            <div className="relative pt-10 pb-8 px-8 sm:px-10 flex flex-col items-center text-center border-b border-stone-800/60 bg-stone-900/50">
              
              <button
                type="button"
                onClick={onClose}
                className="absolute top-6 right-6 p-2 rounded-full text-stone-500 hover:text-stone-300 hover:bg-stone-800 transition-colors focus:outline-none focus:ring-2 focus:ring-stone-600"
                aria-label="Fechar modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-14 h-14 rounded-full bg-stone-800 flex items-center justify-center mb-6 border border-stone-700/50 text-stone-gold">
                <MapPin className="w-6 h-6" />
              </div>
              
              <h2 id="location-modal-title" className="font-serif text-3xl text-stone-100 mb-2">Como chegar</h2>
              <h3 className="text-stone-400 text-sm font-medium uppercase tracking-widest">{clinicName}</h3>
            </div>

            {/* Content central */}
            <div className="p-8 sm:px-10 space-y-8 bg-stone-950">
              
              {/* O preview visual abstrato */}
              <div className="relative w-full h-32 bg-stone-900 rounded-2xl border border-stone-800 overflow-hidden flex items-center justify-center">
                 {/* Linhas cruzadas pra simular mapa suave */}
                 <div className="absolute inset-0 opacity-20 pointer-events-none">
                    <svg width="100%" height="100%">
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-stone-600" />
                      </pattern>
                      <rect width="100%" height="100%" fill="url(#grid)" />
                      {/* Avenida abstracta */}
                      <path d="M -10 100 Q 150 50 400 120" fill="none" stroke="currentColor" strokeWidth="12" className="text-stone-800" />
                      <circle cx="50%" cy="50%" r="4" className="fill-stone-gold" />
                      <circle cx="50%" cy="50%" r="16" className="fill-stone-gold/20 animate-ping" />
                    </svg>
                 </div>
                 <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Endereço */}
              <div className="text-center">
                <p className="text-stone-300 font-light text-base leading-relaxed max-w-sm mx-auto">
                  {address}
                </p>
                <p className="text-[10px] uppercase tracking-widest text-stone-500 mt-6 font-medium">
                  Atendimento em ambiente projetado para acolhimento, conforto e privacidade.
                </p>
              </div>

            </div>

            {/* Footer / Actions */}
            <div className="p-8 sm:px-10 pt-0 bg-stone-950 space-y-4">
              <button
                type="button"
                onClick={handleOpenMaps}
                className="w-full py-5 bg-stone-100 hover:bg-stone-200 text-stone-950 rounded-full font-bold uppercase tracking-widest text-[#1c1917] text-xs transition-colors shadow-lg flex items-center justify-center gap-3 focus:outline-none focus:ring-2 focus:ring-stone-600 focus:ring-offset-2 focus:ring-offset-stone-950"
              >
                Abrir rota no Google Maps
                <ExternalLink className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleCopy}
                className="w-full py-4 bg-transparent border border-stone-800 text-stone-300 hover:bg-stone-900 rounded-full font-bold uppercase tracking-widest text-xs transition-colors flex items-center justify-center gap-3 focus:outline-none focus:ring-2 focus:ring-stone-700"
              >
                {copied ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-stone-500" />
                    <span className="text-stone-400">Endereço Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" /> Copiar endereço
                  </>
                )}
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
