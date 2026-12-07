
import React from 'react';
import { SKILLS_LIST } from '../constants';

const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-24 px-6 md:px-10 border-t border-black/5">
      <div className="pill border-black text-black inline-flex items-center gap-2 text-xs font-bold mb-16 uppercase tracking-widest">
          ✦ Стек и инструменты
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="space-y-8">
          <h3 className="font-brutal text-xl text-black/40">Design & Management</h3>
          <div className="flex flex-wrap gap-3">
            {SKILLS_LIST.tools.map(tool => (
              <span key={tool} className="px-5 py-2 border border-black/20 rounded-full font-bold text-xs hover:border-black transition-colors">
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <h3 className="font-brutal text-xl text-black">AI Expertize</h3>
          <div className="flex flex-wrap gap-3">
            {SKILLS_LIST.ai.map(tool => (
              <span key={tool} className="px-5 py-2 bg-neon text-dark rounded-full font-bold text-xs">
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <h3 className="font-brutal text-xl text-black/40">Tech & Bots</h3>
          <div className="flex flex-wrap gap-3">
            {SKILLS_LIST.tech.map(tool => (
              <span key={tool} className="px-5 py-2 border border-black/20 rounded-full font-bold text-xs hover:border-black transition-colors">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
