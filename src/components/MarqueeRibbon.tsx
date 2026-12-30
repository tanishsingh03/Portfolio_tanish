const RIBBON_ITEMS = [
  'Distributed Systems',
  'Event-Driven Architecture',
  'Java & Spring Boot',
  'Node.js & TypeScript',
  'PostgreSQL & Redis',
  'RabbitMQ & WebSockets',
  'Docker & Cloud',
  'AI Workflow Automation',
];

export function MarqueeRibbon() {
  const repeated = [...RIBBON_ITEMS, ...RIBBON_ITEMS];

  return (
    <div
      aria-label="Core engineering disciplines"
      className="marquee-container overflow-hidden border-y border-[#E4E4E0] dark:border-[#242426] bg-[#F2F2EE] dark:bg-[#111113] py-4 select-none"
    >
      <div className="marquee-track flex items-center">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center shrink-0">
            <span className="text-sm font-medium tracking-wide text-[#52524E] dark:text-[#A1A1AA] whitespace-nowrap px-5">
              {item}
            </span>
            <span aria-hidden="true" className="text-[#1D4ED8] dark:text-[#60A5FA] text-xs">
              ·
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
