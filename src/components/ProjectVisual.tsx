import { useState } from 'react';
import { Code2 } from 'lucide-react';
import type { CuratedProject } from '../data/portfolioData';

interface ProjectVisualProps {
  project: CuratedProject;
  className?: string;
}

function RabbttiSvg() {
  return (
    <svg
      viewBox="0 0 640 360"
      className="w-full h-full object-cover"
      role="img"
      aria-label="Minimal architectural diagram of automated sales insight pipeline"
    >
      <rect width="640" height="360" fill="currentColor" className="text-[#EFEFEB] dark:text-[#161618]" />
      <g stroke="currentColor" className="text-[#D4D4CE] dark:text-[#2A2A2E]" strokeWidth="1">
        <line x1="60" y1="90" x2="580" y2="90" />
        <line x1="60" y1="180" x2="580" y2="180" />
        <line x1="60" y1="270" x2="580" y2="270" />
      </g>
      <rect x="82" y="132" width="110" height="96" rx="8" fill="none" stroke="currentColor" className="text-[#141413] dark:text-[#E4E4E7]" strokeWidth="1.5" />
      <line x1="102" y1="162" x2="172" y2="162" stroke="currentColor" className="text-[#8A8A84]" strokeWidth="2" />
      <line x1="102" y1="180" x2="156" y2="180" stroke="currentColor" className="text-[#8A8A84]" strokeWidth="2" />
      <line x1="102" y1="198" x2="168" y2="198" stroke="currentColor" className="text-[#8A8A84]" strokeWidth="2" />

      <line x1="192" y1="180" x2="262" y2="180" stroke="#1D4ED8" strokeWidth="2" />
      <circle cx="262" cy="180" r="4" fill="#1D4ED8" />

      <rect x="266" y="114" width="108" height="132" rx="8" fill="#1D4ED8" />
      <rect x="288" y="198" width="12" height="28" rx="2" fill="#FFFFFF" opacity="0.55" />
      <rect x="308" y="176" width="12" height="50" rx="2" fill="#FFFFFF" opacity="0.8" />
      <rect x="328" y="152" width="12" height="74" rx="2" fill="#FFFFFF" />
      <rect x="348" y="138" width="12" height="88" rx="2" fill="#FFFFFF" opacity="0.9" />

      <line x1="374" y1="180" x2="444" y2="180" stroke="#1D4ED8" strokeWidth="2" />
      <circle cx="444" cy="180" r="4" fill="#1D4ED8" />

      <rect x="448" y="132" width="110" height="96" rx="8" fill="none" stroke="currentColor" className="text-[#141413] dark:text-[#E4E4E7]" strokeWidth="1.5" />
      <path d="M448 144 L503 186 L558 144" fill="none" stroke="currentColor" className="text-[#141413] dark:text-[#E4E4E7]" strokeWidth="1.5" />
    </svg>
  );
}

function DiagnosifySvg() {
  return (
    <svg
      viewBox="0 0 640 360"
      className="w-full h-full object-cover"
      role="img"
      aria-label="Minimal architectural grid representing digitized telepathology slide analysis"
    >
      <rect width="640" height="360" fill="currentColor" className="text-[#EAEAE5] dark:text-[#141417]" />
      <g stroke="currentColor" className="text-[#D2D2CC] dark:text-[#26262A]" strokeWidth="1">
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={`v-${i}`} x1={120 + i * 50} y1={50} x2={120 + i * 50} y2={310} />
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <line key={`h-${i}`} x1={120} y1={60 + i * 50} x2={520} y2={60 + i * 50} />
        ))}
      </g>
      <circle cx="320" cy="180" r="96" fill="none" stroke="currentColor" className="text-[#141413] dark:text-[#E4E4E7]" strokeWidth="1.5" />
      <circle cx="320" cy="180" r="64" fill="none" stroke="#1D4ED8" strokeWidth="2" />
      <circle cx="320" cy="180" r="32" fill="none" stroke="currentColor" className="text-[#6E6E69] dark:text-[#71717A]" strokeWidth="1.25" />
      <circle cx="300" cy="164" r="6" fill="#1D4ED8" />
      <circle cx="348" cy="196" r="5" fill="#1D4ED8" opacity="0.6" />
      <circle cx="328" cy="144" r="4" fill="currentColor" className="text-[#141413] dark:text-[#E4E4E7]" />
      <line x1="224" y1="180" x2="256" y2="180" stroke="#1D4ED8" strokeWidth="1.5" />
      <line x1="384" y1="180" x2="416" y2="180" stroke="#1D4ED8" strokeWidth="1.5" />
    </svg>
  );
}

