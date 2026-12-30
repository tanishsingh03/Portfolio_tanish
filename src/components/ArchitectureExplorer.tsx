import { useEffect, useState } from 'react';
import { ArrowUpRight, Play, RotateCcw } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

interface ArchNode {
  id: string;
  label: string;
  shortRole: string;
  protocol: string;
  detail: string;
}

interface ArchFlow {
  id: 'ordermitra' | 'hospintel' | 'hirehub';
  projectId: string;
  name: string;
  subtitle: string;
  nodes: ArchNode[];
}

const ARCH_FLOWS: ArchFlow[] = [
  {
    id: 'ordermitra',
    projectId: 'ordermitra',
    name: 'OrderMitra',
    subtitle: 'Event-driven food delivery lifecycle with RabbitMQ, Redis Pub/Sub & Socket.IO',
    nodes: [
      {
        id: 'client',
        label: 'Customer App',
        shortRole: 'Order placement',
        protocol: 'HTTPS / REST',
        detail:
          'Customers browse restaurants, place orders, and submit payments against JWT-protected REST endpoints with clear role-based boundaries.',
      },
      {
        id: 'api',
        label: 'Express & Prisma',
        shortRole: 'Core API layer',
        protocol: 'Node.js / SQL',
        detail:
          'Validates state transitions and writes transactional order records to PostgreSQL via Prisma ORM, backed by 95% Jest and Supertest coverage.',
      },
      {
        id: 'mq',
        label: 'RabbitMQ',
        shortRole: 'Async broker',
        protocol: 'AMQP events',
        detail:
          'Decouples order confirmation, restaurant notifications, and rider dispatch into durable asynchronous queues so bursts never block HTTP responses.',
      },
      {
        id: 'redis',
        label: 'Redis Pub/Sub',
        shortRole: 'State fan-out',
        protocol: 'In-memory',
        detail:
          'Caches active sessions and fans out live status events across backend instances with minimal overhead before pushing to connected clients.',
      },
      {
        id: 'ws',
        label: 'Socket.IO',
        shortRole: 'Live tracking',
        protocol: 'WebSockets',
        detail:
          'Delivers instantaneous status transitions and delivery updates directly to customers, restaurants, riders, and admin dashboards.',
      },
    ],
  },
  {
    id: 'hospintel',
    projectId: 'hospintel',
    name: 'HospIntel',
    subtitle: 'Privacy-preserving Federated Learning pipeline for brain MRI classification',
    nodes: [
      {
        id: 'clients',
        label: 'Hospital Nodes',
        shortRole: 'Local data stays put',
        protocol: 'Private storage',
        detail:
          'Raw brain MRI scans never leave participating hospital nodes, preserving patient confidentiality across collaborative training rounds.',
      },
      {
        id: 'train',
        label: 'VGG16 Training',
        shortRole: 'Transfer learning',
        protocol: 'TensorFlow',
        detail:
          'Each client trains local weights using VGG16 transfer learning in TensorFlow and prepares compact parameter deltas instead of images.',
      },
      {
        id: 'crypto',
        label: 'Encryption Layer',
        shortRole: 'Weight protection',
        protocol: 'AES-256 + RSA-2048',
        detail:
          'Model weight payloads are encrypted with AES-256 and wrapped via RSA-2048 before leaving the client to guard updates in transit.',
      },
      {
        id: 'api',
        label: 'FastAPI Gateway',
        shortRole: 'ML orchestration',
        protocol: 'Python / REST',
        detail:
          'Coordinates distributed rounds, authenticates incoming weight updates, and exposes typed ML orchestration endpoints.',
      },
      {
        id: 'fedavg',
        label: 'FedAvg Server',
        shortRole: 'Global model',
        protocol: 'Aggregation',
        detail:
          'Aggregates encrypted client updates using Federated Averaging (FedAvg) to publish an improved global MRI classifier back to all sites.',
      },
    ],
  },
  {
    id: 'hirehub',
    projectId: 'hirehub',
    name: 'HireHub',
    subtitle: 'Role-based Spring Boot job portal secured with Spring Security & indexed MySQL',
    nodes: [
      {
        id: 'roles',
        label: 'Recruiter / Applicant',
        shortRole: 'Dual personas',
        protocol: 'HTTPS',
        detail:
          'Recruiters publish roles and review pipelines while applicants browse openings, submit applications, and track review states.',
      },
      {
        id: 'sec',
        label: 'Spring Security',
        shortRole: 'Auth & RBAC',
        protocol: 'Filter chain',
        detail:
          'Enforces authentication and strict role-based authorization on every endpoint before requests reach business controllers.',
      },
      {
        id: 'boot',
        label: 'Spring Boot API',
        shortRole: 'REST services',
        protocol: 'Java / Spring',
        detail:
          'Provides structured RESTful controllers and service layers for job creation, search, applicant submissions, and status updates.',
      },
      {
        id: 'jpa',
        label: 'JPA / Hibernate',
        shortRole: 'ORM mapping',
        protocol: 'Parameterized SQL',
        detail:
          'Maps entity relationships cleanly across users, jobs, and applications with predictable transactional boundaries.',
      },
      {
        id: 'mysql',
        label: 'Indexed MySQL',
        shortRole: 'Relational store',
        protocol: 'RDBMS',
        detail:
          'Normalized schema with intentional foreign-key constraints and composite indexes built for efficient application queries.',
      },
    ],
  },
];

interface ArchitectureExplorerProps {
  onOpenProject: (projectId: string) => void;
}

