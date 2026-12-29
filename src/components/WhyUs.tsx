import Link from "next/link";
import { CheckCircle } from "lucide-react";

const reasons = [
  { title: "Reliable Transport Solutions", desc: "Consistent, dependable services you can count on every day." },
  { title: "Motorcycle Security & Monitoring", desc: "24/7 GPS tracking and real-time alerts to protect your asset." },
  { title: "Employment & Income Opportunities", desc: "We create pathways to sustainable income for riders and owners." },
  { title: "Professional Rider Training", desc: "Free, certified training that builds skilled and safe riders." },
  { title: "Customer-Focused Services", desc: "Every solution is designed around your needs and convenience." },
  { title: "Innovative Mobility Solutions", desc: "Technology-driven services that keep you ahead of the curve." },
];

export default function WhyUs({ transparent }: { transparent?: boolean }) {
  return (
    <section className={`py-24 ${transparent ? "bg-transparent" : "dark:bg-black bg-light-blue/30"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className={`text-sm font-semibold tracking-widest uppercase ${transparent ? "text-[#E53935]" : "text-primary dark:text-light-blue"}`}>
              Our Advantage
            </span>
            <h2 className={`mt-3 text-3xl sm:text-4xl lg:text-5xl font-black leading-tight ${transparent ? "text-white" : "dark:text-background text-black"}`}>
              Why Choose{" "}
              <span className={transparent ? "text-[#E53935]" : "text-primary dark:text-light-blue"}>IJABO</span>{" "}
              Transport?
            </h2>
            <p className={`mt-6 text-lg leading-relaxed ${transparent ? "text-white/75" : "dark:text-light-blue/70 text-secondary"}`}>
              We combine technology, training and trust to deliver transport solutions that
              genuinely improve lives and grow businesses across Rwanda.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 bg-primary hover:bg-dark-blue text-background font-semibold px-6 py-3 rounded-lg transition-all duration-200 hover:scale-105 no-theme-transition"
            >
              Get In Touch
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {reasons.map(({ title, desc }) => (
              <div
                key={title}
                className={`group rounded-xl p-5 transition-all duration-300 hover:-translate-y-1 border ${
                  transparent
                    ? "bg-black/30 backdrop-blur-sm border-white/10 hover:border-[#E53935]/50"
                    : "dark:bg-dark-blue bg-background dark:border-light-blue/10 border-light-blue hover:border-primary/40 dark:hover:border-light-blue/40"
                }`}
              >
                <CheckCircle size={20} className={`mb-3 ${transparent ? "text-[#E53935]" : "text-primary dark:text-light-blue"}`} />
                <h4 className={`font-semibold mb-1 ${transparent ? "text-white" : "dark:text-background text-black"}`}>{title}</h4>
                <p className={`text-sm leading-relaxed ${transparent ? "text-white/60" : "dark:text-grey text-secondary"}`}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
