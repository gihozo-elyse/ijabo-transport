import Link from "next/link";
import { Smartphone, Briefcase, Shield, TrendingUp } from "lucide-react";

const highlights = [
  { icon: Smartphone, label: "Smart Mobility" },
  { icon: Briefcase, label: "Employment Creation" },
  { icon: Shield, label: "Reliable Transportation" },
  { icon: TrendingUp, label: "Shared Prosperity" },
];

export default function About({ transparent }: { transparent?: boolean }) {
  return (
    <section
      id="about"
      className={`py-24 ${transparent ? "bg-transparent" : "dark:bg-black bg-light-blue/30"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className={`text-sm font-semibold tracking-widest uppercase ${transparent ? "text-[#E53935]" : "text-primary dark:text-light-blue"}`}>
              Who We Are
            </span>
            <h2 className={`mt-3 text-3xl sm:text-4xl lg:text-5xl font-black leading-tight ${transparent ? "text-white" : "dark:text-background text-black"}`}>
              Moving People.{" "}
              <span className={transparent ? "text-[#E53935]" : "text-primary dark:text-light-blue"}>Empowering</span>{" "}
              Communities.
            </h2>
            <p className={`mt-6 text-lg leading-relaxed ${transparent ? "text-white/75" : "dark:text-light-blue/70 text-secondary"}`}>
              IJABO TRANSPORT COMPANY is committed to transforming the transport sector through
              innovative mobility solutions, reliable services and opportunities that connect
              vehicle owners, drivers and communities.
            </p>
            <p className={`mt-4 leading-relaxed ${transparent ? "text-white/75" : "dark:text-light-blue/70 text-secondary"}`}>
              We believe that transportation is more than movement — it is a catalyst for
              economic growth, job creation and community development across Rwanda.
            </p>
            <Link
              href="/services"
              className="mt-8 inline-flex items-center gap-2 bg-primary hover:bg-dark-blue text-background font-semibold px-6 py-3 rounded-lg transition-all duration-200 hover:scale-105 no-theme-transition"
            >
              Discover Our Services
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className={`group rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 border ${
                  transparent
                    ? "bg-black/30 backdrop-blur-sm border-white/10 hover:border-[#E53935]/50"
                    : "dark:bg-dark-blue bg-background dark:border-light-blue/10 border-light-blue hover:border-primary/50 dark:hover:border-light-blue/40"
                }`}
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-colors ${
                  transparent ? "bg-[#E53935]/10 group-hover:bg-[#E53935]/20" : "bg-primary/10 group-hover:bg-primary/20"
                }`}>
                  <Icon size={24} className={transparent ? "text-[#E53935]" : "text-primary dark:text-light-blue"} />
                </div>
                <p className={`font-semibold ${transparent ? "text-white" : "dark:text-background text-black"}`}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
