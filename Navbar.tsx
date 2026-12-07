
import React from 'react';
import { Section } from '../types';

const Navbar: React.FC = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 md:px-10 md:py-5 bg-white/85 backdrop-blur-md flex flex-wrap items-center justify-between gap-4">
      <div className="flex gap-3">
        <button onClick={() => scrollTo('hero')} className="pill text-black font-bold text-xs">
          Alina Zenger
        </button>
        <button className="pill text-black flex items-center gap-2 text-xs font-bold">
          <div className="w-4 h-4 rounded-full bg-neon flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
          </div>
          Portfolio
        </button>
      </div>
      
      <div className="flex-1 h-[1px] bg-black/20 hidden lg:block mx-10 relative">
         <div className="absolute right-0 -top-2 flex gap-2">
            <span className="text-black text-lg">✦</span>
            <span className="text-black/40 text-lg">✦</span>
            <span className="text-black text-lg">✦</span>
         </div>
      </div>

      <div className="flex gap-4 items-center">
        <div className="text-black font-brutal text-base">2026</div>
      </div>
    </nav>
  );
};

export default Navbar;
