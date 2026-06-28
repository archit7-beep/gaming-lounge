import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const images = [
  "/images/event_valorant.png",
  "/images/event_console.png",
  "/images/event_hardware.png",
  "/images/hero_pc.png"
];

export const MarqueeSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  // Moves text left
  const textX = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);
  // Moves images right
  const imagesX = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  const tripledImages = [...images, ...images, ...images];

  return (
    <section ref={sectionRef} className="pt-24 sm:pt-32 md:pt-40 pb-20 bg-[#0C0C0C] overflow-hidden flex flex-col gap-12">
      
      {/* Massive Text Marquee */}
      <div className="w-[300%] sm:w-[200%] flex border-y border-[#D7E2EA]/10 py-6">
        <motion.div 
          className="flex whitespace-nowrap text-[#D7E2EA]/20 font-black uppercase text-[clamp(4rem,8vw,100px)] leading-none tracking-tight"
          style={{ x: textX }}
        >
          <span>ULTRA-FAST FIBER • RTX 4090 RIGS • 240HZ MONITORS • ESPORTS ARENA • PREMIUM LOUNGE •&nbsp;</span>
          <span>ULTRA-FAST FIBER • RTX 4090 RIGS • 240HZ MONITORS • ESPORTS ARENA • PREMIUM LOUNGE •&nbsp;</span>
        </motion.div>
      </div>

      {/* Image Marquee */}
      <div className="w-[400%] sm:w-[300%] md:w-[200%]">
        <motion.div 
          className="flex gap-4 sm:gap-6 px-4"
          style={{ x: imagesX }}
        >
          {tripledImages.map((url, i) => (
            <img 
              key={i} 
              src={url} 
              alt="Gaming Vibe" 
              className="w-[320px] sm:w-[420px] h-[200px] sm:h-[270px] rounded-2xl sm:rounded-3xl object-cover shrink-0 border border-[#D7E2EA]/20 shadow-[0_0_30px_rgba(118,33,176,0.1)]" 
              loading="lazy" 
            />
          ))}
        </motion.div>
      </div>

    </section>
  );
};
