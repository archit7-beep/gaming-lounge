import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export const AnimatedText = ({ text, className = "" }: AnimatedTextProps) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2']
  });

  const characters = text.split('');

  return (
    <p ref={containerRef} className={className}>
      {characters.map((char, i) => {
        const start = i / characters.length;
        const end = start + (1 / characters.length);
        
        if (char === ' ') return <span key={i}>&nbsp;</span>;

        return (
          <span key={i} className="relative inline-block">
            <span className="opacity-0">{char}</span>
            <motion.span
              className="absolute left-0 top-0"
              style={{
                opacity: useTransform(scrollYProgress, [start, end], [0.2, 1])
              }}
            >
              {char}
            </motion.span>
          </span>
        );
      })}
    </p>
  );
};
