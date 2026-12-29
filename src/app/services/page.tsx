import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Services from "@/components/Services";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Our Services | IJABO TRANSPORT",
  description:
    "Explore IJABO TRANSPORT services — motorcycle monitoring, insurance documentation, rider training, driver on demand and safe ride home.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          title="Our Services"
          subtitle="Comprehensive transport solutions designed to protect assets, create income and move people safely across Rwanda."
          breadcrumb="Our Services"
        />
        <Services />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
