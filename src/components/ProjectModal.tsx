import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { CURATED_PROJECTS, type CuratedProject } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: CuratedProject | null;
  onClose: () => void;
  onNavigate: (project: CuratedProject) => void;
}

export function ProjectModal({ project, onClose, onNavigate }: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture'>('overview');

  useEffect(() => {
    setActiveTab('overview');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const currentIndex = CURATED_PROJECTS.findIndex((p) => p.id === project.id);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && currentIndex >= 0) {
        onNavigate(CURATED_PROJECTS[(currentIndex + 1) % CURATED_PROJECTS.length]);
      } else if (event.key === 'ArrowLeft' && currentIndex >= 0) {
        onNavigate(
          CURATED_PROJECTS[(currentIndex - 1 + CURATED_PROJECTS.length) % CURATED_PROJECTS.length]
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  const currentIndex = CURATED_PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject =
    CURATED_PROJECTS[(currentIndex - 1 + CURATED_PROJECTS.length) % CURATED_PROJECTS.length];
  const nextProject = CURATED_PROJECTS[(currentIndex + 1) % CURATED_PROJECTS.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        key={project.id}
        className="animate-modal-in relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#F8F8F6] dark:bg-[#111113] border border-[#E4E4E0] dark:border-[#27272A] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#F8F8F6]/95 dark:bg-[#111113]/95 backdrop-blur-md border-b border-[#E4E4E0] dark:border-[#242426]">
          <div className="flex items-center gap-2 text-xs text-[#5A5A55] dark:text-[#9CA3AF] truncate">
            <span className="font-mono tabular-nums text-[#1D4ED8] dark:text-[#60A5FA]">
              {String(currentIndex + 1).padStart(2, '0')} / {String(CURATED_PROJECTS.length).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums shrink-0">{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#141413] dark:text-[#F4F4F1] hover:bg-[#E8E8E3] dark:hover:bg-[#1F1F23] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="aspect-[16/9] w-full bg-[#ECECE8] dark:bg-[#18181B] overflow-hidden border-b border-[#E4E4E0] dark:border-[#242426]">
          <ProjectVisual project={project} />
        </div>

        <div className="p-6 md:p-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E4E4E0] dark:border-[#242426]">
            <div>
              <h2
                id="project-modal-title"
                className="font-display text-2xl md:text-4xl font-semibold tracking-tight text-[#141413] dark:text-[#F4F4F1]"
              >
                {project.title}
              </h2>
              <p className="mt-2 text-base text-[#52524E] dark:text-[#A1A1AA]">
                {project.subtitle}
              </p>
              {project.primaryMetric && (
                <p className="mt-2 text-xs font-mono text-[#1D4ED8] dark:text-[#60A5FA]">
                  {project.primaryMetric}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  project.liveUrl
                    ? 'text-[#141413] dark:text-[#F4F4F1] border border-[#D4D4CE] dark:border-[#323236] hover:bg-[#ECECE8] dark:hover:bg-[#1C1C20]'
                    : 'text-white bg-[#1D4ED8] hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]'
                }`}
              >
                <span>
                  {project.githubUrl === 'https://github.com/tanishsingh03'
                    ? 'View GitHub Profile'
                    : 'Source on GitHub'}
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Case study section"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#ECECE8] dark:bg-[#18181B] mt-6 mb-6"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'overview'}
              onClick={() => setActiveTab('overview')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                activeTab === 'overview'
                  ? 'bg-white dark:bg-[#27272A] text-[#141413] dark:text-[#F4F4F1] shadow-xs'
                  : 'text-[#5A5A55] dark:text-[#A1A1AA] hover:text-[#141413] dark:hover:text-[#F4F4F1]'
              }`}
            >
              Overview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'architecture'}
              onClick={() => setActiveTab('architecture')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                activeTab === 'architecture'
                  ? 'bg-white dark:bg-[#27272A] text-[#141413] dark:text-[#F4F4F1] shadow-xs'
                  : 'text-[#5A5A55] dark:text-[#A1A1AA] hover:text-[#141413] dark:hover:text-[#F4F4F1]'
              }`}
            >
              Architecture & Highlights
            </button>
          </div>

          {activeTab === 'overview' ? (
            <div key="overview" className="animate-panel-in grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
              <div className="md:col-span-7">
                <h3 className="text-sm font-semibold text-[#141413] dark:text-[#F4F4F1] mb-2">
                  Project Summary
                </h3>
                <p className="text-[15px] leading-[1.7] text-[#4A4A46] dark:text-[#B4B4BC]">
                  {project.summary}
                </p>
              </div>
              <div className="md:col-span-5 space-y-5">
                <div>
                  <h3 className="text-sm font-semibold text-[#141413] dark:text-[#F4F4F1] mb-1.5">
                    Role
                  </h3>
                  <p className="text-sm text-[#5A5A55] dark:text-[#A1A1AA]">{project.role}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#141413] dark:text-[#F4F4F1] mb-2">
                    Technologies
                  </h3>
                  <p className="text-sm leading-[1.7] text-[#5A5A55] dark:text-[#A1A1AA]">
                    {project.stack.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div key="architecture" className="animate-panel-in grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
              <div className="md:col-span-6">
                <h3 className="text-sm font-semibold text-[#141413] dark:text-[#F4F4F1] mb-2">
                  System Architecture
                </h3>
                <p className="text-[15px] leading-[1.7] text-[#4A4A46] dark:text-[#B4B4BC]">
                  {project.architecture}
                </p>
              </div>

              <div className="md:col-span-6">
                <h3 className="text-sm font-semibold text-[#141413] dark:text-[#F4F4F1] mb-3">
                  Key Highlights
                </h3>
                <ul className="space-y-2.5 text-sm leading-[1.55] text-[#4A4A46] dark:text-[#B4B4BC]">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="pb-2.5 border-b border-[#ECECE8] dark:border-[#202024] last:border-b-0 last:pb-0"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Previous / Next navigation */}
          <div className="mt-10 pt-6 border-t border-[#E4E4E0] dark:border-[#242426] flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onNavigate(prevProject)}
              className="group inline-flex items-center gap-2 text-sm text-[#52524E] dark:text-[#A1A1AA] hover:text-[#141413] dark:hover:text-[#F4F4F1] transition-colors min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-sm"
            >
              <ArrowLeft className="w-4 h-4 shrink-0 transition-transform group-hover:-translate-x-0.5" />
              <span className="truncate">{prevProject.title}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate(nextProject)}
              className="group inline-flex items-center gap-2 text-sm text-[#52524E] dark:text-[#A1A1AA] hover:text-[#141413] dark:hover:text-[#F4F4F1] transition-colors min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-sm"
            >
              <span className="truncate">{nextProject.title}</span>
              <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
