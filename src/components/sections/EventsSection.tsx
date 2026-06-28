import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { LiveProjectButton } from '../ui/Buttons';

const events = [
  {
    num: "01",
    category: "Tournament",
    name: "Valorant Masters LAN",
    img: "/images/event_valorant.png",
    desc: "Join our monthly competitive 5v5 tournament. Huge prize pools, professional casting, and main stage seating."
  },
  {
    num: "02",
    category: "Community Event",
    name: "FGC Fight Night",
    img: "/images/event_console.png",
    desc: "Test your might on the newest arcade sticks and premium console lounge. Tekken, Street Fighter, and Smash."
  },
  {
    num: "03",
    category: "Showcase",
    name: "Hardware Expo",
    img: "/images/event_hardware.png",
    desc: "Get hands-on with the latest unreleased GPUs, custom water loops, and cutting-edge VR technology."
  }
];

const EventCard = ({ event, index, totalCards, progress }: any) => {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(progress, [index / totalCards, 1], [1, targetScale]);

  return (
    <div className="h-[90vh] flex items-start justify-center sticky top-20 md:top-28 w-full">
      <motion.div 
        style={{ 
          scale, 
          top: `calc(10vh + ${index * 28}px)` 
        }}
        className="w-full max-w-6xl mx-auto rounded-[30px] sm:rounded-[40px] md:rounded-[50px] border border-[#D7E2EA]/20 bg-[#0C0C0C] flex flex-col md:flex-row overflow-hidden shadow-[0_0_50px_rgba(118,33,176,0.15)]"
      >
        {/* Text Content Area */}
        <div className="p-8 sm:p-12 flex flex-col justify-between md:w-[45%] z-10 relative bg-[#0C0C0C]">
          <div>
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-purple-400 to-blue-600 font-black text-[clamp(3rem,6vw,80px)] leading-none block mb-4">
              {event.num}
            </span>
            <span className="text-[#D7E2EA]/60 uppercase tracking-widest text-xs sm:text-sm font-medium block mb-2">
              {event.category}
            </span>
            <h3 className="text-white font-black uppercase text-[clamp(1.5rem,3vw,3rem)] leading-tight mb-6">
              {event.name}
            </h3>
            <p className="text-[#D7E2EA]/80 text-sm sm:text-base md:text-lg leading-relaxed font-light mb-8 max-w-sm">
              {event.desc}
            </p>
          </div>
          <div>
            <LiveProjectButton text="Register Now" />
          </div>
        </div>

        {/* Image Area - Huge Single Image */}
        <div className="md:w-[55%] relative h-[40vh] md:h-auto">
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C0C0C] to-transparent z-10 hidden md:block"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C] to-transparent z-10 md:hidden"></div>
          <img 
            src={event.img} 
            alt={event.name} 
            className="w-full h-full object-cover"
          />
        </div>
      </motion.div>
    </div>
  );
};

export const EventsSection = () => {
  const container = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end']
  });

  return (
    <section id="events" className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-30 relative px-5 sm:px-8 md:px-10 pb-32 border-t border-[#D7E2EA]/10">
      <div className="py-20 sm:py-24 md:py-32">
        <h2 className="hero-heading font-black uppercase text-center text-[clamp(3rem,12vw,160px)] leading-none drop-shadow-2xl">
          Events
        </h2>
      </div>
      
      <div ref={container} className="relative">
        {events.map((evt, i) => (
          <EventCard 
            key={evt.num} 
            event={evt} 
            index={i} 
            totalCards={events.length} 
            progress={scrollYProgress} 
          />
        ))}
      </div>
    </section>
  );
};
