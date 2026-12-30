import { useMemo, useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import {
  CURATED_PROJECTS,
  ENGINEERING_PRINCIPLES,
  TECH_STACK_GROUPS,
  type CuratedProject,
} from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

const PRINCIPLE_PROJECTS: Record<string, string[]> = {
  '01': ['ordermitra', 'hirehub'],
  '02': ['hirehub', 'ordermitra', 'meetsync'],
  '03': ['hospintel', 'hirehub', 'ordermitra'],
  '04': ['ordermitra', 'springboot-guide'],
  '05': ['ordermitra', 'rabbtti-ai', 'meetsync'],
  '06': ['agent-run-explorer', 'marketai'],
};

interface PrinciplesAndStackProps {
  onSelectProject: (project: CuratedProject) => void;
}

export function PrinciplesAndStack({ onSelectProject }: PrinciplesAndStackProps) {
  const [openPrinciple, setOpenPrinciple] = useState<string>('01');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const matchingProjects = useMemo(() => {
    if (!selectedSkill) return [];
    const key = selectedSkill.toLowerCase().replace(/[^a-z0-9]/g, '');
    return CURATED_PROJECTS.filter((project) =>
      project.stack.some((tech) => {
        const normalized = tech.toLowerCase().replace(/[^a-z0-9]/g, '');
        return normalized.includes(key) || key.includes(normalized);
      })
    );
  }, [selectedSkill]);

  const handleSkillClick = (skill: string) => {
    setSelectedSkill((prev) => (prev === skill ? null : skill));
  };

  return (
    <section
      id="principles"
      className="py-20 md:py-28 border-t border-[#E4E4E0] dark:border-[#242426] bg-[#F3F3EF] dark:bg-[#0F0F11]"
    >
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
          <ScrollReveal className="lg:col-span-6">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#141413] dark:text-[#F4F4F1]">
                Engineering principles
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#52524E] dark:text-[#A1A1AA] max-w-[50ch]">
                Select any principle to inspect how it shows up inside shipped projects.
              </p>

              <div className="mt-10 divide-y divide-[#DFDFD9] dark:divide-[#242426] border-t border-b border-[#DFDFD9] dark:border-[#242426]">
                {ENGINEERING_PRINCIPLES.map((principle) => {
                  const isOpen = openPrinciple === principle.index;
                  const relatedIds = PRINCIPLE_PROJECTS[principle.index] || [];
                  const relatedProjects = relatedIds
                    .map((id) => CURATED_PROJECTS.find((p) => p.id === id))
                    .filter((p): p is CuratedProject => Boolean(p));

                  return (
                    <div key={principle.index} className="py-4">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenPrinciple((prev) =>
                            prev === principle.index ? '' : principle.index
                          )
                        }
                        className="w-full text-left grid grid-cols-12 gap-3 items-baseline py-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-sm"
                      >
                        <span className="col-span-2 sm:col-span-1 font-mono text-xs text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">
                          {principle.index}.
                        </span>
                        <div className="col-span-9 sm:col-span-10">
                          <h3 className="font-display text-lg font-semibold text-[#141413] dark:text-[#F4F4F1] group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors">
                            {principle.title}
                          </h3>
                        </div>
                        <span className="col-span-1 flex justify-end self-center text-[#6B6B65] dark:text-[#9CA3AF]">
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-[#1D4ED8] dark:text-[#60A5FA]' : ''
                            }`}
                          />
                        </span>
                      </button>

                      {isOpen && (
                        <div className="animate-panel-in grid grid-cols-12 gap-3 mt-1.5 pb-1">
                          <div className="col-span-2 sm:col-span-1" />
                          <div className="col-span-10 sm:col-span-11 space-y-2.5">
                            <p className="text-sm leading-[1.6] text-[#52524E] dark:text-[#A1A1AA]">
                              {principle.description}
                            </p>
                            {relatedProjects.length > 0 && (
                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                                <span className="text-[#6B6B65] dark:text-[#71717A]">
                                  Applied in:
                                </span>
                                {relatedProjects.map((project, idx) => (
                                  <span key={project.id} className="inline-flex items-center gap-3">
                                    <button
                                      type="button"
                                      onClick={() => onSelectProject(project)}
                                      className="inline-flex items-center gap-0.5 font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-sm"
                                    >
                                      <span>{project.title}</span>
                                      <ArrowUpRight className="w-3 h-3" />
                                    </button>
                                    {idx < relatedProjects.length - 1 && (
                                      <span aria-hidden="true" className="text-[#A1A1AA]">
                                        ·
                                      </span>
                                    )}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100} className="lg:col-span-6">
            <div id="stack" className="scroll-mt-24">
              <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#141413] dark:text-[#F4F4F1]">
                Technical stack
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#52524E] dark:text-[#A1A1AA] max-w-[50ch]">
                Click any technology to jump to the projects built with it.
              </p>

              <div className="mt-10 divide-y divide-[#DFDFD9] dark:divide-[#242426] border-t border-b border-[#DFDFD9] dark:border-[#242426]">
                {TECH_STACK_GROUPS.map((group) => (
                  <div key={group.category} className="py-5">
                    <h3 className="text-sm font-semibold text-[#141413] dark:text-[#F4F4F1] mb-2">
                      {group.category}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm leading-[1.75]">
                      {group.items.map((item, idx) => {
                        const isSelected = selectedSkill === item;
                        return (
                          <span key={item} className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleSkillClick(item)}
                              className={`transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-sm ${
                                isSelected
                                  ? 'text-[#1D4ED8] dark:text-[#60A5FA] font-semibold underline underline-offset-4'
                                  : 'text-[#52524E] dark:text-[#A1A1AA] hover:text-[#141413] dark:hover:text-[#F4F4F1] hover:underline underline-offset-4 decoration-[#C8C8C2] dark:decoration-[#3F3F46]'
                              }`}
                            >
                              {item}
                            </button>
                            {idx < group.items.length - 1 && (
                              <span aria-hidden="true" className="text-[#B4B4AE] dark:text-[#52525B]">
                                ·
                              </span>
                            )}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {selectedSkill && (
                <div className="animate-panel-in mt-5 pt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span className="text-[#5A5A55] dark:text-[#9CA3AF]">
                      {matchingProjects.length > 0
                        ? `Projects using ${selectedSkill}:`
                        : `Core foundation applied across all builds (${selectedSkill}).`}
                    </span>
                    {matchingProjects.map((project, idx) => (
                      <span key={project.id} className="inline-flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex items-center gap-0.5 font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-sm"
                        >
                          <span>{project.title}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                        {idx < matchingProjects.length - 1 && (
                          <span aria-hidden="true" className="text-[#A1A1AA]">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedSkill(null)}
                    className="text-xs text-[#6B6B65] dark:text-[#9CA3AF] hover:text-[#141413] dark:hover:text-[#F4F4F1] underline underline-offset-2"
                  >
                    Clear
                  </button>
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
