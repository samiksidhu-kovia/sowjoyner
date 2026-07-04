import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Home, Briefcase, Users, Wrench, Handshake, Heart, HelpCircle,
  User, Stethoscope, Plane, Building2, HeartHandshake, Church,
  ArrowRight, ArrowLeft, RotateCcw, Check,
} from "lucide-react";

const step1Options = [
  { key: "housing", label: "I need housing", icon: Home },
  { key: "work", label: "I'm looking for work", icon: Briefcase },
  { key: "hire", label: "I need to hire talent", icon: Users },
  { key: "contractor", label: "I'm an independent contractor", icon: Wrench },
  { key: "partner", label: "I want to partner", icon: Handshake },
  { key: "support", label: "I need community support", icon: Heart },
  { key: "notsure", label: "I'm not sure yet", icon: HelpCircle },
];

const step2Options = [
  { label: "Individual", icon: User },
  { label: "Family", icon: Users },
  { label: "Medical professional", icon: Stethoscope },
  { label: "Traveling worker", icon: Plane },
  { label: "Independent contractor", icon: Wrench },
  { label: "Employer or business", icon: Building2 },
  { label: "Community organization", icon: HeartHandshake },
  { label: "Ministry-connected participant", icon: Church },
];

const results = {
  housing: {
    path: "Transitional Housing",
    text: "Start with the housing application so SBA can review your situation, eligibility, timing, and available options.",
    button: "Apply for Housing",
    to: "/housing",
  },
  work: {
    path: "Employment Opportunities",
    text: "Create a worker profile and explore available opportunities through SBA's workforce network.",
    button: "Find Work",
    to: "/employment",
  },
  hire: {
    path: "Employer Staffing Request",
    text: "Submit your staffing need so SBA can understand the role, timing, and type of talent you need.",
    button: "Hire Talent",
    to: "/employers",
  },
  contractor: {
    path: "Contractor Network",
    text: "Build a contractor profile and connect with future project opportunities, businesses, and partner networks.",
    button: "Join Contractor Network",
    to: "/contractors",
  },
  partner: {
    path: "Business Partnerships",
    text: "Tell SBA how your organization wants to collaborate, serve, or build opportunity through the alliance.",
    button: "Become a Partner",
    to: "/partners",
  },
  support: {
    path: "Community Support",
    text: "Submit a support request so SBA can review your need and connect you with the right support pathway.",
    button: "Request Support",
    to: "/resources",
  },
  notsure: {
    path: "Contact SBA",
    text: "Send a general message and SBA will help point you toward the right pathway.",
    button: "Contact SBA",
    to: "/contact",
  },
};

