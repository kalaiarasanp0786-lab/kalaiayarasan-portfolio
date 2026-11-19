import React from 'react';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="bg-atom bg-[#F8FBFC] py-[90px] relative z-10">
      <div className="max-w-[1100px] mx-auto px-[5%]">
        <Reveal>
          <div className="text-[0.72rem] text-[#087F68] tracking-[0.18em] uppercase font-semibold mb-2">
            Work History
          </div>
          <h2 className="font-serif-display text-[clamp(2rem,4vw,3rem)] font-bold text-[#063B3B] mb-10 leading-[1.15]">
            Professional <span className="text-[#087F68]">Experience</span>
          </h2>
        </Reveal>

        <div className="space-y-6">
          {EXPERIENCE_ITEMS.map((exp, idx) => (
            <Reveal key={exp.role} delayMs={(idx * 100) as 0 | 100}>
              <div className="bg-[#F8FBFC] border border-[#D8EAE6] shadow-[0_4px_16px_rgba(6,59,59,0.03)] rounded-[14px] p-8 relative overflow-hidden transition-colors duration-200 hover:border-[#087F68] before:content-[''] before:absolute before:top-0 before:inset-x-0 before:h-[3px] before:bg-gradient-to-r before:from-[#063B3B] before:to-[#087F68]">
                <div className="flex justify-between items-start flex-wrap gap-2 mb-1.5">
                  <div className="font-serif-display text-[1.35rem] font-bold text-[#063B3B]">
                    {exp.role}
                  </div>
                  <div className="bg-[#E8F7F4] border border-[#A7D8C9] text-[#063B3B] text-[0.72rem] font-bold py-1 px-2.5 rounded-[5px] tabular-nums">
                    {exp.year}
                  </div>
                </div>
                <div className="text-[#087F68] font-medium text-[0.87rem] mb-4">{exp.company}</div>
                <ul className="list-none text-[#52676B] text-[0.85rem] leading-[1.85] space-y-1.5">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="pl-5 relative">
                      <span className="absolute left-0 text-[#087F68]">▸</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
