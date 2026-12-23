import React, { useState } from 'react';
import { ArrowRight, ChevronDown, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  onOpenProject?: (slug: string) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onOpenProject }) => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="projects"
      className="bg-hex py-[90px] bg-gradient-to-b from-[#E8F7F4]/70 via-[#E8F7F4] to-[#F8FBFC] relative z-10"
    >
      <div className="max-w-[1100px] mx-auto px-[5%]">
        <Reveal>
          <div className="text-[0.72rem] text-[#087F68] tracking-[0.18em] uppercase font-semibold mb-2">
            My Work
          </div>
          <h2 className="font-serif-display text-[clamp(2rem,4vw,3rem)] font-bold text-[#063B3B] mb-10 leading-[1.15]">
            Research <span className="text-[#087F68]">Projects</span>
          </h2>
        </Reveal>

        <div className="space-y-7">
          {PROJECTS.map((project, idx) => {
            const isOpen = !!expandedIds[project.id];
            return (
              <Reveal key={project.id} delayMs={Math.min(idx * 100, 300)}>
                <div className="bg-[#F8FBFC] border border-[#D8EAE6] shadow-[0_4px_20px_rgba(6,59,59,0.04)] rounded-[14px] p-8 relative overflow-hidden transition-all duration-200 hover:border-[#087F68] hover:-translate-y-1 before:content-[''] before:absolute before:top-0 before:inset-x-0 before:h-[3px] before:bg-gradient-to-r before:from-[#063B3B] before:to-[#087F68]">
                  {project.badge && (
                    <div className="inline-flex items-center gap-1.5 bg-[#E8F7F4] border border-[#A7D8C9] text-[#063B3B] text-[0.7rem] font-bold tracking-[0.1em] py-1 px-3 rounded-[20px] mb-2.5 uppercase">
                      {project.badge}
                    </div>
                  )}

                  <div className="text-[0.7rem] text-[#087F68] font-bold tracking-[0.14em] uppercase mb-2">
                    {project.type}
                  </div>

                  <h3 className="font-serif-display text-[1.45rem] font-bold text-[#063B3B] mb-3 leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-[#52676B] text-[0.86rem] leading-[1.8] mb-4">
                    <strong className="text-[#063B3B]">Objective: </strong>
                    {project.objective}
                  </p>

                  {project.description && (
                    <p className="text-[#52676B] text-[0.86rem] leading-[1.8] mb-4">
                      {project.description}
                    </p>
                  )}

                  <div className="text-[#063B3B] text-[0.85rem] leading-[1.8] mb-4 p-4 bg-[#E8F7F4] border border-[#A7D8C9] rounded-lg">
                    <strong className="text-[#087F68]">{project.summaryLabel} </strong>
                    {project.summaryText}
                  </div>

                  {/* Interactive Expandable Highlights */}
                  <div className="my-4">
                    <button
                      type="button"
                      onClick={() => toggleExpand(project.id)}
                      aria-expanded={isOpen}
                      className="bg-[#E8F7F4]/80 text-[#087F68] text-[0.82rem] font-bold cursor-pointer inline-flex items-center gap-1.5 py-1.5 px-3.5 border border-[#087F68]/45 rounded-[7px] transition-colors duration-200 hover:bg-[#087F68] hover:text-[#F8FBFC] hover:border-[#087F68]"
                    >
                      <span>{project.expandLabel}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="pt-3.5">
                        <ul className="p-4 bg-[#E8F7F4]/60 border border-[#D8EAE6] rounded-[10px] list-disc pl-8 space-y-1 text-[#52676B] text-[0.83rem] leading-[1.85] marker:text-[#087F68]">
                          {project.highlights.map((item, hIdx) => (
                            <li key={hIdx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Research Domain Tags */}
                  <div className="flex flex-wrap gap-2 mb-3.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-[#E8F7F4]/70 border border-[#D8EAE6] text-[#52676B] text-[0.72rem] font-medium py-1 px-2.5 rounded-[5px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Bioinformatics / Analytics Tools */}
                  {project.tools && project.tools.length > 0 && (
                    <div className={project.linkUrl || project.detailSlug ? 'mb-4' : ''}>
                      <div className="text-[0.7rem] text-[#52676B] font-bold tracking-[0.1em] uppercase mb-2">
                        Tools Used
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {project.tools.map((tool) => (
                          <span
                            key={tool}
                            className="bg-[#A7D8C9]/30 border border-[#A7D8C9] text-[#063B3B] text-[0.7rem] py-1 px-2.5 rounded-[5px] font-semibold"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {(project.linkUrl || project.detailSlug) && (
                    <div className="flex flex-wrap gap-3 mt-5">
                      {project.detailSlug ? (
                        <button
                          type="button"
                          onClick={() => onOpenProject?.(project.detailSlug!)}
                          className="bg-[#063B3B] text-[#F8FBFC] py-2.5 px-5 rounded-[7px] font-bold text-[0.85rem] inline-flex items-center gap-2 border-none cursor-pointer transition-all duration-200 hover:bg-[#042B2B] hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(6,59,59,0.22)] whitespace-nowrap"
                        >
                          <span>{project.linkLabel || '🔗 View Project'}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <a
                          href={project.linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-[#063B3B] text-[#F8FBFC] py-2.5 px-5 rounded-[7px] font-bold text-[0.85rem] inline-flex items-center gap-2 transition-all duration-200 hover:bg-[#042B2B] hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(6,59,59,0.22)] whitespace-nowrap"
                        >
                          <span>{project.linkLabel || 'View Project'}</span>
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
