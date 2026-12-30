import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { ProjectsSection } from './components/ProjectsSection';
import { ArchitectureExplorer } from './components/ArchitectureExplorer';
import { ProjectModal } from './components/ProjectModal';
import { PrinciplesAndStack } from './components/PrinciplesAndStack';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactFooter } from './components/ContactFooter';
import {
  CURATED_PROJECTS,
  FALLBACK_REPOS,
  PROFILE,
  type CuratedProject,
  type GitHubRepoSummary,
} from './data/portfolioData';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  });

  const [selectedProject, setSelectedProject] = useState<CuratedProject | null>(null);
  const [repos, setRepos] = useState<GitHubRepoSummary[]>(FALLBACK_REPOS);
  const [repoCount, setRepoCount] = useState<number>(48);
  const [reposLoading, setReposLoading] = useState<boolean>(true);
  const [isLiveData, setIsLiveData] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage access errors in restricted frames
    }
  }, [theme]);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function loadGitHubData() {
      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.handle}`, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }),
          fetch(
            `https://api.github.com/users/${PROFILE.handle}/repos?per_page=100&sort=updated`,
            {
              signal: controller.signal,
              headers: { Accept: 'application/vnd.github+json' },
            }
          ),
        ]);

        if (!active) return;

        if (profileRes.ok) {
          const profileData = await profileRes.json();
          if (typeof profileData?.public_repos === 'number') {
            setRepoCount(profileData.public_repos);
          }
        }

        if (reposRes.ok) {
          const reposData = await reposRes.json();
          if (Array.isArray(reposData) && reposData.length > 0) {
            setRepos(reposData);
            setIsLiveData(true);
          }
        }
      } catch {
        // Keep verified fallback repositories silently on network/rate-limit errors
      } finally {
        if (active) {
          setReposLoading(false);
        }
      }
    }

    loadGitHubData();

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenProjectById = (projectId: string) => {
    const found = CURATED_PROJECTS.find((p) => p.id === projectId);
    if (found) setSelectedProject(found);
  };

  return (
    <div className="min-h-screen bg-[#F8F8F6] text-[#141413] dark:bg-[#0B0B0C] dark:text-[#F4F4F1] transition-colors duration-200">
      <Navbar />

      <main>
        <Hero repoCount={repoCount} />
        <MarqueeRibbon />
        <ProjectsSection
          onSelectProject={setSelectedProject}
          repos={repos}
          reposLoading={reposLoading}
          isLiveData={isLiveData}
        />
        <ArchitectureExplorer onOpenProject={handleOpenProjectById} />
        <PrinciplesAndStack onSelectProject={setSelectedProject} />
        <AchievementsSection />
      </main>

      <ContactFooter theme={theme} onToggleTheme={toggleTheme} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={setSelectedProject}
      />
    </div>
  );
}
