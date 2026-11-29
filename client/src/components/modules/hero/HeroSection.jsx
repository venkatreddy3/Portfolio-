import React, { useState, useEffect } from 'react';
import { FiArrowDownRight, FiDownload, FiGithub, FiLinkedin, FiMapPin, FiActivity, FiLayers, FiCpu } from 'react-icons/fi';
import { FadeIn } from '../../animations/FadeIn';
import { PROFILE } from '../../../data/profile';

const PIPELINE_STEPS = [
  {
    id: 'ingest',
    step: '01',
    title: 'Raw Input & Capture',
    detail: 'Parses unstructured SMS/UPI alerts and user events into clean JSON records.',
    tag: 'Python · FastAPI',
  },
  {
    id: 'process',
    step: '02',
    title: 'Categorize & Reason',
    detail: 'Applies local LLM inference via Ollama to classify spending patterns automatically.',
    tag: 'Ollama · Pandas',
  },
  {
    id: 'surface',
    step: '03',
    title: 'Insights & Action',
    detail: 'Surfaces real-time budget charts and actionable savings recommendations.',
    tag: 'Flutter · React',
  },
];

const LAB_TOOLS = [
  { name: 'Python', note: 'Deep CNNs (EmotionDetect), SwarmRescue PSO & FastAPI backends' },
  { name: 'TypeScript', note: 'Production React/Vite (OurSpace) & Next.js apps (NDECMS)' },
  { name: 'FastAPI', note: 'High-speed ML inference & local FinTrack agent APIs' },
  { name: 'Ollama', note: 'Offline multi-agent financial analysis in FinTrack' },
  { name: 'Flutter', note: 'Cross-platform Dart mobile client for FinTrack' },
  { name: 'Firebase', note: 'Real-time Firestore sync & auth powering OurSpace' },
  { name: 'Salesforce', note: 'Certified Agentforce Specialist — CRM & AI agent flows' },
  { name: 'Hardhat', note: 'Tamper-proof blockchain notarization & AES-256 in NDECMS' },
];

const MARQUEE_ITEMS = [
  'PYTHON',
  'TYPESCRIPT',
  'FASTAPI',
  'REACT & NEXT.JS',
  'FLUTTER',
  'OLLAMA LLMS',
  'DEEP CNNS',
  'FIREBASE',
  'SUPABASE',
  'SALESFORCE AGENTFORCE',
  'HARDHAT',
  'EMBEDDED C',
];

