"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function VideoHero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = (reduced: boolean) => {
      if (!videoRef.current) return;
      reduced ? videoRef.current.pause() : videoRef.current.play().catch(() => {});
    };
    apply(mq.matches);
    const handler = (e: MediaQueryListEvent) => apply(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    /* pt-16 / lg:pt-20 pushes content below the fixed navbar */
    <section className="w-full bg-dark-blue pt-16 lg:pt-20">

      {/* ── DESKTOP ── */}
      <div className="hidden md:block relative w-full">
        {/* Video — natural 16:9 height, capped at 720px */}
        <video
          ref={videoRef}
          src="/spiro_ride.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-auto block"
          style={{ maxHeight: "720px", objectFit: "cover", objectPosition: "center" }}
        />

        {/* Left-side gradient so text is readable; fades out before the rider */}
        <div className="absolute inset-0 bg-gradient-to-r from-dark-blue/90 via-dark-blue/40 to-transparent pointer-events-none" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-dark-blue to-transparent pointer-events-none" />

        {/* Overlay text — left third only */}
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
            <div className="max-w-xs lg:max-w-sm">
              <p className="text-light-blue text-xs font-semibold tracking-[0.25em] uppercase mb-3">
                IJABO Transport · Rwanda
              </p>
              <h2 className="text-3xl lg:text-4xl font-black leading-tight text-background mb-4">
                Ride Smart.{" "}
                <span className="text-light-blue">Ride Safe.</span>
              </h2>
              <p className="text-light-blue/75 text-sm leading-relaxed mb-6">
                Professional mobility solutions for motorcycle owners and riders across Rwanda.
              </p>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 bg-primary hover:bg-dark-blue border border-light-blue/30 text-background font-semibold px-6 py-3 rounded-lg transition-all duration-200 hover:scale-105 no-theme-transition text-sm"
              >
                Explore Our Services
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── MOBILE: strict 16:9 box so nothing is cropped, text below ── */}
      <div className="md:hidden">
        <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
          <video
            src="/spiro_ride.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-blue/50 to-transparent pointer-events-none" />
        </div>

        <div className="bg-dark-blue px-5 py-8">
          <p className="text-light-blue text-xs font-semibold tracking-[0.25em] uppercase mb-3">
            IJABO Transport · Rwanda
          </p>
          <h2 className="text-2xl font-black leading-tight text-background mb-3">
            Ride Smart.{" "}
            <span className="text-light-blue">Ride Safe.</span>
          </h2>
          <p className="text-light-blue/75 text-sm leading-relaxed mb-5">
            Professional mobility solutions for motorcycle owners and riders across Rwanda.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 bg-primary hover:bg-dark-blue border border-light-blue/30 text-background font-semibold px-5 py-3 rounded-lg transition-all duration-200 no-theme-transition text-sm"
          >
            Explore Our Services
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

    </section>
  );
}
