
import React from 'react';
import { CASE_STUDIES } from '../constants';

const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="py-24 px-6 md:px-10">
      <div className="pill border-black text-black inline-flex items-center gap-2 text-xs font-bold mb-16 uppercase tracking-widest">
          ✦ Этапы карьеры
      </div>

      <div className="space-y-32">
        {CASE_STUDIES.map((caseStudy, idx) => {
          const hasPresentations = !!caseStudy.presentations && caseStudy.presentations.length > 0;
          const hasImages = !!caseStudy.images && caseStudy.images.length > 0;
          const imageOnRight = caseStudy.imageSide ? caseStudy.imageSide === 'right' : idx % 2 !== 0;
          return (
          <div key={caseStudy.id} className="space-y-10">
            <div className={`flex flex-col ${imageOnRight ? 'md:flex-row-reverse' : 'md:flex-row'} gap-10 md:gap-20 items-center`}>
              {/* Image Frame Column - only shown when there's a single feature image */}
              {caseStudy.imageUrl && (
                <div className="w-full md:w-[35%]">
                  <div className="aspect-[4/3] overflow-hidden rounded-[30px] border border-black/10 relative group bg-black/[0.03] flex items-center justify-center p-6 transition-colors hover:bg-black/5">
                    <img 
                      src={caseStudy.imageUrl} 
                      alt={caseStudy.company} 
                      className="max-w-full max-h-full object-contain transition-all duration-700 group-hover:scale-110"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = `https://via.placeholder.com/600x400/111/fff?text=${caseStudy.company}`;
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                       <div className="font-brutal text-lg text-neon">{caseStudy.company}</div>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Content Column - takes full width when there's no feature image */}
              <div className={`w-full space-y-6 ${caseStudy.imageUrl ? 'md:w-[60%]' : ''}`}>
                <div className="inline-block px-4 py-1 bg-neon text-dark font-bold text-[10px] uppercase tracking-widest rounded-full">
                  {caseStudy.role}
                </div>
                <div className="space-y-2">
                  <h3 className="font-brutal text-2xl md:text-3xl leading-tight">{caseStudy.company}</h3>
                  {caseStudy.tagline && (
                    <p className="font-brutal text-lg md:text-xl leading-tight">{caseStudy.tagline}</p>
                  )}
                </div>
                
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-black/50">{caseStudy.taskPoints ? 'Задача:' : 'Бизнес-задача:'}</h4>
                  {caseStudy.task && (
                    <p className="text-base font-medium leading-snug">{caseStudy.task}</p>
                  )}
                  {caseStudy.taskPoints && (
                    <ul className="grid grid-cols-1 gap-2">
                      {caseStudy.taskPoints.map((point, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm font-medium leading-snug">
                          <span className="text-black">✦</span> {point}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {caseStudy.idea && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-black/50">Идея и механика:</h4>
                    <p className="text-sm font-medium leading-relaxed">{caseStudy.idea}</p>
                  </div>
                )}

                {caseStudy.reasons && caseStudy.reasons.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-black/50">Почему это сработает:</h4>
                    <ol className="grid grid-cols-1 gap-4">
                      {caseStudy.reasons.map((reason, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm leading-relaxed">
                          <span className="font-bold">{i + 1}.</span>
                          <div>
                            <div className="font-bold">{reason.title}</div>
                            <div className="font-medium text-black/80">{reason.text}</div>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {caseStudy.realization.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-black/50">Реализация:</h4>
                    <ul className="grid grid-cols-1 gap-3">
                      {caseStudy.realization.map((step, i) => (
                        <li key={i} className="flex items-start gap-3 text-[13px] font-bold text-black/80">
                          <span className="text-black">✦</span> {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Call to action button - only when there's a folder link */}
                {caseStudy.folderUrl && (
                  <div className="pt-4">
                    <a 
                      href={caseStudy.folderUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-4 px-6 py-2.5 border-2 border-black text-black font-brutal text-sm rounded-full hover:bg-black hover:text-white transition-all duration-300 group/btn"
                    >
                      Ознакомиться с кейсами
                      <svg 
                        width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"
                        className="transform group-hover/btn:translate-x-1 transition-transform"
                      >
                        <path d="M7 17L17 7M17 7H7M17 7V17" />
                      </svg>
                    </a>
                  </div>
                )}

                <div className="pt-4 flex items-center gap-3">
                  <div className="w-8 h-[1px] bg-black/30" />
                  <p className="font-bold text-[10px] uppercase tracking-[0.2em] text-black/60">
                    {caseStudy.period}
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive presentation embeds - clickable, slide-by-slide navigation */}
            {hasPresentations && (
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-black/50">Примеры кейсов:</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {caseStudy.presentations!.map((pres, i) => (
                    <div key={i} className="space-y-2">
                      <div className="aspect-video rounded-2xl overflow-hidden border border-black/10 bg-black/[0.03]">
                        <iframe
                          src={pres.url}
                          className="w-full h-full"
                          frameBorder="0"
                          allowFullScreen
                          title={pres.title}
                        />
                      </div>
                      <p className="text-xs font-bold text-black/70 text-center">{pres.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Additional photo gallery */}
            {hasImages && (
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-black/50">Визуализация:</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {caseStudy.images!.map((img, i) => (
                    <div key={i} className="aspect-[4/5] rounded-2xl overflow-hidden border border-black/10 bg-black/[0.03]">
                      <img
                        src={img}
                        alt={`${caseStudy.company} ${i + 1}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = `https://via.placeholder.com/400x500/111/fff?text=${caseStudy.company}`;
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          );
        })}
      </div>
    </section>
  );
};

export default ProjectsSection;
