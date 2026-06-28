import React from 'react';
import { FadeIn } from '../ui/FadeIn';
import { AnimatedText } from '../ui/AnimatedText';
import { ContactButton } from '../ui/Buttons';
import { Gamepad2, Mouse, Keyboard, MonitorPlay } from 'lucide-react';

export const AboutSection = () => {
  const text = "With a relentless passion for competitive gaming and community building, we focus on delivering the ultimate setup for players. Whether you're a casual gamer or a professional esports athlete, we truly enjoy providing an environment where you can aim higher and stand out. Let's dominate the leaderboards together!";

  return (
    <section id="about" className="min-h-screen relative flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 bg-[#0C0C0C]">
      {/* Decorative corners using Lucide icons */}
      <FadeIn delay={0.1} x={-80} y={0} duration={0.9} className="absolute top-[5%] sm:top-[10%] left-[2%] sm:left-[8%] md:left-[12%] text-purple-500/30 w-16 h-16 sm:w-24 sm:h-24 md:w-32 md:h-32">
        <Gamepad2 className="w-full h-full drop-shadow-[0_0_30px_rgba(168,85,247,0.5)]" strokeWidth={1} />
      </FadeIn>
      <FadeIn delay={0.25} x={-80} y={0} duration={0.9} className="absolute bottom-[5%] sm:bottom-[10%] left-[5%] sm:left-[12%] md:left-[15%] text-blue-500/30 w-12 h-12 sm:w-20 sm:h-20 md:w-28 md:h-28">
        <Mouse className="w-full h-full drop-shadow-[0_0_30px_rgba(59,130,246,0.5)]" strokeWidth={1} />
      </FadeIn>
      <FadeIn delay={0.15} x={80} y={0} duration={0.9} className="absolute top-[5%] sm:top-[10%] right-[2%] sm:right-[8%] md:right-[12%] text-pink-500/30 w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36">
        <Keyboard className="w-full h-full drop-shadow-[0_0_30px_rgba(236,72,153,0.5)]" strokeWidth={1} />
      </FadeIn>
      <FadeIn delay={0.3} x={80} y={0} duration={0.9} className="absolute bottom-[5%] sm:bottom-[10%] right-[5%] sm:right-[12%] md:right-[15%] text-indigo-500/30 w-14 h-14 sm:w-24 sm:h-24 md:w-32 md:h-32">
        <MonitorPlay className="w-full h-full drop-shadow-[0_0_30px_rgba(99,102,241,0.5)]" strokeWidth={1} />
      </FadeIn>

      <div className="flex flex-col items-center z-10 w-full max-w-4xl mx-auto">
        <FadeIn delay={0} y={40}>
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center text-[clamp(3rem,12vw,160px)]">
            About Us
          </h2>
        </FadeIn>
        
        <div className="h-10 sm:h-14 md:h-16"></div>
        
        <AnimatedText 
          text={text} 
          className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px] text-[clamp(1rem,2vw,1.35rem)]"
        />
        
        <div className="h-16 sm:h-20 md:h-24"></div>
        
        <FadeIn delay={0.2} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
};