function SpringBootSvg() {
  return (
    <svg
      viewBox="0 0 640 360"
      className="w-full h-full object-cover"
      role="img"
      aria-label="Layered enterprise architecture stack representing Spring Boot reference guide"
    >
      <rect width="640" height="360" fill="currentColor" className="text-[#EFEFEB] dark:text-[#161618]" />
      <g>
        <rect x="140" y="74" width="360" height="44" rx="6" fill="none" stroke="currentColor" className="text-[#141413] dark:text-[#E4E4E7]" strokeWidth="1.5" />
        <rect x="140" y="130" width="360" height="44" rx="6" fill="#1D4ED8" />
        <rect x="140" y="186" width="172" height="44" rx="6" fill="none" stroke="currentColor" className="text-[#141413] dark:text-[#E4E4E7]" strokeWidth="1.5" />
        <rect x="328" y="186" width="172" height="44" rx="6" fill="none" stroke="currentColor" className="text-[#141413] dark:text-[#E4E4E7]" strokeWidth="1.5" />
        <rect x="140" y="242" width="360" height="44" rx="6" fill="none" stroke="currentColor" className="text-[#8A8A84] dark:text-[#52525B]" strokeWidth="1.5" />
        <line x1="166" y1="96" x2="290" y2="96" stroke="currentColor" className="text-[#52524E] dark:text-[#A1A1AA]" strokeWidth="2" />
        <line x1="166" y1="152" x2="340" y2="152" stroke="#FFFFFF" strokeWidth="2" />
        <line x1="166" y1="208" x2="246" y2="208" stroke="currentColor" className="text-[#52524E] dark:text-[#A1A1AA]" strokeWidth="2" />
        <line x1="354" y1="208" x2="434" y2="208" stroke="currentColor" className="text-[#52524E] dark:text-[#A1A1AA]" strokeWidth="2" />
        <line x1="166" y1="264" x2="310" y2="264" stroke="currentColor" className="text-[#8A8A84] dark:text-[#71717A]" strokeWidth="2" />
      </g>
    </svg>
  );
}

function HireHubSvg() {
  return (
    <svg
      viewBox="0 0 640 360"
      className="w-full h-full object-cover"
      role="img"
      aria-label="Minimal architectural diagram of role-based Spring Boot job portal and MySQL relational schema"
    >
      <rect width="640" height="360" fill="currentColor" className="text-[#EFEFEB] dark:text-[#161618]" />
      <g stroke="currentColor" className="text-[#D4D4CE] dark:text-[#26262A]" strokeWidth="1">
        <line x1="60" y1="72" x2="580" y2="72" />
        <line x1="60" y1="180" x2="580" y2="180" />
        <line x1="60" y1="288" x2="580" y2="288" />
      </g>
      {/* Left role nodes: Recruiter / Applicant */}
      <rect x="76" y="98" width="124" height="64" rx="8" fill="none" stroke="currentColor" className="text-[#141413] dark:text-[#E4E4E7]" strokeWidth="1.5" />
      <line x1="96" y1="122" x2="162" y2="122" stroke="currentColor" className="text-[#52524E] dark:text-[#A1A1AA]" strokeWidth="2" />
      <line x1="96" y1="140" x2="144" y2="140" stroke="currentColor" className="text-[#8A8A84]" strokeWidth="2" />

      <rect x="76" y="198" width="124" height="64" rx="8" fill="none" stroke="currentColor" className="text-[#141413] dark:text-[#E4E4E7]" strokeWidth="1.5" />
      <line x1="96" y1="222" x2="168" y2="222" stroke="currentColor" className="text-[#52524E] dark:text-[#A1A1AA]" strokeWidth="2" />
      <line x1="96" y1="240" x2="148" y2="240" stroke="currentColor" className="text-[#8A8A84]" strokeWidth="2" />

      <path d="M200 130 L262 164 M200 230 L262 196" fill="none" stroke="#1D4ED8" strokeWidth="2" />

      {/* Center Spring Security gate */}
      <rect x="262" y="122" width="116" height="116" rx="10" fill="#1D4ED8" />
      <rect x="302" y="168" width="36" height="32" rx="4" fill="none" stroke="#FFFFFF" strokeWidth="2" />
      <path d="M308 168 v-8 a12 12 0 0 1 24 0 v8" fill="none" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="320" cy="184" r="3" fill="#FFFFFF" />

      <line x1="378" y1="180" x2="438" y2="180" stroke="#1D4ED8" strokeWidth="2" />

      {/* Right indexed relational tables */}
      <rect x="438" y="98" width="126" height="44" rx="6" fill="none" stroke="currentColor" className="text-[#141413] dark:text-[#E4E4E7]" strokeWidth="1.5" />
      <rect x="438" y="158" width="126" height="44" rx="6" fill="none" stroke="currentColor" className="text-[#141413] dark:text-[#E4E4E7]" strokeWidth="1.5" />
      <rect x="438" y="218" width="126" height="44" rx="6" fill="none" stroke="currentColor" className="text-[#8A8A84] dark:text-[#71717A]" strokeWidth="1.5" />
      <line x1="458" y1="120" x2="540" y2="120" stroke="currentColor" className="text-[#52524E] dark:text-[#A1A1AA]" strokeWidth="2" />
      <line x1="458" y1="180" x2="526" y2="180" stroke="#1D4ED8" strokeWidth="2" />
      <line x1="458" y1="240" x2="536" y2="240" stroke="currentColor" className="text-[#8A8A84]" strokeWidth="2" />
    </svg>
  );
}

