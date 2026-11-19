import React from 'react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export const AchievementsSection: React.FC = () => {
  return (
    <section id="achievements" className="bg-helix bg-[#F8FBFC] py-[90px] relative z-10">
      <div className="max-w-[1100px] mx-auto px-[5%]">
        <Reveal>
          <div className="text-[0.72rem] text-[#087F68] tracking-[0.18em] uppercase font-semibold mb-2">
            Recognition
          </div>
          <h2 className="font-serif-display text-[clamp(2rem,4vw,3rem)] font-bold text-[#063B3B] mb-10 leading-[1.15]">
            Achievements <span className="text-[#087F68]">&amp; Awards</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ACHIEVEMENTS.map((ach, idx) => (
            <Reveal key={ach.title} delayMs={(idx * 100) as 0 | 100 | 200 | 300}>
              <div className="h-full bg-[#F8FBFC] border border-[#D8EAE6] shadow-[0_4px_16px_rgba(6,59,59,0.03)] rounded-[14px] p-7 relative overflow-hidden transition-all duration-200 hover:border-[#087F68] hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(8,127,104,0.12)] before:content-[''] before:absolute before:top-0 before:inset-x-0 before:h-[3px] before:bg-gradient-to-r before:from-[#063B3B] before:to-[#087F68]">
                <div className="absolute top-4 right-4 bg-[#E8F7F4] border border-[#A7D8C9] text-[#063B3B] text-[0.68rem] font-bold py-[3px] px-2.5 rounded-[5px] tabular-nums">
                  {ach.year}
                </div>
                <div className="text-[2rem] mb-3">{ach.icon}</div>
                <h3 className="font-serif-display text-[1.18rem] font-bold text-[#063B3B] mb-1 pr-10">
                  {ach.title}
                </h3>
                <div className="text-[#087F68] text-[0.82rem] font-semibold mb-2.5">
                  {ach.organization}
                </div>
                <p className="text-[#52676B] text-[0.81rem] leading-[1.75]">{ach.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
