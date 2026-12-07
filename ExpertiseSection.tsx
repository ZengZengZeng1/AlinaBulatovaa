
import React from 'react';
import { EXPERTISE } from '../constants';

const ExpertiseSection: React.FC = () => {
  return (
    <section className="py-20 px-6 md:px-10">
      <div className="pill border-black text-black inline-flex items-center gap-2 text-xs font-bold mb-16 uppercase tracking-widest">
          ✦ Области экспертизы
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {EXPERTISE.map((area, idx) => (
          <div key={idx} className="bg-black/[0.03] border border-black/10 p-8 rounded-[40px] hover:border-black/40 transition-colors">
            <h3 className="font-brutal text-xl mb-6 leading-tight text-black">{area.category}</h3>
            <ul className="space-y-4">
              {area.items.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-black/80">
                  <div className="w-1.5 h-1.5 bg-black rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExpertiseSection;
