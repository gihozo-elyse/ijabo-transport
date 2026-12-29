import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumb: string;
  transparent?: boolean;
}

export default function PageHero({ title, subtitle, breadcrumb, transparent }: PageHeroProps) {
  return (
    <section
      className={`pt-32 pb-16 relative overflow-hidden ${
        transparent ? "bg-transparent" : "dark:bg-black bg-light-blue/30"
      }`}
    >
      {!transparent && (
        <>
          <div className="absolute top-0 left-0 right-0 h-1 bg-primary dark:bg-light-blue" />
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-48 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        </>
      )}
      {transparent && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-[#E53935]" />
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-sm mb-6" aria-label="Breadcrumb">
          <Link
            href="/"
            className={`transition-colors ${
              transparent
                ? "text-white/50 hover:text-white"
                : "dark:text-light-blue/50 text-secondary hover:text-primary dark:hover:text-light-blue"
            }`}
          >
            Home
          </Link>
          <ChevronRight size={14} className={transparent ? "text-white/40" : "dark:text-light-blue/40 text-grey"} />
          <span className={transparent ? "text-[#E53935] font-medium" : "text-primary dark:text-light-blue font-medium"}>
            {breadcrumb}
          </span>
        </nav>

        <h1
          className={`text-4xl sm:text-5xl lg:text-6xl font-black leading-tight ${
            transparent ? "text-white" : "dark:text-background text-black"
          }`}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className={`mt-4 text-lg max-w-2xl leading-relaxed ${
              transparent ? "text-white/70" : "dark:text-light-blue/70 text-secondary"
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
