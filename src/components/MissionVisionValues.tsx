"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle, ShieldCheck, Zap, Briefcase, TrendingUp } from "lucide-react";

/* ── data ── */
const missionMain = "To deliver safe, reliable and innovative transport solutions.";
const missionPoints = [
  "To turn transport assets into shared and lasting wealth.",
  "To create jobs and reduce unemployment through transport.",
  "To improve livelihoods in developing communities.",
  "To grow shareholder value while serving society.",
];

const visionPoints = [
  "To be Rwanda's most trusted transport company.",
  "To be Africa's model for smart mobility.",
  "A future where transport creates opportunity for all.",
  "To lead the shift to clean, sustainable mobility.",
  "Thriving communities, moving forward with us.",
];

const coreValues = [
  { icon: CheckCircle, title: "INTEGRITY",         sub: "We keep our promises." },
  { icon: ShieldCheck, title: "SAFETY",            sub: "People come first." },
  { icon: Zap,         title: "INNOVATION",        sub: "We improve continuously." },
  { icon: Briefcase,   title: "EMPOWERMENT",       sub: "We create jobs and opportunities." },
  { icon: TrendingUp,  title: "SHARED PROSPERITY", sub: "We grow together." },
];

/* ── scroll-reveal hook ── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

/* ── timeline dot ── */
function Dot() {
  return (
    <div className="relative z-10 flex-shrink-0 w-5 h-5 rounded-full bg-[#E53935] shadow-lg shadow-[#E53935]/50 ring-4 ring-[#E53935]/20" />
  );
}

/* ── horizontal rule with dot ── */
function TimelineLine({ side }: { side: "left" | "right" }) {
  return (
    <div className={`hidden lg:flex items-center gap-0 flex-1 ${side === "right" ? "flex-row" : "flex-row-reverse"}`}>
      <div className="flex-1 h-px bg-gradient-to-r from-[#E53935]/80 to-transparent" />
    </div>
  );
}

/* ── MISSION block ── */
function MissionBlock() {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      {/* timeline row */}
      <div className="flex items-center gap-4 mb-10">
        <div className="flex-1 hidden lg:block h-px bg-transparent" />
        <Dot />
        <TimelineLine side="right" />
      </div>

      {/* content — left aligned on desktop */}
      <div className="lg:w-1/2 lg:pr-16">
        <p className="text-[#E53935] text-xs font-bold tracking-[0.3em] uppercase mb-3">01</p>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase leading-none mb-6">
          Our Mission
        </h2>
        {/* main statement */}
        <p className="text-xl sm:text-2xl font-semibold text-white/95 leading-snug mb-8 border-l-4 border-[#E53935] pl-5">
          {missionMain}
        </p>
        {/* supporting points */}
        <ul className="space-y-4">
          {missionPoints.map((pt, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="mt-1.5 w-2 h-2 rounded-full bg-[#E53935] flex-shrink-0" />
              <span className="text-white/80 text-base leading-relaxed">{pt}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ── VISION block ── */
function VisionBlock() {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      {/* timeline row */}
      <div className="flex items-center gap-4 mb-10">
        <TimelineLine side="left" />
        <Dot />
        <div className="flex-1 hidden lg:block h-px bg-transparent" />
      </div>

      {/* content — right aligned on desktop */}
      <div className="lg:w-1/2 lg:pl-16 lg:ml-auto">
        <p className="text-[#E53935] text-xs font-bold tracking-[0.3em] uppercase mb-3">02</p>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase leading-none mb-6 lg:text-right">
          Our Vision
        </h2>
        <ul className="space-y-4">
          {visionPoints.map((pt, i) => (
            <li key={i} className="flex items-start gap-3 lg:flex-row-reverse lg:text-right">
              <span className="mt-1.5 w-2 h-2 rounded-full bg-[#E53935] flex-shrink-0" />
              <span className="text-white/80 text-base leading-relaxed">{pt}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ── CORE VALUES block ── */
function CoreValuesBlock() {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      {/* timeline row */}
      <div className="flex items-center gap-4 mb-10">
        <div className="flex-1 hidden lg:block h-px bg-transparent" />
        <Dot />
        <TimelineLine side="right" />
      </div>

      {/* content — left aligned */}
      <div>
        <p className="text-[#E53935] text-xs font-bold tracking-[0.3em] uppercase mb-3">03</p>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase leading-none mb-10">
          Core Values
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {coreValues.map(({ icon: Icon, title, sub }) => (
            <div
              key={title}
              className="group border border-white/10 hover:border-[#E53935]/60 rounded-2xl p-6 bg-black/30 backdrop-blur-sm hover:bg-black/50 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-[#E53935]/10 group-hover:bg-[#E53935] flex items-center justify-center mb-4 transition-all duration-300">
                <Icon size={22} className="text-[#E53935] group-hover:text-white transition-colors duration-300" />
              </div>
              <h4 className="text-white font-black text-sm tracking-wider mb-1">{title}</h4>
              <p className="text-white/60 text-sm leading-relaxed">{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── vertical spine (desktop only) ── */
function VerticalSpine() {
  return (
    <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#E53935]/40 to-transparent pointer-events-none" />
  );
}

/* ── main export ── */
export default function MissionVisionValues() {
  return (
    <section
      id="mission"
      className="relative py-24 lg:py-32 overflow-hidden bg-transparent"
    >

      {/* Vertical spine */}
      <VerticalSpine />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 lg:space-y-32">
        <MissionBlock />
        <VisionBlock />
        <CoreValuesBlock />
      </div>
    </section>
  );
}
