import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowDownRight, ArrowUpRight, Layers } from 'lucide-react';
import { PROFILE, PROOF_METRICS } from '../data/portfolioData';
import { SystemsCanvas } from './SystemsCanvas';

interface HeroProps {
  repoCount: number;
}

function AnimatedMetricValue({ value }: { value: string }) {
  const [display, setDisplay] = useState(value);
  const startedRef = useRef(false);
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const target = parseFloat(match[1]);
    const suffix = match[2] || '';
    const decimals = match[1].includes('.') ? match[1].split('.')[1].length : 0;

    const runAnimation = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      const duration = 900;
      const start = performance.now();

      const step = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(1, elapsed / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;
        setDisplay(`${current.toFixed(decimals)}${suffix}`);
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          setDisplay(value);
        }
      };

      requestAnimationFrame(step);
    };

    const el = spanRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, [value]);

  return <span ref={spanRef}>{display}</span>;
}

export function Hero({ repoCount }: HeroProps) {
  const [imageError, setImageError] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sheenX: 50, sheenY: 50, active: false });
  const [ctaOffset, setCtaOffset] = useState({ x: 0, y: 0 });

  const handleFrameMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 7,
      sheenX: px * 100,
      sheenY: py * 100,
      active: true,
    });
  };

  const handleFrameLeave = () => {
    setTilt({ rx: 0, ry: 0, sheenX: 50, sheenY: 50, active: false });
  };

  const handleCtaMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) * 0.14;
    const y = (event.clientY - (rect.top + rect.height / 2)) * 0.18;
    setCtaOffset({ x, y });
  };

  const handleCtaLeave = () => {
    setCtaOffset({ x: 0, y: 0 });
  };

  return (
    <section id="top" className="relative pt-12 pb-16 md:pt-16 md:pb-24 overflow-hidden">
      <SystemsCanvas />

      <div className="relative z-10 max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm text-[#52524E] dark:text-[#A1A1AA] mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span>Backend Engineer</span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE.location}</span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE.university} ’27</span>
              </p>

              <h1 className="font-display font-semibold tracking-[-0.03em] leading-[1.06] text-[#141413] dark:text-[#F4F4F1] text-[clamp(2.5rem,5vw,4.25rem)] max-w-2xl">
                I design backend systems that scale.
              </h1>

              <p className="mt-6 text-base md:text-lg leading-[1.65] text-[#4A4A46] dark:text-[#B4B4BC] max-w-[60ch]">
                {PROFILE.bio}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="#projects"
                onMouseMove={handleCtaMove}
                onMouseLeave={handleCtaLeave}
                style={{
                  transform: `translate3d(${ctaOffset.x}px, ${ctaOffset.y}px, 0)`,
                }}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] rounded-lg transition-[background-color,transform] duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-offset-[#0B0B0C]"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-[#141413] dark:text-[#F4F4F1] bg-[#F8F8F6]/80 dark:bg-[#0B0B0C]/80 backdrop-blur-xs border border-[#D4D4CE] dark:border-[#323236] hover:bg-[#ECECE8] dark:hover:bg-[#1A1A1E] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <span>Resume (PDF)</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-2.5 text-sm font-medium text-[#141413] dark:text-[#F4F4F1] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] underline underline-offset-4 decoration-[#C8C8C2] dark:decoration-[#3F3F46] hover:decoration-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-sm"
              >
                <span>GitHub (@{PROFILE.handle})</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div
            className="lg:col-span-5"
            onMouseMove={handleFrameMove}
            onMouseLeave={handleFrameLeave}
          >
            <div
              style={{
                transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: tilt.active
                  ? 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)'
                  : 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="relative h-full min-h-[300px] lg:min-h-[420px] rounded-2xl overflow-hidden bg-[#E9E9E4] dark:bg-[#161618] border border-[#E4E4E0] dark:border-[#242426]"
            >
              {!imageError ? (
                <img
                  src={PROFILE.heroImage}
                  alt="Minimalist concrete desk representing Tanish Singh's systems engineering workspace"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full lg:absolute lg:inset-0 object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#ECECE8] to-[#DEDED8] dark:from-[#18181B] dark:to-[#0F0F11]">
                  <Layers className="w-10 h-10 text-[#1D4ED8] mb-4" />
                  <p className="font-display text-lg font-semibold text-[#141413] dark:text-[#F4F4F1]">
                    {PROFILE.philosophy}
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: tilt.active ? 1 : 0,
                  background: `radial-gradient(circle at ${tilt.sheenX}% ${tilt.sheenY}%, rgba(255,255,255,0.16), transparent 55%)`,
                }}
              />
            </div>
          </div>
        </div>

        <div className="mt-14 pt-10 border-t border-[#E4E4E0] dark:border-[#242426] grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6">
          {PROOF_METRICS.map((metric) => {
            const targetValue = metric.isDynamicRepos ? String(repoCount) : metric.value;
            return (
              <div key={metric.label} className="flex flex-col gap-1">
                <span className="font-mono text-2xl md:text-3xl font-medium tracking-tight text-[#141413] dark:text-[#F4F4F1] tabular-nums">
                  <AnimatedMetricValue value={targetValue} />
                </span>
                <span className="text-sm text-[#5A5A55] dark:text-[#9CA3AF]">
                  {metric.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
