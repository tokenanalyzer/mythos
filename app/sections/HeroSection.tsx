"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Sparkles, MessageCircle, ArrowDown } from "lucide-react";
import Link from "next/link";

const ThreeDScene = dynamic(() => import("../components/ThreeDCube"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-56 h-56 rounded-full bg-gradient-to-tr from-primary/20 via-secondary/20 to-transparent blur-2xl animate-pulse" />
    </div>
  ),
});

const WHATSAPP_NUMBER = "919967873413";
const WHATSAPP_MESSAGE = "Hi Adil, I want to discuss a project.";
const whatsappUrl = `https://wa.me/+${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

const metrics = [
  { value: "50+", label: "Systems Shipped" },
  { value: "12+", label: "AI & SaaS Products" },
  { value: "99.9%", label: "Production Uptime" },
];

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16"
    >
      {/* Ambient Radial Aurora */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-primary/12 blur-[140px]" />
        <div className="absolute bottom-0 right-1/5 w-[480px] h-[480px] rounded-full bg-secondary/15 blur-[150px]" />
      </div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass border border-white/10 mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="font-mono text-xs tracking-wider uppercase text-white/80">
                MYTHOS STUDIO — Available for Q1 2027
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="font-display font-bold tracking-tight text-4xl sm:text-6xl xl:text-[4.5rem] leading-[1.03] mb-6"
            >
              <span className="block text-white">Engineering</span>
              <span className="block gradient-text">Autonomous AI</span>
              <span className="block text-white/90">& Digital Products</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-base sm:text-lg text-white/65 max-w-xl leading-relaxed mb-9"
            >
              Led by <span className="text-white font-medium">Adil Hussain</span> — we architect
              production AI agents, high-velocity SaaS platforms, and precision web systems built
              to perform at scale.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 mb-12"
            >
              <Link
                href="#projects"
                className="group relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-white text-background font-semibold text-sm sm:text-base hover:bg-primary hover:text-background transition-all duration-300 shadow-[0_0_30px_rgba(0,229,255,0.2)]"
              >
                <span>Explore Selected Work</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="#order"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl glass border border-white/15 hover:border-primary/40 text-white font-medium text-sm sm:text-base transition-all duration-300"
              >
                <Sparkles className="w-4 h-4 text-primary" />
                <span>Scope a Project</span>
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3.5 text-sm font-medium text-white/65 hover:text-emerald-400 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </motion.div>

            {/* Restrained Editorial Metric Strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10 max-w-lg"
            >
              {metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    {m.value}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-white/45 mt-1">
                    {m.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Interactive 3D Neural Core */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="lg:col-span-5 relative h-[360px] sm:h-[440px] lg:h-[540px] w-full"
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/10 via-transparent to-secondary/10 blur-3xl pointer-events-none" />
            <ThreeDScene />
            <div className="pointer-events-none absolute bottom-4 right-4 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full glass text-[11px] font-mono text-white/50">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              INTERACTIVE 3D CORE
            </div>
          </motion.div>
        </div>

        {/* Bottom Scroll Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mt-10 hidden md:flex items-center justify-between text-xs font-mono text-white/40"
        >
          <span>SCROLL TO EXPLORE</span>
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="inline-flex items-center gap-2 hover:text-primary transition-colors"
          >
            <span>01 / ABOUT</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
