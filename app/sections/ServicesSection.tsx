"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Brain,
  Globe,
  LayoutDashboard,
  Workflow,
  Smartphone,
  Database,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";

const bentoServices = [
  {
    id: "ai",
    title: "Autonomous AI & Agent Systems",
    description:
      "Multi-agent workflows, custom RAG knowledge bases, tool-calling assistants, and production LLM orchestration.",
    icon: Brain,
    tags: ["OpenAI / Gemini", "LangGraph", "Vector Search", "Streaming UI"],
    span: "lg:col-span-2",
    accent: "from-primary/20 via-primary/5 to-transparent",
    codePreview: "agent.run({ task: 'analyze_market', tools: ['web', 'sql'] })",
  },
  {
    id: "web",
    title: "Full-Stack SaaS & Web Apps",
    description:
      "High-velocity Next.js & TypeScript applications with multi-tenant auth, billing, and edge performance.",
    icon: Globe,
    tags: ["Next.js 16", "TypeScript", "Stripe", "Supabase"],
    span: "lg:col-span-1",
    accent: "from-secondary/20 via-secondary/5 to-transparent",
  },
  {
    id: "dashboards",
    title: "Real-Time Analytics & Dashboards",
    description:
      "Executive command centers, live telemetry streams, and interactive financial or operational reporting.",
    icon: LayoutDashboard,
    tags: ["WebSockets", "Recharts", "PostgreSQL", "Sub-100ms"],
    span: "lg:col-span-1",
    accent: "from-sky-500/15 via-sky-500/5 to-transparent",
  },
  {
    id: "automation",
    title: "Workflow & Headless Automation",
    description:
      "Background job queues, scheduled scrapers, API bridges, and zero-touch business process automation.",
    icon: Workflow,
    tags: ["BullMQ / Redis", "Playwright", "FastAPI", "Webhooks"],
    span: "lg:col-span-2",
    accent: "from-emerald-400/15 via-emerald-400/5 to-transparent",
    codePreview: "queue.add('sync-leads', { concurrency: 16, retry: 3 })",
  },
  {
    id: "crm",
    title: "Custom CRM & Internal Tools",
    description:
      "Tailored sales pipelines, role-based admin panels, and audit-logged operations hubs built around your team.",
    icon: Database,
    tags: ["RBAC", "Lead Scoring", "Audit Logs"],
    span: "lg:col-span-1",
    accent: "from-amber-400/15 via-amber-400/5 to-transparent",
  },
  {
    id: "mobile",
    title: "Cross-Platform Mobile Apps",
    description:
      "Fluid iOS & Android experiences with offline sync, push notifications, and native-grade animations.",
    icon: Smartphone,
    tags: ["React Native", "Expo", "iOS & Android"],
    span: "lg:col-span-2",
    accent: "from-violet-400/15 via-violet-400/5 to-transparent",
  },
];

export default function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="relative z-10 py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-8 border-b border-white/10"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-primary block mb-3">
              02 / Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight">
              What We <span className="gradient-text">Architect</span>
            </h2>
          </div>
          <p className="text-white/55 max-w-md text-sm sm:text-base leading-relaxed">
            End-to-end engineering from AI model orchestration to pixel-accurate frontends.
          </p>
        </motion.div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {bentoServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: index * 0.07 }}
              className={`${service.span} glass-card rounded-3xl p-7 sm:p-8 relative overflow-hidden group flex flex-col justify-between`}
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${service.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-primary group-hover:border-primary/40 transition-colors">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <Link
                    href="#order"
                    aria-label={`Inquire about ${service.title}`}
                    className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/40 group-hover:text-primary group-hover:border-primary/40 transition-all"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold font-display text-white mb-2.5">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base text-white/60 leading-relaxed mb-6">
                  {service.description}
                </p>

                {service.codePreview && (
                  <div className="mb-6 rounded-xl bg-black/50 border border-white/10 px-4 py-2.5 font-mono text-xs text-primary/90 overflow-x-auto">
                    <span className="text-white/30 mr-2">$</span>
                    {service.codePreview}
                  </div>
                )}
              </div>

              <div className="relative z-10 flex flex-wrap gap-2 pt-4 border-t border-white/5">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-[11px] font-mono text-white/65 bg-white/[0.03] rounded-md border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
