import { useMemo, useState, type MouseEvent } from 'react';
import { ArrowUpRight, Search, Star } from 'lucide-react';
import {
  CURATED_PROJECTS,
  type CuratedProject,
  type GitHubRepoSummary,
  type ProjectCategory,
} from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';
import { ScrollReveal } from './ScrollReveal';

type FilterValue = 'All' | ProjectCategory;
type ViewMode = 'curated' | 'github';

const FILTER_OPTIONS: FilterValue[] = ['All', 'Backend', 'AI & Data', 'Full-Stack'];

interface ProjectsSectionProps {
  onSelectProject: (project: CuratedProject) => void;
  repos: GitHubRepoSummary[];
  reposLoading: boolean;
  isLiveData: boolean;
}

export function ProjectsSection({
  onSelectProject,
  repos,
  reposLoading,
  isLiveData,
}: ProjectsSectionProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('curated');
  const [filter, setFilter] = useState<FilterValue>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [languageFilter, setLanguageFilter] = useState('All');

  const filteredCurated = useMemo(() => {
    if (filter === 'All') return CURATED_PROJECTS;
    return CURATED_PROJECTS.filter((project) => project.category === filter);
  }, [filter]);

  const availableLanguages = useMemo(() => {
    const langs = new Set<string>();
    for (const repo of repos) {
      if (repo.language) langs.add(repo.language);
    }
    return ['All', ...Array.from(langs).sort()];
  }, [repos]);

  const filteredRepos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return repos
      .filter((repo) => !repo.fork)
      .filter((repo) => (languageFilter === 'All' ? true : repo.language === languageFilter))
      .filter((repo) => {
        if (!q) return true;
        return (
          repo.name.toLowerCase().includes(q) ||
          (repo.description && repo.description.toLowerCase().includes(q))
        );
      });
  }, [repos, languageFilter, searchQuery]);

  const handleCardSpotlight = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };

  const renderCard = (project: CuratedProject, aspectClass: string, delay = 0) => (
    <ScrollReveal key={project.id} delay={delay} className="h-full">
      <article
        onMouseMove={handleCardSpotlight}
        className="spotlight-card group h-full flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-[#131316] border border-[#E4E4E0] dark:border-[#242426] hover:border-[#1D4ED8]/40 dark:hover:border-[#60A5FA]/40 transition-all duration-200 hover:-translate-y-1"
      >
        <button
          type="button"
          onClick={() => onSelectProject(project)}
          className="relative z-10 flex flex-col h-full text-left w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8]"
        >
          <div
            className={`w-full overflow-hidden bg-[#ECECE8] dark:bg-[#1A1A1E] border-b border-[#E4E4E0] dark:border-[#242426] ${aspectClass}`}
          >
            <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
              <ProjectVisual project={project} />
            </div>
          </div>

          <div className="p-6 flex flex-col flex-1 justify-between gap-4">
            <div>
              <p className="text-xs text-[#6B6B65] dark:text-[#9CA3AF] flex items-center gap-2 mb-2">
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{project.year}</span>
              </p>
              <h3 className="font-display text-xl font-semibold tracking-tight text-[#141413] dark:text-[#F4F4F1] group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors">
                {project.title}
              </h3>
              <p className="mt-1.5 text-sm leading-[1.6] text-[#52524E] dark:text-[#A1A1AA]">
                {project.subtitle}
              </p>
            </div>

            <div className="pt-4 border-t border-[#F0F0EC] dark:border-[#202024] flex items-center justify-between gap-3">
              <span className="text-xs text-[#6B6B65] dark:text-[#9CA3AF] truncate">
                {project.stack.slice(0, 3).join(' · ')}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA] whitespace-nowrap shrink-0">
                <span>Inspect</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </div>
        </button>
      </article>
    </ScrollReveal>
  );

  const isBentoAll = viewMode === 'curated' && filter === 'All';

  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#141413] dark:text-[#F4F4F1]">
                Selected work
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#52524E] dark:text-[#A1A1AA]">
                Backend platforms, real-time systems, and applied AI tools built and shipped on GitHub.
                Click any project for architecture notes and source links.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Project view mode"
                className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#ECECE8] dark:bg-[#18181B]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'curated'}
                  onClick={() => setViewMode('curated')}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                    viewMode === 'curated'
                      ? 'bg-white dark:bg-[#27272A] text-[#141413] dark:text-[#F4F4F1] shadow-xs'
                      : 'text-[#5A5A55] dark:text-[#A1A1AA] hover:text-[#141413] dark:hover:text-[#F4F4F1]'
                  }`}
                >
                  Curated Work
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'github'}
                  onClick={() => setViewMode('github')}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                    viewMode === 'github'
                      ? 'bg-white dark:bg-[#27272A] text-[#141413] dark:text-[#F4F4F1] shadow-xs'
                      : 'text-[#5A5A55] dark:text-[#A1A1AA] hover:text-[#141413] dark:hover:text-[#F4F4F1]'
                  }`}
                >
                  GitHub Index ({repos.filter((r) => !r.fork).length})
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {viewMode === 'curated' ? (
          <>
            <div className="flex flex-wrap items-center gap-2 mb-8 pb-5 border-b border-[#E4E4E0] dark:border-[#242426]">
              {FILTER_OPTIONS.map((option) => {
                const active = filter === option;
                const count =
                  option === 'All'
                    ? CURATED_PROJECTS.length
                    : CURATED_PROJECTS.filter((p) => p.category === option).length;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFilter(option)}
                    className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] inline-flex items-center gap-1.5 ${
                      active
                        ? 'bg-[#141413] text-white dark:bg-[#F4F4F1] dark:text-[#141413]'
                        : 'text-[#52524E] dark:text-[#A1A1AA] hover:bg-[#ECECE8] dark:hover:bg-[#1A1A1E] hover:text-[#141413] dark:hover:text-[#F4F4F1]'
                    }`}
                  >
                    <span>{option}</span>
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        active ? 'opacity-70' : 'text-[#8A8A84] dark:text-[#71717A]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {isBentoAll ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                  <div className="md:col-span-7">
                    {renderCard(CURATED_PROJECTS[0], 'aspect-[16/9]', 0)}
                  </div>
                  <div className="md:col-span-5">
                    {renderCard(CURATED_PROJECTS[1], 'aspect-[16/10] md:aspect-[4/3]', 60)}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                  <div className="md:col-span-5">
                    {renderCard(CURATED_PROJECTS[2], 'aspect-[16/10] md:aspect-[4/3]', 0)}
                  </div>
                  <div className="md:col-span-7">
                    {renderCard(CURATED_PROJECTS[3], 'aspect-[16/9]', 60)}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                  {CURATED_PROJECTS.slice(4, 7).map((project, idx) =>
                    renderCard(project, 'aspect-[4/3]', idx * 60)
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                  {CURATED_PROJECTS.slice(7).map((project, idx) =>
                    renderCard(project, 'aspect-[16/9]', idx * 60)
                  )}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                {filteredCurated.map((project, idx) =>
                  renderCard(project, 'aspect-[16/10]', (idx % 2) * 60)
                )}
              </div>
            )}
          </>
        ) : (
          <div className="animate-panel-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-5 border-b border-[#E4E4E0] dark:border-[#242426]">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-[#6B6B65] dark:text-[#9CA3AF] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search repositories by name or description..."
                  aria-label="Search GitHub repositories"
                  className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg bg-white dark:bg-[#131316] border border-[#DFDFDA] dark:border-[#27272A] text-[#141413] dark:text-[#F4F4F1] placeholder:text-[#787872] dark:placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                />
              </div>

              <div className="flex items-center gap-3">
                <label
                  htmlFor="lang-filter"
                  className="text-xs text-[#6B6B65] dark:text-[#9CA3AF] whitespace-nowrap"
                >
                  Language
                </label>
                <select
                  id="lang-filter"
                  value={languageFilter}
                  onChange={(e) => setLanguageFilter(e.target.value)}
                  className="px-3 py-2 text-sm rounded-lg bg-white dark:bg-[#131316] border border-[#DFDFDA] dark:border-[#27272A] text-[#141413] dark:text-[#F4F4F1] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                >
                  {availableLanguages.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {reposLoading ? (
              <div className="py-12 text-center text-sm text-[#5A5A55] dark:text-[#9CA3AF]">
                Loading repositories from GitHub...
              </div>
            ) : filteredRepos.length === 0 ? (
              <div className="py-12 text-center text-sm text-[#5A5A55] dark:text-[#9CA3AF]">
                No repositories match your current search or filter.
              </div>
            ) : (
              <div className="divide-y divide-[#E4E4E0] dark:divide-[#242426] border-b border-[#E4E4E0] dark:border-[#242426]">
                {filteredRepos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F2F2EE]/70 dark:hover:bg-[#131316] px-2 -mx-2 rounded-lg transition-colors"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <span className="font-display text-base font-semibold text-[#141413] dark:text-[#F4F4F1] group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors break-words">
                          {repo.name}
                        </span>
                        {repo.language && (
                          <span className="text-xs text-[#6B6B65] dark:text-[#9CA3AF]">
                            {repo.language}
                          </span>
                        )}
                      </div>
                      {repo.description && (
                        <p className="mt-1 text-sm text-[#52524E] dark:text-[#A1A1AA] max-w-2xl">
                          {repo.description}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-5 shrink-0 text-xs text-[#6B6B65] dark:text-[#9CA3AF] tabular-nums">
                      {repo.stargazers_count > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <Star className="w-3.5 h-3.5" />
                          <span>{repo.stargazers_count}</span>
                        </span>
                      )}
                      <span className="font-mono">
                        {repo.updated_at ? repo.updated_at.slice(0, 10) : ''}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] opacity-70 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </a>
                ))}
              </div>
            )}

            <p className="mt-4 text-xs text-[#6B6B65] dark:text-[#71717A]">
              {isLiveData
                ? 'Synced live from github.com/tanishsingh03.'
                : 'Showing archived repository index.'}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
