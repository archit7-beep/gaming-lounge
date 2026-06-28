import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      className={`fixed top-6 left-0 w-full flex justify-center z-50 pointer-events-none`}
    >
      <div className={`bg-[#0C0C0C]/70 backdrop-blur-xl border border-[#D7E2EA]/10 rounded-full flex justify-center items-center shadow-[0_0_30px_rgba(118,33,176,0.2)] transition-all duration-500 overflow-x-auto overflow-y-hidden pointer-events-auto max-w-[95vw] ${
        scrolled ? 'px-6 sm:px-8 py-3 gap-4 sm:gap-8' : 'px-6 sm:px-10 py-4 gap-4 sm:gap-12'
      }`} style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        <style>{`
          ::-webkit-scrollbar { display: none; }
        `}</style>
        <div className="font-black tracking-widest uppercase text-white hidden sm:block shrink-0">
          NEXUS
        </div>
        <div className="flex gap-4 sm:gap-8 text-[#D7E2EA] font-medium uppercase tracking-wider text-[10px] sm:text-sm shrink-0">
          {["About", "Pricing", "Events", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-purple-400 hover:drop-shadow-[0_0_8px_rgba(168,85,247,0.8)] transition-all duration-200">
              {item}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
};
