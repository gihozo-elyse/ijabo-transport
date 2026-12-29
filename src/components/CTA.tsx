import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA({ transparent }: { transparent?: boolean }) {
  return (
    <section className={`py-24 relative overflow-hidden ${transparent ? "bg-transparent" : "dark:bg-dark-blue bg-primary"}`}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-light-blue/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white text-xs font-semibold px-4 py-2 rounded-full mb-6">
          <span className="w-2 h-2 bg-[#E53935] rounded-full" />
          Ready to Move Forward?
        </div>

        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6 text-white">
          LET&apos;S MOVE{" "}
          <span className="text-[#E53935]">FORWARD</span>{" "}
          TOGETHER.
        </h2>

        <p className="text-white/70 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
          Whether you own a motorcycle, need a professional driver or want reliable transport
          solutions, IJABO TRANSPORT is ready to serve you.
        </p>

        <Link
          href="/contact"
          className="inline-flex items-center gap-3 bg-[#E53935] hover:bg-red-700 text-white font-bold text-lg px-10 py-5 rounded-xl transition-all duration-200 hover:scale-105 hover:shadow-2xl hover:shadow-black/30 no-theme-transition"
        >
          Contact Our Team
          <ArrowRight size={22} />
        </Link>
      </div>
    </section>
  );
}