export const HeroSection = () => {
  const [labTab, setLabTab] = useState('telemetry');
  const [activePipe, setActivePipe] = useState(0);
  const [activeTool, setActiveTool] = useState(LAB_TOOLS[0]);
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setIstTime(`${now} IST`);
      } catch {
        setIstTime('Hyderabad, IN');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative pt-28 sm:pt-36 overflow-hidden border-b border-hairline">
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pb-16 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Pitch */}
          <div className="lg:col-span-7 space-y-6">
            <FadeIn direction="down" delay={0.05}>
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono-code">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-badge font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                  OPEN TO INTERNSHIPS &amp; WORK
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full surface-card text-muted">
                  <FiMapPin className="w-3 h-3 text-signal" />
                  {PROFILE.location}
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="space-y-3">
                <p className="text-sm font-mono-code text-signal tracking-wide uppercase">
                  {PROFILE.name} — {PROFILE.headline}
                </p>
                <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.85rem] text-ink tracking-tight leading-[1.1]">
                  AI is in my toolkit, not in the driver&apos;s seat. I&apos;m still the one{' '}
                  <span className="font-editorial font-normal text-signal text-[1.14em]">
                    calling the shots.
                  </span>
                </h1>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <p className="text-base sm:text-lg text-muted leading-relaxed max-w-xl">
                {PROFILE.summary}
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-signal transition-all"
                >
                  <span>Explore Work</span>
                  <FiArrowDownRight className="w-4 h-4" />
                </a>

                <a
                  href={PROFILE.resumeUrl}
                  download="Venkatreddy_cv.pdf"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold surface-interactive text-ink"
                >
                  <FiDownload className="w-4 h-4 text-signal" />
                  <span>Download CV</span>
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="p-3 rounded-xl surface-interactive text-muted hover:text-ink"
                >
                  <FiGithub className="w-4 h-4" />
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="p-3 rounded-xl surface-interactive text-muted hover:text-ink"
                >
                  <FiLinkedin className="w-4 h-4" />
                </a>
              </div>
            </FadeIn>
          </div>

          {/* Right Framed Interactive Data-Lab Widget + Rotating Stamp */}
          <div className="lg:col-span-5 relative">
            <div className="hidden sm:flex absolute -top-7 -right-5 z-20 w-20 h-20 items-center justify-center pointer-events-none">
              <svg viewBox="0 0 100 100" className="w-full h-full animate-spin-slow">
                <defs>
                  <path
                    id="heroStampPath"
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <circle cx="50" cy="50" r="46" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.2" />
                <text fill="var(--text-primary)" fontSize="8.5" fontWeight="600" letterSpacing="2.2">
                  <textPath href="#heroStampPath">
                    AI/ML • DATA LAB • HYDERABAD •
                  </textPath>
                </text>
              </svg>
              <span className="absolute w-2.5 h-2.5 rounded-full bg-signal" />
            </div>

            <FadeIn delay={0.22}>
              <div className="relative p-2.5 rounded-3xl bg-hatch border border-hairline">
                <span className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-[var(--accent)]" />
                <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-[var(--lime)]" />

                <div className="surface-card rounded-2xl overflow-hidden shadow-2xl">
                  <div className="px-4 py-3 surface-muted border-0 border-b border-hairline flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1">
                      {[
                        { id: 'telemetry', label: 'Telemetry', icon: FiActivity },
                        { id: 'pipeline', label: 'Pipeline', icon: FiLayers },
                        { id: 'stack', label: 'Stack', icon: FiCpu },
                      ].map((tab) => {
                        const Icon = tab.icon;
                        const active = labTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setLabTab(tab.id)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-mono-code transition-colors ${active
                              ? 'bg-signal font-semibold'
                              : 'text-muted hover:text-ink'
                              }`}
                          >
                            <Icon className="w-3 h-3" />
                            <span>{tab.label}</span>
                          </button>
                        );
                      })}
                    </div>
                    <span className="text-[11px] font-mono-code text-subtle hidden sm:inline pr-8">
                      {istTime}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 min-h-[290px] flex flex-col justify-between">
                    {labTab === 'telemetry' && (
                      <div className="space-y-5">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-[11px] font-mono-code text-subtle uppercase">
                              Focus Distribution
                            </div>
                            <div className="font-display font-bold text-base text-ink">
                              AI/ML · Analytics · Apps
                            </div>
                          </div>
                          <span className="text-xs font-mono-code px-2.5 py-1 chamfer-card bg-lime-badge font-semibold">
                            2024–2028
                          </span>
                        </div>

                        <div className="space-y-2.5">
                          {[
                            { label: 'AI / ML & LLMs', pct: 88, accent: true },
                            { label: 'Full-Stack Web & Mobile', pct: 84, accent: false },
                            { label: 'Data & SQL Pipelines', pct: 80, accent: false },
                            { label: 'Salesforce & Blockchain', pct: 74, accent: false },
                          ].map((row) => (
                            <div key={row.label} className="space-y-1">
                              <div className="flex justify-between text-xs font-mono-code">
                                <span className="text-muted">{row.label}</span>
                                <span className="text-ink">{row.pct}%</span>
                              </div>
                              <div className="h-2 rounded-full surface-muted overflow-hidden border-0">
                                <div
                                  className="h-full rounded-full transition-all duration-500"
                                  style={{
                                    width: `${row.pct}%`,
                                    backgroundColor: row.accent ? 'var(--accent)' : 'var(--lime)',
                                  }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="pt-2 border-t border-hairline flex items-center justify-between text-xs font-mono-code text-muted">
                          <span>Vardhaman College of Engg.</span>
                          <span className="text-signal">B.Tech CSE (AI &amp; ML)</span>
                        </div>
                      </div>
                    )}

                    {labTab === 'pipeline' && (
                      <div className="space-y-4">
                        <div className="text-[11px] font-mono-code text-subtle uppercase">
                          Click a stage to inspect workflow
                        </div>

                        <div className="space-y-2">
                          {PIPELINE_STEPS.map((node, i) => {
                            const selected = activePipe === i;
                            return (
                              <button
                                key={node.id}
                                type="button"
                                onClick={() => setActivePipe(i)}
                                className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between gap-3 ${selected
                                  ? 'surface-muted border-[var(--accent)]'
                                  : 'surface-card hover:border-[var(--border-strong)]'
                                  }`}
                              >
                                <div className="flex items-center gap-3">
                                  <span
                                    className={`text-xs font-mono-code font-bold px-2 py-0.5 rounded ${selected ? 'bg-signal' : 'surface-muted text-subtle'
                                      }`}
                                  >
                                    {node.step}
                                  </span>
                                  <span className="text-xs font-semibold text-ink">
                                    {node.title}
                                  </span>
                                </div>
                                <span className="text-[10px] font-mono-code text-subtle">
                                  {node.tag}
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        <div className="p-3 rounded-xl surface-muted text-xs text-muted leading-relaxed">
                          {PIPELINE_STEPS[activePipe].detail}
                        </div>
                      </div>
                    )}

                    {labTab === 'stack' && (
                      <div className="space-y-4">
                        <div className="text-[11px] font-mono-code text-subtle uppercase">
                          Select a tool to inspect usage
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {LAB_TOOLS.map((tool) => {
                            const selected = activeTool.name === tool.name;
                            return (
                              <button
                                key={tool.name}
                                type="button"
                                onClick={() => setActiveTool(tool)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-mono-code transition-all border ${selected
                                  ? 'bg-signal border-transparent font-semibold'
                                  : 'surface-muted text-muted hover:text-ink'
                                  }`}
                              >
                                {tool.name}
                              </button>
                            );
                          })}
                        </div>

                        <div className="p-4 rounded-xl surface-muted space-y-1">
                          <div className="text-xs font-mono-code text-signal font-semibold">
                            {activeTool.name}
                          </div>
                          <p className="text-xs text-ink leading-relaxed">
                            {activeTool.note}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* Kinetic Marquee Strip */}
      <div className="border-t border-hairline surface-muted py-3 overflow-hidden">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-6 px-5 text-xs font-mono-code tracking-widest text-muted"
            >
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rotate-45 bg-[var(--accent)]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
