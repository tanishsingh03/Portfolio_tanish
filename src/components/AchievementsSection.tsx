import { useEffect, useState } from 'react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  LEADERSHIP,
  PROFILE,
  type AchievementItem,
} from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

const CODING_PROFILES = [
  { label: 'GitHub', handle: '@tanishsingh03', href: PROFILE.githubUrl },
  { label: 'Codeforces', handle: PROFILE.codeforcesHandle, href: PROFILE.codeforcesUrl },
  { label: 'LeetCode', handle: 'tanishsingh', href: PROFILE.leetcodeUrl },
  { label: 'GeeksforGeeks', handle: 'tanish23jjq7', href: PROFILE.gfgUrl },
  { label: 'LinkedIn', handle: 'Tanish Singh', href: PROFILE.linkedinUrl },
];

export function AchievementsSection() {
  const [lightboxItem, setLightboxItem] = useState<AchievementItem | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxItem(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxItem]);

  return (
    <section
      id="achievements"
      className="py-20 md:py-28 border-t border-[#E4E4E0] dark:border-[#242426]"
    >
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <ScrollReveal className="lg:col-span-4 space-y-8">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#141413] dark:text-[#F4F4F1]">
                Recognition & background
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#52524E] dark:text-[#A1A1AA]">
                Competitive engineering milestones, leadership experience, and Computer Science study.
              </p>
            </div>

            <div className="pt-6 border-t border-[#E4E4E0] dark:border-[#242426]">
              <p className="text-xs text-[#6B6B65] dark:text-[#9CA3AF] mb-1.5">Education</p>
              <h3 className="font-display text-lg font-semibold text-[#141413] dark:text-[#F4F4F1]">
                {PROFILE.university}
              </h3>
              <p className="text-sm text-[#52524E] dark:text-[#A1A1AA] mt-1">{PROFILE.degree}</p>
              <p className="text-sm text-[#52524E] dark:text-[#A1A1AA] mt-1 flex flex-wrap items-center gap-x-2">
                <span className="font-mono text-xs text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">
                  CGPA {PROFILE.cgpa}
                </span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE.duration}</span>
              </p>
              <p className="text-xs text-[#6B6B65] dark:text-[#9CA3AF] mt-1">
                {PROFILE.campusLocation}
              </p>
            </div>

            <div className="pt-6 border-t border-[#E4E4E0] dark:border-[#242426]">
              <p className="text-xs text-[#6B6B65] dark:text-[#9CA3AF] mb-3">
                Engineering Profiles
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                {CODING_PROFILES.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-2 border-b border-[#ECECE8] dark:border-[#1E1E22] text-sm hover:border-[#1D4ED8] dark:hover:border-[#60A5FA] transition-colors"
                  >
                    <span className="font-medium text-[#141413] dark:text-[#F4F4F1] group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors">
                      {item.label}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-[#6B6B65] dark:text-[#9CA3AF]">
                      <span>{item.handle}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <div className="lg:col-span-8 space-y-12">
            <div className="divide-y divide-[#E4E4E0] dark:divide-[#242426] border-t border-b border-[#E4E4E0] dark:border-[#242426]">
              {ACHIEVEMENTS.map((item, idx) => (
                <ScrollReveal key={item.title} delay={idx * 45}>
                  <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline group">
                    <div className="sm:col-span-3 font-mono text-2xl font-medium text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums transition-transform duration-200 group-hover:translate-x-0.5">
                      {item.metric}
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="font-display text-xl font-semibold text-[#141413] dark:text-[#F4F4F1]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-[1.65] text-[#52524E] dark:text-[#A1A1AA]">
                        {item.detail}
                      </p>

                      {item.image && (
                        <figure className="mt-5">
                          <button
                            type="button"
                            onClick={() => setLightboxItem(item)}
                            aria-label={`View full photo: ${item.title}`}
                            className="group/photo relative block w-full overflow-hidden rounded-xl border border-[#E4E4E0] dark:border-[#242426] bg-[#ECECE8] dark:bg-[#161618] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                          >
                            <img
                              src={item.image}
                              alt={item.imageAlt || item.title}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              className="w-full aspect-[16/10] object-cover object-center transition-transform duration-500 ease-out group-hover/photo:scale-[1.03]"
                            />
                            <span className="inline-flex items-center gap-1.5 absolute bottom-3 right-3 px-2.5 py-1.5 rounded-lg bg-[#141413]/75 text-white text-xs font-medium backdrop-blur-sm opacity-90 group-hover/photo:opacity-100 transition-opacity">
                              <Maximize2 className="w-3.5 h-3.5" />
                              <span>View photo</span>
                            </span>
                          </button>
                          {item.imageCaption && (
                            <figcaption className="mt-2 text-xs text-[#6B6B65] dark:text-[#9CA3AF]">
                              {item.imageCaption}
                            </figcaption>
                          )}
                        </figure>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal>
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-[#141413] dark:text-[#F4F4F1] mb-4">
                  Leadership
                </h3>
                {LEADERSHIP.map((role) => (
                  <div
                    key={role.organization}
                    className="py-6 border-t border-b border-[#E4E4E0] dark:border-[#242426]"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-3">
                      <div>
                        <h4 className="font-display text-lg font-semibold text-[#141413] dark:text-[#F4F4F1]">
                          {role.organization}
                        </h4>
                        <p className="text-sm text-[#1D4ED8] dark:text-[#60A5FA] font-medium">
                          {role.role}
                        </p>
                      </div>
                      <span className="text-xs text-[#6B6B65] dark:text-[#9CA3AF]">
                        {role.location}
                      </span>
                    </div>
                    <ul className="space-y-2 text-sm leading-[1.65] text-[#52524E] dark:text-[#A1A1AA]">
                      {role.highlights.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {lightboxItem && lightboxItem.image && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="animate-modal-in relative max-w-5xl w-full rounded-2xl overflow-hidden bg-[#111113] border border-[#27272A]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close photo viewer"
              className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-black/65 hover:bg-black/85 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.imageAlt || lightboxItem.title}
              referrerPolicy="no-referrer"
              className="w-full max-h-[78vh] object-contain bg-[#0B0B0C]"
            />
            {lightboxItem.imageCaption && (
              <div className="px-5 py-3.5 text-sm text-[#E4E4E7] border-t border-[#242426]">
                {lightboxItem.imageCaption}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
