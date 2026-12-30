"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Cpu, Target, Rocket, Lightbulb, ShieldCheck, ArrowUpRight } from "lucide-react";

const principles = [
  {
    icon: Cpu,
    title: "Production AI",
    desc: "Multi-agent orchestration, RAG pipelines, and custom inference tuned for reliability.",
  },
  {
    icon: Code2,
    title: "Systems Craft",
    desc: "Type-safe Next.js, FastAPI, and distributed backends engineered for low latency.",
  },
  {
    icon: Rocket,
    title: "Velocity to Launch",
    desc: "From architecture blueprint to deployed MVP in weeks, not quarters.",
  },
  {
    icon: Target,
    title: "Outcome Driven",
    desc: "Every interface and workflow is tied to measurable conversion or time saved.",
  },
  {
    icon: Lightbulb,
    title: "Product Thinking",
    desc: "We don't just ship tickets — we shape UX, positioning, and monetization.",
  },
  {
    icon: ShieldCheck,
    title: "Built to Scale",
    desc: "Observable, rate-limited, and hardened for real-world production traffic.",
  },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="relative z-10 py-24 sm:py-32">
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
              01 / Studio & Philosophy
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight">
              Who Is <span className="gradient-text">Adil Hussain</span>?
            </h2>
          </div>
          <p className="text-white/55 max-w-md text-sm sm:text-base leading-relaxed">
            Founder of MYTHOS — building autonomous AI systems, developer tools, and full-stack
            digital products from Mumbai to global teams.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Editorial Manifesto Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 glass-strong rounded-3xl p-8 sm:p-10 glow-border flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 font-mono text-[11px] text-primary mb-6">
                AI PRODUCT ARCHITECT
              </div>
              <p className="text-lg sm:text-xl text-white/90 font-medium leading-relaxed mb-5">
                I turn complex AI models and automation pipelines into crisp, dependable products
                people actually love using.
              </p>
              <p className="text-sm sm:text-base text-white/60 leading-relaxed mb-6">
                Across platforms like <span className="text-white">TokenAnalyzer</span>,{" "}
                <span className="text-white">Nexa AI</span>,{" "}
                <span className="text-white">Smart Agent Hub</span>, and{" "}
                <span className="text-white">GhostHub</span>, my focus stays on clean
                architecture, sub-second interfaces, and automation that runs 24/7.
              </p>
            </div>

            <div className="pt-6 border-t border-white/10 flex items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {["Next.js", "TypeScript", "Python", "OpenAI", "Supabase"].map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-[11px] font-mono text-white/70 bg-white/[0.04] rounded-md border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href="#projects"
                aria-label="Jump to projects"
                className="w-9 h-9 rounded-xl glass flex items-center justify-center text-white/70 hover:text-primary hover:border-primary/40 transition-colors shrink-0 ml-3"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* 6-Card Engineering Principles Grid */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {principles.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + idx * 0.06 }}
                className="glass-card rounded-2xl p-6 group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-[11px] text-white/25">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="text-base font-semibold font-display text-white mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-white/55 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
