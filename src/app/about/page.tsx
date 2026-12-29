import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import About from "@/components/About";
import MissionVisionValues from "@/components/MissionVisionValues";
import WhyUs from "@/components/WhyUs";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "About Us | IJABO TRANSPORT",
  description:
    "Learn about IJABO TRANSPORT COMPANY — our story, mission, vision, values and commitment to transforming transport across Rwanda.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Single background wrapper — image is NOT cropped, it tiles vertically via repeat-y */}
        <div
          className="relative"
          style={{
            backgroundImage: "url('/ijabo-motorcycle-bg.png')",
            backgroundSize: "contain",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backgroundAttachment: "fixed",
          }}
        >
          {/* Dark overlay over the entire page content */}
          <div className="absolute inset-0 bg-black/70 pointer-events-none" />
          <div className="absolute inset-0 bg-[#0A273C]/30 pointer-events-none" />

          {/* All sections sit on top — their own backgrounds are removed */}
          <div className="relative z-10">
            <PageHero
              title="About IJABO Transport"
              subtitle="Committed to transforming the transport sector through innovative mobility solutions, reliable services and opportunities that connect vehicle owners, drivers and communities."
              breadcrumb="About Us"
              transparent
            />
            <About transparent />
            <MissionVisionValues />
            <WhyUs transparent />
            <CTA transparent />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