export function ArchitectureExplorer({ onOpenProject }: ArchitectureExplorerProps) {
  const [flowId, setFlowId] = useState<ArchFlow['id']>('ordermitra');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isTracing, setIsTracing] = useState<boolean>(false);

  const flow = ARCH_FLOWS.find((f) => f.id === flowId) || ARCH_FLOWS[0];
  const activeNode = flow.nodes[activeIndex] || flow.nodes[0];

  useEffect(() => {
    if (!isTracing) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        if (prev >= flow.nodes.length - 1) {
          setIsTracing(false);
          return prev;
        }
        return prev + 1;
      });
    }, 850);

    return () => window.clearInterval(timer);
  }, [isTracing, flow.nodes.length]);

  const handleSelectFlow = (id: ArchFlow['id']) => {
    setIsTracing(false);
    setFlowId(id);
    setActiveIndex(0);
  };

  const handleTrace = () => {
    setActiveIndex(0);
    setIsTracing(true);
  };

  const handleReset = () => {
    setIsTracing(false);
    setActiveIndex(0);
  };

  return (
    <section
      id="architecture"
      className="py-20 md:py-28 border-t border-[#E4E4E0] dark:border-[#242426] bg-[#FFFFFF] dark:bg-[#0E0E10]"
    >
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#141413] dark:text-[#F4F4F1]">
                Inside the architecture
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#52524E] dark:text-[#A1A1AA]">
                Select any system below and click a component—or trace the full request path—to see
                how data moves across layers.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Architecture system selector"
                className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#ECECE8] dark:bg-[#18181B]"
              >
                {ARCH_FLOWS.map((item) => {
                  const selected = item.id === flowId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => handleSelectFlow(item.id)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                        selected
                          ? 'bg-white dark:bg-[#27272A] text-[#141413] dark:text-[#F4F4F1] shadow-xs'
                          : 'text-[#5A5A55] dark:text-[#A1A1AA] hover:text-[#141413] dark:hover:text-[#F4F4F1]'
                      }`}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <div className="rounded-2xl border border-[#E4E4E0] dark:border-[#242426] bg-[#F8F8F6] dark:bg-[#121215] p-6 md:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E4E4E0] dark:border-[#242426]">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#141413] dark:text-[#F4F4F1]">
                  {flow.name}
                </h3>
                <p className="text-sm text-[#52524E] dark:text-[#A1A1AA] mt-0.5">
                  {flow.subtitle}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleTrace}
                  disabled={isTracing}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-65 dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>{isTracing ? 'Tracing…' : 'Trace Request'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset trace"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#D4D4CE] dark:border-[#2C2C30] text-[#52524E] dark:text-[#A1A1AA] hover:text-[#141413] dark:hover:text-[#F4F4F1] hover:bg-[#ECECE8] dark:hover:bg-[#1C1C20] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Interactive pipeline nodes */}
            <div className="relative grid grid-cols-1 md:grid-cols-5 gap-3 md:gap-4 items-stretch">
              {flow.nodes.map((node, idx) => {
                const isActive = idx === activeIndex;
                const isPassed = idx < activeIndex;
                return (
                  <div key={node.id} className="relative flex items-stretch">
                    <button
                      type="button"
                      onClick={() => {
                        setIsTracing(false);
                        setActiveIndex(idx);
                      }}
                      className={`group relative w-full text-left p-4 rounded-xl border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                        isActive
                          ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white -translate-y-0.5'
                          : isPassed
                            ? 'bg-white dark:bg-[#18181B] border-[#1D4ED8]/50 dark:border-[#60A5FA]/50 text-[#141413] dark:text-[#F4F4F1]'
                            : 'bg-white dark:bg-[#161619] border-[#E4E4E0] dark:border-[#27272A] text-[#141413] dark:text-[#F4F4F1] hover:border-[#1D4ED8]/60 dark:hover:border-[#60A5FA]/60 hover:-translate-y-0.5'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            isActive
                              ? 'text-blue-100'
                              : isPassed
                                ? 'text-[#1D4ED8] dark:text-[#60A5FA]'
                                : 'text-[#6B6B65] dark:text-[#9CA3AF]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span
                          className={`text-[11px] font-mono truncate ${
                            isActive
                              ? 'text-blue-100'
                              : 'text-[#6B6B65] dark:text-[#9CA3AF]'
                          }`}
                        >
                          {node.protocol}
                        </span>
                      </div>

                      <div className="font-display text-base font-semibold leading-snug">
                        {node.label}
                      </div>
                      <div
                        className={`text-xs mt-1 ${
                          isActive
                            ? 'text-blue-100'
                            : 'text-[#5A5A55] dark:text-[#A1A1AA]'
                        }`}
                      >
                        {node.shortRole}
                      </div>
                    </button>

                    {idx < flow.nodes.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="hidden md:flex items-center justify-center w-4 shrink-0 -mr-4 relative z-10 pointer-events-none"
                      >
                        <div
                          className={`h-[2px] w-full transition-colors duration-300 ${
                            isPassed
                              ? 'bg-[#1D4ED8] dark:bg-[#60A5FA]'
                              : 'bg-[#D4D4CE] dark:bg-[#2E2E32]'
                          }`}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Active node detail bar */}
            <div
              key={`${flow.id}-${activeNode.id}`}
              className="mt-8 pt-6 border-t border-[#E4E4E0] dark:border-[#242426] flex flex-col md:flex-row md:items-center justify-between gap-5 animate-panel-in"
            >
              <div className="max-w-2xl">
                <p className="text-xs font-mono text-[#1D4ED8] dark:text-[#60A5FA] mb-1">
                  Stage 0{activeIndex + 1} · {activeNode.label} · {activeNode.protocol}
                </p>
                <p className="text-[15px] leading-[1.65] text-[#3F3F3C] dark:text-[#D4D4D8]">
                  {activeNode.detail}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenProject(flow.projectId)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:underline underline-offset-4 whitespace-nowrap shrink-0 self-start md:self-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-sm"
              >
                <span>Open {flow.name} case study</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
