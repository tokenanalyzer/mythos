"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Send,
  CheckCircle,
  Loader2,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  MessageCircle,
  Sparkles,
  Clock,
} from "lucide-react";

const WHATSAPP_NUMBER = "919967873413";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone must be at least 10 digits"),
  projectType: z.string().min(1, "Please select a project type"),
  budget: z.string().min(1, "Please select a budget range"),
  message: z.string().min(10, "Please share at least 10 characters about your project"),
});

type FormData = z.infer<typeof formSchema>;

const projectTypes = [
  { label: "AI Agent / LLM System", estimate: "2–4 weeks" },
  { label: "Full-Stack SaaS App", estimate: "4–8 weeks" },
  { label: "Analytics Dashboard", estimate: "2–4 weeks" },
  { label: "Workflow Automation", estimate: "1–3 weeks" },
  { label: "Custom CRM / Admin", estimate: "3–6 weeks" },
  { label: "Mobile App (iOS/Android)", estimate: "4–8 weeks" },
];

const budgetRanges = [
  "$1,000 - $5,000",
  "$5,000 - $10,000",
  "$10,000 - $25,000",
  "$25,000 - $50,000",
  "$50,000+",
];

export default function OrderSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      projectType: "",
      budget: "",
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const selectedType = watch("projectType");
  const selectedBudget = watch("budget");
  const matchedEstimate =
    projectTypes.find((t) => t.label === selectedType)?.estimate || "2–6 weeks";

  const whatsappUrl = `https://wa.me/+${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi Adil, I'd like to scope a ${selectedType || "digital"} project (Budget: ${
      selectedBudget || "TBD"
    }).`
  )}`;

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Failed to send message");
      }

      setIsSuccess(true);
      reset();
      setStep(1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="order" className="relative z-10 py-24 sm:py-32">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-primary block mb-3">
            07 / Project Configurator
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight mb-4">
            Scope Your <span className="gradient-text">Build</span>
          </h2>
          <p className="text-white/60 max-w-xl mx-auto text-sm sm:text-base">
            Configure your product type, budget, and brief in 30 seconds — get an architecture plan
            within 24 hours.
          </p>
        </motion.div>

        <div className="glass-strong rounded-3xl p-6 sm:p-10 glow-border">
          {/* Progress Header */}
          <div className="flex items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10">
            <div className="flex items-center gap-2 sm:gap-4">
              {[1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    if (s === 1) setStep(1);
                    if (s === 2 && selectedType) setStep(2);
                    if (s === 3 && selectedType && selectedBudget) setStep(3);
                  }}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full font-mono text-xs transition-colors ${
                    step === s
                      ? "bg-primary text-background font-semibold"
                      : step > s
                      ? "bg-primary/15 text-primary border border-primary/30"
                      : "bg-white/[0.04] text-white/40 border border-white/10"
                  }`}
                >
                  <span>0{s}</span>
                  <span className="hidden sm:inline">
                    {s === 1 ? "Category" : s === 2 ? "Budget" : "Brief"}
                  </span>
                </button>
              ))}
            </div>

            {selectedType && (
              <div className="hidden sm:flex items-center gap-2 font-mono text-xs text-white/60">
                <Clock className="w-3.5 h-3.5 text-primary" />
                <span>Est. {matchedEstimate}</span>
              </div>
            )}
          </div>

          {isSuccess ? (
            <div className="py-12 text-center">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto mb-5 text-emerald-400">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold font-display text-white mb-2">
                Project Brief Received
              </h3>
              <p className="text-white/60 max-w-md mx-auto text-sm mb-6">
                Thanks for reaching out. Adil will review your scope and reply within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => setIsSuccess(false)}
                className="px-6 py-2.5 rounded-xl glass border border-white/15 text-sm font-medium text-white hover:border-primary/40 transition-colors"
              >
                Scope Another Project
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)}>
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="text-lg font-display font-semibold text-white mb-4">
                      What are we building?
                    </h3>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
                      {projectTypes.map((type) => {
                        const active = selectedType === type.label;
                        return (
                          <button
                            key={type.label}
                            type="button"
                            onClick={() => {
                              setValue("projectType", type.label, { shouldValidate: true });
                              setStep(2);
                            }}
                            className={`text-left p-5 rounded-2xl border transition-all ${
                              active
                                ? "bg-primary/15 border-primary text-white"
                                : "bg-white/[0.02] border-white/10 text-white/80 hover:border-white/25"
                            }`}
                          >
                            <div className="font-display font-semibold text-base mb-1">
                              {type.label}
                            </div>
                            <div className="font-mono text-[11px] text-white/45">
                              Typical: {type.estimate}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="text-lg font-display font-semibold text-white mb-4">
                      Select your target investment range
                    </h3>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
                      {budgetRanges.map((range) => {
                        const active = selectedBudget === range;
                        return (
                          <button
                            key={range}
                            type="button"
                            onClick={() => {
                              setValue("budget", range, { shouldValidate: true });
                              setStep(3);
                            }}
                            className={`text-left p-5 rounded-2xl border transition-all font-display font-semibold ${
                              active
                                ? "bg-primary/15 border-primary text-white"
                                : "bg-white/[0.02] border-white/10 text-white/80 hover:border-white/25"
                            }`}
                          >
                            {range}
                          </button>
                        );
                      })}
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back to Category
                    </button>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white/[0.03] border border-white/10 px-4 py-3 text-xs font-mono">
                      <span className="text-white/70">
                        <Sparkles className="w-3.5 h-3.5 text-primary inline mr-1.5" />
                        {selectedType} • {selectedBudget}
                      </span>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-primary hover:underline"
                      >
                        Edit Scope
                      </button>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-white/60 mb-2">
                          Your Name *
                        </label>
                        <input
                          {...register("name")}
                          placeholder="Adil Hussain"
                          className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:border-primary text-white text-sm outline-none transition-colors"
                        />
                        {errors.name && (
                          <p className="text-xs text-rose-400 mt-1">{errors.name.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-white/60 mb-2">
                          Email Address *
                        </label>
                        <input
                          {...register("email")}
                          type="email"
                          placeholder="you@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:border-primary text-white text-sm outline-none transition-colors"
                        />
                        {errors.email && (
                          <p className="text-xs text-rose-400 mt-1">{errors.email.message}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-white/60 mb-2">
                        Phone / WhatsApp *
                      </label>
                      <input
                        {...register("phone")}
                        placeholder="+91 99678 73413"
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:border-primary text-white text-sm outline-none transition-colors"
                      />
                      {errors.phone && (
                        <p className="text-xs text-rose-400 mt-1">{errors.phone.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-white/60 mb-2">
                        Project Goals & Key Features *
                      </label>
                      <textarea
                        {...register("message")}
                        rows={4}
                        placeholder="Describe what you want to build, key integrations, and target launch date..."
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:border-primary text-white text-sm outline-none transition-colors resize-none"
                      />
                      {errors.message && (
                        <p className="text-xs text-rose-400 mt-1">{errors.message.message}</p>
                      )}
                    </div>

                    {error && (
                      <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{error}</span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
                      >
                        <ArrowLeft className="w-4 h-4" /> Back
                      </button>

                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass border border-white/15 text-sm font-medium text-white hover:border-emerald-400/40 hover:text-emerald-400 transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>Send on WhatsApp</span>
                        </a>

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-white text-background font-semibold text-sm hover:bg-primary transition-colors disabled:opacity-50"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              <span>Submitting...</span>
                            </>
                          ) : (
                            <>
                              <span>Submit Scope</span>
                              <Send className="w-4 h-4" />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
