'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useScrollDirection } from '@/hooks/use-scroll-direction';
import { professionalConfig } from '@/lib/config';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollDirection, scrolled } = useScrollDirection();
  const pathname = usePathname();

  const WHATSAPP_LINK = `https://wa.me/${professionalConfig.whatsappNumber}?text=${encodeURIComponent(`Olá, ${professionalConfig.shortName}. Vim pelo site e gostaria de agendar uma avaliação estética.`)}`;

  const links = [
    { name: 'Início', href: '/' },
    { name: 'A Clínica', href: '/clinica' },
    { name: 'O Mapa', href: '/mapa-corporal' },
    { name: 'Protocolos', href: '/protocolos' },
    { name: 'Resultados', href: '/resultados' },
    { name: 'Contato', href: '/contato' },
  ];

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const hidden = scrollDirection === 'down' && scrolled && !isOpen;

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: hidden ? -150 : 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 z-50 px-3 sm:px-4 flex justify-center transition-all duration-500 ${scrolled ? 'top-2 md:top-3' : 'top-4 md:top-5'}`}
    >
      <nav 
        className={`mx-auto flex w-full max-w-[min(1180px,calc(100vw-24px))] items-center justify-between overflow-hidden rounded-full transition-all duration-500 ${
          scrolled 
            ? 'px-4 py-2.5 xl:px-6 bg-white/90 backdrop-blur-xl border border-stone-200/60 shadow-lg' 
            : 'px-5 py-3.5 xl:px-8 bg-ivory/95 backdrop-blur-md border border-stone-200/20 hover:border-stone-200/50 shadow-sm'
        }`}
      >
        {/* Brand */}
        <Link href="/" className="min-w-0 flex-shrink z-50 group">
          <div className="leading-none">
            <p className="truncate font-serif text-lg leading-none tracking-[0.08em] text-stone-950 group-hover:text-stone-600 transition-colors sm:text-xl xl:text-2xl">
              {professionalConfig.brandName}
            </p>
            <p className="mt-1.5 truncate text-[8px] uppercase tracking-[0.22em] text-stone-500 sm:text-[9px] xl:text-[10px]">
              Estética Corporal e Facial
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-8 min-w-0">
          {links.map((link) => {
            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href.split('#')[0]) && link.href.split('#')[0] !== '/');
            
            const isNativeLink = link.href.startsWith('/#') || link.href === '/';
            const baseClasses = `relative group text-[10px] xl:text-xs font-medium tracking-widest transition-colors uppercase whitespace-nowrap ${
              isActive ? 'text-stone-900' : 'text-stone-600 hover:text-stone-900'
            }`;

            if (isNativeLink) {
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={baseClasses}
                >
                  {link.name}
                  <span className={`absolute -bottom-1 left-0 h-px bg-stone-900 transition-all duration-300 ease-out ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
                </a>
              )
            }

            return (
              <Link
                key={link.name}
                href={link.href}
                className={baseClasses}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 h-px bg-stone-900 transition-all duration-300 ease-out ${
                  isActive ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            )
          })}
          
          <Link
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 xl:ml-3 shrink-0 whitespace-nowrap rounded-full bg-stone-900 px-5 py-2.5 xl:px-7 xl:py-3 text-[10px] xl:text-[11px] font-bold tracking-[0.15em] uppercase text-stone-50 transition-all hover:bg-stone-gold hover:shadow-[0_10px_20px_rgba(212,175,55,0.2)] hover:-translate-y-0.5"
          >
            <span className="hidden xl:inline">Agendar Avaliação</span>
            <span className="xl:hidden">Agendar</span>
          </Link>
        </div>

        {/* Mobile Actions: Hamburger */}
        <div className="flex lg:hidden items-center z-50 shrink-0">
          <button
            className="flex items-center gap-2 rounded-full border border-stone-300 px-4 py-2 bg-stone-50/50 hover:bg-stone-100 active:scale-95 transition-all"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Abrir menu"
            aria-expanded={isOpen}
          >
            <span className="text-[10px] font-bold uppercase tracking-widest text-stone-900">Menu</span>
            {isOpen ? <X size={16} strokeWidth={2} className="text-stone-900" /> : <Menu size={16} strokeWidth={2} className="text-stone-900" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer (Fullscreen overlay for premium feel) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-stone-50/95 backdrop-blur-2xl flex flex-col justify-center px-8"
          >
            {/* Nav Links */}
            <nav className="flex flex-col space-y-8 text-center mt-12">
              {links.map((link, i) => {
                const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href.split('#')[0]) && link.href.split('#')[0] !== '/');
                
                const isNativeLink = link.href.startsWith('/#') || link.href === '/';

                if (isNativeLink) {
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
                    >
                      <a
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`font-serif text-3xl md:text-4xl transition-colors ${
                          isActive ? 'text-stone-gold' : 'text-stone-900 hover:text-stone-gold'
                        }`}
                      >
                        {link.name}
                      </a>
                    </motion.div>
                  )
                }

                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`font-serif text-3xl md:text-4xl transition-colors ${
                        isActive ? 'text-stone-gold' : 'text-stone-900 hover:text-stone-gold'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                )
              })}
            </nav>
            
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ delay: 0.4 }}
              className="mt-16 text-center"
            >
              <Link
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="inline-block w-full max-w-sm px-8 py-5 bg-stone-900 text-stone-50 text-xs font-bold tracking-widest uppercase hover:bg-stone-gold transition-all rounded-full hover:shadow-2xl"
              >
                Agendar Avaliação
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
