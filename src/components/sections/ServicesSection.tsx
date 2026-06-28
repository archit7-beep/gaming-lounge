import React from 'react';
import { FadeIn } from '../ui/FadeIn';

const services = [
  {
    num: "01",
    name: "High-End PCs",
    desc: "Experience zero lag and maximum frames with our state-of-the-art gaming rigs, featuring RTX 4090s and 240Hz monitors tailored for the most demanding competitive titles."
  },
  {
    num: "02",
    name: "Console Arenas",
    desc: "Kick back in our premium console lounges equipped with PS5s, Xbox Series X, and massive 4K OLED TVs for the ultimate local multiplayer and fighting game sessions."
  },
  {
    num: "03",
    name: "VR Immersion",
    desc: "Step into the metaverse with our dedicated VR spaces. Fully tracked, wireless experiences that add physical energy to your gaming sessions."
  },
  {
    num: "04",
    name: "Esports Tournaments",
    desc: "Compete against the best in our weekly and monthly LAN tournaments. Professional casting, main stage setups, and massive prize pools await."
  },
  {
    num: "05",
    name: "Cafe & Lounge",
    desc: "Fuel up with our bespoke gamer-focused menu. Energy drinks, gourmet snacks, and a relaxing vibe to unwind between intense ranked matches."
  }
];

export const ServicesSection = () => {
  return (
    <section id="pricing" className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 relative z-20">
      <FadeIn delay={0} y={40}>
        <h2 className="text-[#0C0C0C] font-black uppercase text-center text-[clamp(3rem,12vw,160px)] mb-16 sm:mb-20 md:mb-28 leading-none">
          Services
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto flex flex-col">
        {services.map((svc, i) => (
          <FadeIn 
            key={svc.num} 
            delay={i * 0.1} 
            className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12 py-8 sm:py-10 md:py-12 border-b border-[#0C0C0C]/15 last:border-0"
          >
            <div className="text-[#0C0C0C] font-black text-[clamp(3rem,10vw,140px)] leading-none md:w-1/3">
              {svc.num}
            </div>
            <div className="flex flex-col gap-3 md:w-2/3">
              <h3 className="text-[#0C0C0C] font-medium uppercase text-[clamp(1rem,2.2vw,2.1rem)]">
                {svc.name}
              </h3>
              <p className="text-[#0C0C0C] font-light leading-relaxed max-w-2xl text-[clamp(0.85rem,1.6vw,1.25rem)] opacity-60">
                {svc.desc}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};
