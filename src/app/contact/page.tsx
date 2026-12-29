import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Contact Us | IJABO TRANSPORT",
  description:
    "Get in touch with IJABO TRANSPORT COMPANY. Send us a message and our team will get back to you shortly.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          title="Contact Us"
          subtitle="Ready to get started? Send us a message and our team will get back to you shortly."
          breadcrumb="Contact Us"
        />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
