import React from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Reveal } from './Reveal';

export const SkillsSection: React.FC = () => {
  return (
    <section
      id="skills"
      className="bg-helix py-[90px] bg-gradient-to-b from-[#E8F7F4]/85 via-[#E8F7F4] to-[#E8F7F4]/85 relative z-10"
    >
      <div className="max-w-[1100px] mx-auto px-[5%]">
        <Reveal>
          <div className="text-[0.72rem] text-[#087F68] tracking-[0.18em] uppercase font-semibold mb-2">
            What I Know
          </div>
          <h2 className="font-serif-display text-[clamp(2rem,4vw,3rem)] font-bold text-[#063B3B] mb-10 leading-[1.15]">
            Technical <span className="text-[#087F68]">Skills</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILL_CATEGORIES.map((category, idx) => (
            <Reveal key={category.title} delayMs={(idx * 100) as 0 | 100 | 200 | 300}>
              <div className="h-full bg-[#F8FBFC] border border-[#D8EAE6] shadow-[0_4px_16px_rgba(6,59,59,0.04)] rounded-[13px] p-6 transition-all duration-200 hover:border-[#087F68] hover:-translate-y-1">
                <div className="text-[0.72rem] font-bold text-[#087F68] tracking-[0.14em] uppercase mb-4">
                  {category.title}
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-[#E8F7F4] border border-[#A7D8C9]/70 text-[#063B3B] text-[0.74rem] py-[5px] px-[11px] rounded-[20px] font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
