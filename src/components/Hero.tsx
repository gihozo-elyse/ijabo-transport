"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/motorcycle.jpg"
          alt="IJABO Transport motorcycle — smart mobility in Rwanda"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-blue/95 via-dark-blue/75 to-dark-blue/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-blue via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-0">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-tight tracking-tight mb-6 text-background animate-fade-in-up">
            DRIVING{" "}
            <span className="text-light-blue">OPPORTUNITIES.</span>
            <br />
            CONNECTING{" "}
            <span className="relative">
              COMMUNITIES.
              <span className="absolute -bottom-1 left-0 right-0 h-1 bg-light-blue/40 rounded" />
            </span>
          </h1>

          <p className="text-light-blue/80 text-lg sm:text-xl leading-relaxed mb-10 max-w-2xl animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Smart mobility solutions that empower motorcycle owners, create employment
            opportunities and transform transportation across Rwanda.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-dark-blue border border-light-blue/30 text-background font-semibold px-8 py-4 rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-lg no-theme-transition"
            >
              Explore Our Services
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border border-light-blue/40 hover:border-light-blue text-background font-semibold px-8 py-4 rounded-lg transition-all duration-200 hover:bg-light-blue/10"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-light-blue/60 hover:text-light-blue transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown size={32} />
      </a>
    </section>
  );
}
