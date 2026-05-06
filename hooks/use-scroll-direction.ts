'use client';

import { useState, useEffect } from 'react';

export function useScrollDirection() {
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down' | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let lastScrollY = window.pageYOffset;
    
    // add small debounce or throttle if necessary, but requestAnimationFrame is generally better
    let ticking = false;

    const updateScrollDirection = () => {
      const scrollY = window.pageYOffset;

      if (Math.abs(scrollY - lastScrollY) < 10) {
        ticking = false;
        return;
      }

      setScrollDirection(scrollY > lastScrollY ? 'down' : 'up');
      lastScrollY = scrollY > 0 ? scrollY : 0;
      setScrolled(scrollY > 50);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollDirection);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll);

    // Initial check
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setScrolled(window.pageYOffset > 50);

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return { scrollDirection, scrolled };
}
