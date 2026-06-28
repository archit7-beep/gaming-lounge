import React from 'react';
import { Navbar } from './components/ui/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { MarqueeSection } from './components/sections/MarqueeSection';
import { AboutSection } from './components/sections/AboutSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { EventsSection } from './components/sections/EventsSection';

function App() {
  return (
    <div className="w-full bg-[#0C0C0C]">
      <Navbar />
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <EventsSection />
      
      {/* Contact Section Placeholder */}
      <section id="contact" className="py-20 flex justify-center bg-[#0C0C0C]">
        <p className="text-[#D7E2EA]/50 text-sm font-medium uppercase tracking-widest">© 2026 Nexus Gaming Lounge</p>
      </section>
    </div>
  );
}

export default App;