function HospIntelSvg() {
  return (
    <svg
      viewBox="0 0 640 360"
      className="w-full h-full object-cover"
      role="img"
      aria-label="Minimal architectural diagram of encrypted federated learning nodes converging on a central model"
    >
      <rect width="640" height="360" fill="currentColor" className="text-[#EAEAE5] dark:text-[#141417]" />
      <circle cx="320" cy="180" r="118" fill="none" stroke="currentColor" className="text-[#D2D2CC] dark:text-[#27272A]" strokeWidth="1" strokeDasharray="4 6" />
      <circle cx="320" cy="180" r="76" fill="none" stroke="currentColor" className="text-[#C8C8C0] dark:text-[#323236]" strokeWidth="1" />

      {/* Encrypted links from decentralized hospital clients */}
      <line x1="162" y1="104" x2="278" y2="156" stroke="#1D4ED8" strokeWidth="2" />
      <line x1="478" y1="104" x2="362" y2="156" stroke="#1D4ED8" strokeWidth="2" />
      <line x1="162" y1="256" x2="278" y2="204" stroke="#1D4ED8" strokeWidth="2" />
      <line x1="478" y1="256" x2="362" y2="204" stroke="#1D4ED8" strokeWidth="2" />

      {/* Client nodes */}
      {[
        [136, 92],
        [504, 92],
        [136, 268],
        [504, 268],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <rect
            x={cx - 32}
            y={cy - 22}
            width="64"
            height="44"
            rx="8"
            className="fill-[#F8F8F6] dark:fill-[#1C1C20] stroke-[#141413] dark:stroke-[#E4E4E7]"
            strokeWidth="1.5"
          />
          <circle cx={cx} cy={cy} r="7" fill="none" stroke="#1D4ED8" strokeWidth="2" />
        </g>
      ))}

      {/* Central FedAvg aggregator */}
      <circle cx="320" cy="180" r="46" fill="#1D4ED8" />
      <circle cx="320" cy="180" r="24" fill="none" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="320" cy="180" r="7" fill="#FFFFFF" />
    </svg>
  );
}

export function ProjectVisual({ project, className = '' }: ProjectVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.image && !imgFailed) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt || project.title}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover object-top ${className}`}
      />
    );
  }

  if (project.svgVariant === 'hirehub') {
    return <HireHubSvg />;
  }
  if (project.svgVariant === 'hospintel') {
    return <HospIntelSvg />;
  }
  if (project.svgVariant === 'rabbtti') {
    return <RabbttiSvg />;
  }
  if (project.svgVariant === 'diagnosify') {
    return <DiagnosifySvg />;
  }
  if (project.svgVariant === 'springboot') {
    return <SpringBootSvg />;
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#ECECE8] to-[#DEDED8] dark:from-[#1A1A1E] dark:to-[#111114] text-center">
      <Code2 className="w-8 h-8 text-[#1D4ED8] mb-3" />
      <p className="font-display text-lg font-semibold text-[#141413] dark:text-[#F4F4F1]">
        {project.title}
      </p>
      <p className="text-xs text-[#5A5A55] dark:text-[#9CA3AF] mt-1">{project.subtitle}</p>
    </div>
  );
}
