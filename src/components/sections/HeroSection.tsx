import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { FadeIn } from '../ui/FadeIn';
import { ContactButton } from '../ui/Buttons';

export const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    // Set initial position to center of screen
    mouseX.set(window.innerWidth / 2);
    mouseY.set(window.innerHeight / 2);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseX.set(e.touches[0].clientX);
        mouseY.set(e.touches[0].clientY);
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={containerRef} className="h-screen relative bg-black overflow-hidden flex flex-col items-center justify-center cursor-crosshair">
      
      {/* Base Layer: Dark, desaturated arena */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <img src="/images/hero_arena.png" alt="Esports Arena Background" className="w-full h-full object-cover opacity-20 grayscale brightness-50" />
        <div className="absolute inset-0 bg-[#0C0C0C]/80" />
      </motion.div>

      {/* Grid Texture Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(215,226,234,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(215,226,234,0.05)_1px,transparent_1px)] bg-[size:40px_40px] z-0 pointer-events-none mix-blend-overlay" />

      {/* Reveal Layer: Sharp, colorful arena revealed by mouse */}
      <motion.div 
        style={{
          y,
          maskImage: useTransform(
            [smoothX, smoothY],
            ([x, y]) => `radial-gradient(circle 350px at ${x}px ${y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.5) 40%, transparent 100%)`
          ),
          WebkitMaskImage: useTransform(
            [smoothX, smoothY],
            ([x, y]) => `radial-gradient(circle 350px at ${x}px ${y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.5) 40%, transparent 100%)`
          )
        }}
        className="absolute inset-0 z-10 pointer-events-none"
      >
        <img src="/images/hero_arena.png" alt="Esports Arena Background" className="w-full h-full object-cover" />
      </motion.div>

      {/* Massive Foreground Text */}
      <motion.div 
        style={{ opacity, y: useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]) }}
        className="relative z-20 w-full flex flex-col items-center justify-center pointer-events-none select-none mt-[-5%]"
      >
        <h1 className="text-white/40 font-black uppercase text-[clamp(2.5rem,10vw,120px)] leading-[0.8] tracking-tighter whitespace-nowrap drop-shadow-2xl">
          THE ULTIMATE
        </h1>
        <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 font-black uppercase text-[clamp(3.2rem,12vw,140px)] leading-[0.9] tracking-tighter whitespace-nowrap drop-shadow-[0_0_30px_rgba(168,85,247,0.5)]">
          ESPORTS ARENA
        </h1>
      </motion.div>

      {/* Bottom Floating Bar */}
      <div className="absolute bottom-10 sm:bottom-16 px-6 sm:px-12 md:px-20 w-full flex flex-col sm:flex-row justify-between items-center sm:items-end z-30 gap-6">
        <FadeIn delay={0.4} y={20} className="w-full sm:w-auto text-center sm:text-left">
          <p className="text-[#D7E2EA] font-light uppercase tracking-widest leading-snug max-w-[280px] text-[clamp(0.75rem,1.2vw,1.1rem)] shadow-2xl bg-[#0C0C0C]/50 backdrop-blur-md p-4 rounded-xl border border-white/10 sm:border-0 sm:bg-transparent sm:backdrop-blur-none sm:p-0 sm:rounded-none sm:border-l-2 sm:border-purple-500 sm:pl-4 mx-auto sm:mx-0">
            Next-gen rigs. Zero latency. The finest gaming environment on the planet.
          </p>
        </FadeIn>
        
        <FadeIn delay={0.6} y={20} className="shrink-0 drop-shadow-[0_0_20px_rgba(0,0,0,0.5)]">
          <ContactButton />
        </FadeIn>
      </div>

      {/* Gradient fade to match next section */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0C0C0C] to-transparent z-20 pointer-events-none" />

    </section>
  );
};
