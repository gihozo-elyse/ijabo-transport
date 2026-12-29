import Link from "next/link";
import { MapPin, FileText, GraduationCap, Car, Moon, ArrowRight } from "lucide-react";

const services = [
  {
    id: "tracking",
    icon: MapPin,
    title: "Motorcycle Monitoring & Tracking",
    description: "24/7 GPS tracking to keep your motorcycle secure.",
    detail: "Real-time location monitoring, theft alerts and comprehensive security reports to protect your most valuable asset around the clock.",
  },
  {
    id: "insurance",
    icon: FileText,
    title: "Insurance & Transport Documentation",
    description: "We help you buy insurance and obtain the documents you need for transport.",
    detail: "From insurance acquisition to registration and compliance documents — we handle the paperwork so you can focus on the road.",
  },
  {
    id: "training",
    icon: GraduationCap,
    title: "Rider Training & Supply",
    description: "Free training and reliable riders, while owners keep 100% of earnings.",
    detail: "Professional rider training at no cost, matched with verified motorcycle owners. Owners retain full earnings — we simply connect and empower.",
  },
  {
    id: "driver",
    icon: Car,
    title: "Driver on Demand",
    description: "Professional drivers for your car, by the day or on weekends.",
    detail: "Vetted, professional drivers available on flexible schedules — whether you need a driver for a day, a weekend or a special occasion.",
  },
  {
    id: "safe-ride",
    icon: Moon,
    title: "Safe Ride Home",
    description: "Sober drivers to get you and your car home safely after drinking.",
    detail: "Our sober driver service ensures you and your vehicle arrive home safely. Book a driver to come to you — no need to leave your car behind.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 dark:bg-dark-blue bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary dark:text-light-blue text-sm font-semibold tracking-widest uppercase">What We Offer</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-black dark:text-background text-black">Our Services</h2>
          <p className="mt-4 dark:text-light-blue/70 text-secondary max-w-2xl mx-auto">
            Comprehensive transport solutions designed to protect assets, create income and move people safely.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ id, icon: Icon, title, description, detail }, index) => (
            <div
              key={title}
              id={id}
              className={`group relative dark:bg-black bg-light-blue/20 border dark:border-light-blue/10 border-light-blue hover:border-primary/50 dark:hover:border-light-blue/40 rounded-2xl p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:hover:shadow-primary/10 hover:shadow-primary/5 flex flex-col ${
                index === 4 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <span className="absolute top-5 right-5 text-5xl font-black dark:text-background/5 text-black/5 group-hover:text-primary/10 transition-colors select-none">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="w-14 h-14 bg-primary/10 group-hover:bg-primary rounded-xl flex items-center justify-center mb-5 transition-all duration-300">
                <Icon size={26} className="text-primary dark:text-light-blue group-hover:text-background transition-colors duration-300" />
              </div>

              <h3 className="text-lg font-bold mb-2 pr-8 dark:text-background text-black">{title}</h3>
              <p className="text-primary dark:text-light-blue text-sm font-medium mb-3">{description}</p>
              <p className="dark:text-grey text-secondary text-sm leading-relaxed flex-1">{detail}</p>

              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold dark:text-light-blue/50 text-secondary group-hover:text-primary dark:group-hover:text-light-blue transition-colors"
              >
                Contact Us <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
