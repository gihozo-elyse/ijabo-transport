import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Contact Us", href: "/contact" },
];

const serviceLinks = [
  { label: "Motorcycle Monitoring & Tracking", href: "/services#tracking" },
  { label: "Insurance & Transport Documentation", href: "/services#insurance" },
  { label: "Rider Training & Supply", href: "/services#training" },
  { label: "Driver on Demand", href: "/services#driver" },
  { label: "Safe Ride Home", href: "/services#safe-ride" },
];

export default function Footer() {
  return (
    <footer className="dark:bg-black bg-light-blue/30 border-t dark:border-light-blue/10 border-light-blue">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center mb-5">
              <Image src="/log.png" alt="IJABO Transport Logo" width={160} height={64} className="h-14 w-auto object-contain" />
            </Link>
            <p className="dark:text-light-blue/60 text-secondary text-sm leading-relaxed mb-6">
              Smart mobility solutions that empower motorcycle owners, create employment
              opportunities and transform transportation across Rwanda.
            </p>
            <div className="flex gap-3">
              {[{ icon: "F", label: "Facebook" }, { icon: "T", label: "Twitter" }, { icon: "I", label: "Instagram" }, { icon: "in", label: "LinkedIn" }].map(({ icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 dark:bg-dark-blue bg-background border dark:border-light-blue/20 border-light-blue hover:border-primary dark:hover:border-light-blue hover:bg-primary/10 dark:hover:bg-light-blue/10 rounded-lg flex items-center justify-center dark:text-light-blue/60 text-secondary hover:text-primary dark:hover:text-light-blue transition-all duration-200 text-xs font-bold"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-bold dark:text-background text-black tracking-wider uppercase mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="flex items-center gap-2 dark:text-light-blue/60 text-secondary hover:text-primary dark:hover:text-light-blue text-sm transition-colors group">
                    <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-bold dark:text-background text-black tracking-wider uppercase mb-5">Our Services</h4>
            <ul className="space-y-3">
              {serviceLinks.map((service) => (
                <li key={service.href}>
                  <Link href={service.href} className="flex items-center gap-2 dark:text-light-blue/60 text-secondary hover:text-primary dark:hover:text-light-blue text-sm transition-colors group">
                    <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold dark:text-background text-black tracking-wider uppercase mb-5">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-primary dark:text-light-blue mt-0.5 shrink-0" />
                <div>
                  <p className="dark:text-light-blue/60 text-secondary text-sm">&lt;Physical address to be updated&gt;</p>
                  <p className="dark:text-light-blue/60 text-secondary text-sm">Kigali, Rwanda</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-primary dark:text-light-blue shrink-0" />
                <p className="dark:text-light-blue/60 text-secondary text-sm">&lt;Phone number to be updated&gt;</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-primary dark:text-light-blue shrink-0" />
                <p className="dark:text-light-blue/60 text-secondary text-sm">&lt;Email address to be updated&gt;</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t dark:border-light-blue/10 border-light-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="dark:text-light-blue/40 text-grey text-sm">
            &copy; {new Date().getFullYear()} IJABO TRANSPORT COMPANY. All rights reserved.
          </p>
          <p className="dark:text-light-blue/30 text-grey text-xs">
            Driving Opportunities. Connecting Communities.
          </p>
        </div>
      </div>
    </footer>
  );
}