export default function FindYourPath() {
  const [step, setStep] = useState(1);
  const [answer1, setAnswer1] = useState(null);
  const [answer2, setAnswer2] = useState(null);
  const reduceMotion = useReducedMotion();

  const selectStep1 = (key) => {
    setAnswer1(key);
    setStep(2);
  };
  const selectStep2 = (label) => {
    setAnswer2(label);
    setStep("result");
  };
  const restart = () => {
    setAnswer1(null);
    setAnswer2(null);
    setStep(1);
  };

  const transition = reduceMotion
    ? { duration: 0.2 }
    : { duration: 0.32, ease: [0.22, 1, 0.36, 1] };
  const initial = reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 };
  const animate = reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 };
  const exit = reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 };

  const result = answer1 ? results[answer1] : null;

  return (
    <section className="bg-sba-cream">
      <div className="sba-container py-9 md:py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <p className="sba-label">Find Your Path</p>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-sba-navy mb-3">
              Not Sure Where to Start?
            </h2>
            <p className="text-sm md:text-base text-sba-charcoal/65 font-body leading-relaxed max-w-xl mx-auto">
              Answer two quick questions and we'll point you toward the pathway that fits your needs.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-sba-cream shadow-[0_4px_24px_rgba(0,0,0,0.05)] p-6 md:p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-sba-gold" aria-hidden="true" />
            {/* Progress indicator */}
            <div className="flex items-center justify-center gap-1.5 mb-6">
              {[1, 2, "result"].map((s, i) => {
                const active =
                  (s === 1 && step === 1) ||
                  (s === 2 && step === 2) ||
                  (s === "result" && step === "result");
                const done =
                  (s === 1 && step !== 1) ||
                  (s === 2 && step === "result");
                return (
                  <div key={s} className="flex items-center">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-body font-semibold transition-colors ${
                        active
                          ? "bg-sba-forest text-white"
                          : done
                          ? "bg-sba-forest/15 text-sba-forest"
                          : "bg-sba-cream text-sba-charcoal/40"
                      }`}
                    >
                      {done ? <Check size={11} /> : i + 1}
                    </div>
                    {i < 2 && (
                      <div
                        className={`w-8 h-px mx-1 transition-colors ${
                          done || active ? "bg-sba-forest/40" : "bg-sba-cream"
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              {/* Step 1 */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={initial}
                  animate={animate}
                  exit={exit}
                  transition={transition}
                >
                  <h3 className="font-heading text-lg md:text-xl font-bold text-sba-navy mb-5 text-center">
                    What do you need help with today?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {step1Options.map((o) => (
                      <button
                        key={o.key}
                        onClick={() => selectStep1(o.key)}
                        className="group flex items-center gap-3 p-3.5 rounded-xl border border-sba-cream bg-white text-left transition-all duration-200 hover:border-sba-gold hover:shadow-[0_2px_12px_rgba(0,0,0,0.05)]"
                      >
                        <div className="w-9 h-9 rounded-lg bg-sba-cream flex items-center justify-center flex-shrink-0 transition-colors group-hover:bg-sba-forest group-hover:text-white">
                          <o.icon size={16} className="text-sba-forest group-hover:text-white" strokeWidth={1.5} />
                        </div>
                        <span className="text-sm font-body font-medium text-sba-charcoal/80 group-hover:text-sba-navy">
                          {o.label}
                        </span>
                        <ArrowRight size={15} className="ml-auto text-sba-charcoal/25 group-hover:text-sba-gold transition-colors" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 2 */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={initial}
                  animate={animate}
                  exit={exit}
                  transition={transition}
                >
                  <h3 className="font-heading text-lg md:text-xl font-bold text-sba-navy mb-5 text-center">
                    Which best describes you?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {step2Options.map((o) => (
                      <button
                        key={o.label}
                        onClick={() => selectStep2(o.label)}
                        className="group flex items-center gap-3 p-3.5 rounded-xl border border-sba-cream bg-white text-left transition-all duration-200 hover:border-sba-gold hover:shadow-[0_2px_12px_rgba(0,0,0,0.05)]"
                      >
                        <div className="w-9 h-9 rounded-lg bg-sba-cream flex items-center justify-center flex-shrink-0 transition-colors group-hover:bg-sba-forest group-hover:text-white">
                          <o.icon size={16} className="text-sba-forest group-hover:text-white" strokeWidth={1.5} />
                        </div>
                        <span className="text-sm font-body font-medium text-sba-charcoal/80 group-hover:text-sba-navy">
                          {o.label}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-center mt-6">
                    <button
                      onClick={restart}
                      className="inline-flex items-center gap-1.5 text-xs font-body font-semibold text-sba-charcoal/55 hover:text-sba-forest transition-colors"
                    >
                      <ArrowLeft size={13} /> Back
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Result */}
              {step === "result" && result && (
                <motion.div
                  key="result"
                  initial={initial}
                  animate={animate}
                  exit={exit}
                  transition={transition}
                  className="text-center"
                >
                  <div className="w-14 h-14 rounded-2xl bg-sba-forest flex items-center justify-center mx-auto mb-5">
                    <Check size={26} className="text-white" strokeWidth={2} />
                  </div>
                  <p className="sba-label mb-2">Recommended Path</p>
                  <h3 className="font-heading text-xl md:text-2xl font-bold text-sba-navy mb-4">
                    {result.path}
                  </h3>
                  <div className="sba-gold-line mx-auto mb-5" />
                  <p className="text-sm md:text-base text-sba-charcoal/70 font-body leading-relaxed max-w-lg mx-auto mb-7">
                    {result.text}
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <Link to={result.to} className="btn-sba-primary inline-flex items-center gap-2">
                      {result.button} <ArrowRight size={15} />
                    </Link>
                    <button
                      onClick={restart}
                      className="inline-flex items-center gap-1.5 px-6 py-3 rounded-lg font-body font-semibold text-sm text-sba-forest border-2 border-sba-forest hover:bg-sba-cream/60 transition-colors"
                    >
                      <RotateCcw size={14} /> Start Over
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}