"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  ExternalLink,
  Github,
  ArrowUpRight,
  X,
  Activity,
  Cpu,
  Terminal,
  ShieldCheck,
  Layers,
} from "lucide-react";

type ProjectCategory = "All" | "AI Systems" | "Automation" | "Analytics";

interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  architecture: string;
  impact: { label: string; value: string }[];
  techStack: string[];
  link: string;
  github: string;
  category: Exclude<ProjectCategory, "All">;
  featured?: boolean;
  previewType: "telemetry" | "agents" | "queue" | "router" | "pipeline" | "dashboard";
  accent: string;
}

const projects: Project[] = [
  {
    id: "tokenanalyzer",
    title: "TokenAnalyzer",
    tagline: "AI-Powered On-Chain Risk & Sentiment Engine",
    description:
      "Real-time cryptocurrency intelligence platform delivering token risk scoring, liquidity anomaly detection, and AI sentiment synthesis.",
    problem:
      "Traders lacked a unified signal layer combining on-chain liquidity health with real-time social sentiment before executing entries.",
    architecture:
      "Next.js edge frontend backed by Python/TensorFlow inference pipelines, streaming WebSocket price feeds, and automated contract risk scanners.",
    impact: [
      { label: "Signal Latency", value: "< 180ms" },
      { label: "Tokens Indexed", value: "12,000+" },
      { label: "Accuracy", value: "94.2%" },
    ],
    techStack: ["Next.js", "TypeScript", "Python", "TensorFlow", "Web3"],
    link: "https://tokenanalyzer.vercel.app",
    github: "https://github.com/tokenanalyzer/Tokenanalyzer",
    category: "Analytics",
    featured: true,
    previewType: "telemetry",
    accent: "from-cyan-500/20 via-sky-500/5 to-transparent",
  },
  {
    id: "smart-agent-hub",
    title: "Smart Agent Hub",
    tagline: "Multi-Agent Command & Orchestration OS",
    description:
      "Centralized control plane for deploying, monitoring, and governing autonomous AI agents with role-based access and live trace logs.",
    problem:
      "Teams running multiple LLM agents struggled with fragmented logs, runaway token spend, and zero centralized permissioning.",
    architecture:
      "Next.js + Supabase RBAC control plane with real-time agent heartbeat telemetry, tool-call auditing, and OpenAI orchestration.",
    impact: [
      { label: "Active Agents", value: "24/7" },
      { label: "Cost Reduction", value: "38%" },
      { label: "Audit Trace", value: "100%" },
    ],
    techStack: ["Next.js", "TypeScript", "Supabase", "OpenAI", "Vercel"],
    link: "https://smartagent.vercel.app",
    github: "https://github.com/tokenanalyzer/smart-agent-hub",
    category: "AI Systems",
    featured: true,
    previewType: "agents",
    accent: "from-indigo-500/20 via-primary/5 to-transparent",
  },
  {
    id: "ghosthub",
    title: "GhostHub",
    tagline: "Stealth Headless Automation Infrastructure",
    description:
      "Distributed worker infrastructure for scheduled browser automation, resilient scraping, and high-throughput background queues.",
    problem:
      "Standard cron scripts failed silently under rate limits, IP blocks, and concurrency spikes during large-scale data extraction.",
    architecture:
      "Node.js + Puppeteer worker fleet orchestrated via BullMQ and Redis with exponential backoff, proxy rotation, and Docker isolation.",
    impact: [
      { label: "Jobs / Day", value: "50K+" },
      { label: "Retry Recovery", value: "99.4%" },
      { label: "Throughput", value: "16x" },
    ],
    techStack: ["Node.js", "Puppeteer", "Redis", "BullMQ", "Docker"],
    link: "https://ghosthub.vercel.app",
    github: "https://github.com/tokenanalyzer/GhostHub",
    category: "Automation",
    previewType: "queue",
    accent: "from-emerald-500/20 via-emerald-500/5 to-transparent",
  },
  {
    id: "mythos-nexus",
    title: "Mythos Nexus AI",
    tagline: "Unified Multi-Model AI Workspace",
    description:
      "Single-pane AI gateway routing prompts across leading foundation models with team workspaces, usage metering, and prompt versioning.",
    problem:
      "Switching between separate AI subscriptions broke team workflows and prevented centralized cost and quality governance.",
    architecture:
      "Next.js + Prisma + PostgreSQL gateway with unified streaming adapters, token accounting, and team prompt libraries.",
    impact: [
      { label: "Models Unified", value: "15+" },
      { label: "Response Stream", value: "Real-time" },
      { label: "Team Seats", value: "Multi-tenant" },
    ],
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "OpenAI"],
    link: "https://mythos-nexus.vercel.app",
    github: "https://github.com/tokenanalyzer/mythos-ai-nexus",
    category: "AI Systems",
    previewType: "router",
    accent: "from-violet-500/20 via-violet-500/5 to-transparent",
  },
  {
    id: "alphabot",
    title: "AlphaBot",
    tagline: "Algorithmic Execution & Risk Engine",
    description:
      "Automated strategy execution engine with live backtesting, dynamic position sizing, and low-latency market monitoring.",
    problem:
      "Manual execution introduced emotional bias and slippage during volatile market windows.",
    architecture:
      "Python FastAPI execution core paired with Redis state caching, PostgreSQL trade ledgers, and a React monitoring console.",
    impact: [
      { label: "Execution", value: "< 50ms" },
      { label: "Backtest Speed", value: "100x" },
      { label: "Uptime", value: "99.9%" },
    ],
    techStack: ["Python", "FastAPI", "React", "PostgreSQL", "Redis"],
    link: "https://alphabot.vercel.app",
    github: "https://github.com/tokenanalyzer",
    category: "Automation",
    previewType: "pipeline",
    accent: "from-amber-500/20 via-amber-500/5 to-transparent",
  },
  {
    id: "sah-ultimate",
    title: "SAH Ultimate",
    tagline: "Operational Intelligence & Security Suite",
    description:
      "Real-time analytics, automated report generation, and structured workflow management for security and operations teams.",
    problem:
      "Analysts spent hours manually compiling findings across disconnected spreadsheets and scripts.",
    architecture:
      "Next.js + Supabase real-time dashboard with interactive Recharts telemetry and one-click structured report exports.",
    impact: [
      { label: "Report Time", value: "-80%" },
      { label: "Live Sync", value: "Real-time" },
      { label: "Data Export", value: "Instant" },
    ],
    techStack: ["Next.js", "TypeScript", "Supabase", "Recharts", "Tailwind"],
    link: "https://sah-ultimate.vercel.app",
    github: "https://github.com/tokenanalyzer/S_A-H_Ultimate",
    category: "Analytics",
    previewType: "dashboard",
    accent: "from-rose-500/20 via-rose-500/5 to-transparent",
  },
];

const categories: ProjectCategory[] = ["All", "AI Systems", "Automation", "Analytics"];

function ProjectMicroPreview({ type }: { type: Project["previewType"] }) {
  if (type === "telemetry") {
    return (
      <div className="rounded-2xl bg-black/60 border border-white/10 p-4 font-mono text-xs">
        <div className="flex items-center justify-between text-white/40 mb-3">
          <span className="flex items-center gap-1.5 text-primary">
            <Activity className="w-3.5 h-3.5" /> LIVE RISK FEED
          </span>
          <span className="text-emerald-400">● 94.2% CONF</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { k: "LIQUIDITY", v: "$4.82M" },
            { k: "SENTIMENT", v: "+0.84" },
            { k: "RISK SCORE", v: "LOW (12)" },
          ].map((item) => (
            <div key={item.k} className="rounded-lg bg-white/[0.03] p-2 border border-white/5">
              <div className="text-[10px] text-white/40">{item.k}</div>
              <div className="text-white font-semibold mt-0.5">{item.v}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "agents") {
    return (
      <div className="rounded-2xl bg-black/60 border border-white/10 p-4 font-mono text-xs space-y-2">
        <div className="flex items-center justify-between text-white/40 mb-1">
          <span className="flex items-center gap-1.5 text-indigo-400">
            <Cpu className="w-3.5 h-3.5" /> AGENT SWARM
          </span>
          <span>3 ACTIVE</span>
        </div>
        {[
          { name: "researcher-01", state: "RUNNING", color: "text-emerald-400" },
          { name: "analyst-02", state: "SYNCING", color: "text-primary" },
          { name: "verifier-03", state: "READY", color: "text-white/60" },
        ].map((a) => (
          <div
            key={a.name}
            className="flex items-center justify-between rounded-lg bg-white/[0.03] px-3 py-1.5 border border-white/5"
          >
            <span className="text-white/80">{a.name}</span>
            <span className={a.color}>{a.state}</span>
          </div>
        ))}
      </div>
    );
  }

  if (type === "queue") {
    return (
      <div className="rounded-2xl bg-black/60 border border-white/10 p-4 font-mono text-xs">
        <div className="flex items-center gap-1.5 text-emerald-400 mb-2">
          <Terminal className="w-3.5 h-3.5" /> bullmq://ghosthub-workers
        </div>
        <div className="space-y-1 text-white/65">
          <div>
            <span className="text-white/30">01</span> [worker-12] job #8492 completed (142ms)
          </div>
          <div>
            <span className="text-white/30">02</span> [worker-04] stealth session rotated
          </div>
          <div className="text-primary">
            <span className="text-white/30">03</span> queue: 0 failed • 99.4% recovery
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-black/60 border border-white/10 p-4 font-mono text-xs">
      <div className="flex items-center justify-between text-white/40 mb-3">
        <span className="flex items-center gap-1.5 text-primary">
          <Layers className="w-3.5 h-3.5" /> SYSTEM STATUS
        </span>
        <span className="text-emerald-400">OPERATIONAL</span>
      </div>
      <div className="h-2 w-full rounded-full bg-white/5 overflow-hidden">
        <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-primary to-secondary" />
      </div>
      <div className="flex justify-between text-[10px] text-white/45 mt-2">
        <span>THROUGHPUT: OPTIMAL</span>
        <span>UPTIME: 99.9%</span>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative z-10 py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Bar */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 pb-8 border-b border-white/10"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-primary block mb-3">
              03 / Selected Work
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight">
              Flagship <span className="gradient-text">Case Studies</span>
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all ${
                    active
                      ? "bg-white text-background font-semibold"
                      : "glass text-white/60 hover:text-white border border-white/10"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Interactive Case Study Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onClick={() => setSelectedProject(project)}
                className={`${
                  project.featured && activeCategory === "All" ? "md:col-span-1" : ""
                } glass-card rounded-3xl p-7 sm:p-8 cursor-pointer relative overflow-hidden group flex flex-col justify-between`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative z-10">
                  {/* Top Row */}
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider text-primary bg-primary/10 border border-primary/20">
                      {project.category}
                    </span>
                    <div className="flex items-center gap-2">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`${project.title} GitHub repository`}
                        className="w-8 h-8 rounded-lg glass flex items-center justify-center text-white/60 hover:text-white transition-colors"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open ${project.title} live`}
                        className="w-8 h-8 rounded-lg glass flex items-center justify-center text-white/60 hover:text-primary transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-2xl font-bold font-display text-white group-hover:text-primary transition-colors mb-1">
                    {project.title}
                  </h3>
                  <p className="font-mono text-xs text-white/45 mb-4">{project.tagline}</p>
                  <p className="text-sm sm:text-base text-white/65 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Live-Style Micro Preview */}
                  <div className="mb-6">
                    <ProjectMicroPreview type={project.previewType} />
                  </div>
                </div>

                {/* Footer */}
                <div className="relative z-10 flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-[11px] font-mono text-white/60 bg-white/[0.04] rounded border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-primary group-hover:translate-x-0.5 transition-transform shrink-0 ml-2">
                    Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl glass-strong rounded-3xl p-6 sm:p-8 border border-white/15 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-primary">
                    {selectedProject.category} • CASE STUDY
                  </span>
                  <h3
                    id="case-study-title"
                    className="text-2xl sm:text-3xl font-bold font-display text-white mt-1"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm text-white/55 mt-1">{selectedProject.tagline}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  className="p-2 rounded-xl glass border border-white/10 text-white/60 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Impact Strip */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {selectedProject.impact.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 text-center"
                  >
                    <div className="font-display text-xl sm:text-2xl font-bold text-primary">
                      {m.value}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-white/50 mt-1">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Problem & Architecture */}
              <div className="space-y-4 mb-6">
                <div className="rounded-2xl bg-white/[0.02] border border-white/10 p-5">
                  <div className="font-mono text-xs uppercase tracking-wider text-white/45 mb-1.5">
                    Challenge
                  </div>
                  <p className="text-sm text-white/80 leading-relaxed">{selectedProject.problem}</p>
                </div>
                <div className="rounded-2xl bg-white/[0.02] border border-white/10 p-5">
                  <div className="font-mono text-xs uppercase tracking-wider text-primary mb-1.5 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" /> Architecture
                  </div>
                  <p className="text-sm text-white/80 leading-relaxed">
                    {selectedProject.architecture}
                  </p>
                </div>
              </div>

              {/* Tech & Actions */}
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.techStack.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 text-xs font-mono text-white/75 bg-white/[0.04] rounded-lg border border-white/10"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-background font-semibold text-sm hover:bg-primary transition-colors"
                >
                  <span>Visit Live App</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass border border-white/15 text-white font-medium text-sm hover:border-primary/40 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>View Source</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
