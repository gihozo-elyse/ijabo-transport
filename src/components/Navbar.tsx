"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon, ChevronDown } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const SERVICES = [
  { label: "Motorcycle Monitoring & Tracking", href: "/services#tracking" },
  { label: "Insurance & Transport Documentation", href: "/services#insurance" },
  { label: "Rider Training & Supply", href: "/services#training" },
  { label: "Driver on Demand", href: "/services#driver" },
  { label: "Safe Ride Home", href: "/services#safe-ride" },
];

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services", hasDropdown: true },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = usePathname();
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const navBg = scrolled
    ? "dark:bg-dark-blue/95 bg-background/95 backdrop-blur-md shadow-lg dark:shadow-black/50 shadow-black/10"
    : "bg-transparent";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 lg:h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center group">
          <Image
            src="/log.png"
            alt="IJABO Transport Logo"
            width={160}
            height={64}
            className="h-16 w-auto object-contain group-hover:opacity-90 transition-opacity"
            priority
          />
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) =>
            link.hasDropdown ? (
              <li key={link.href} className="relative">
                <button
                  onClick={() => setServicesOpen((v) => !v)}
                  onBlur={() => setTimeout(() => setServicesOpen(false), 150)}
                  className={`flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                    isActive(link.href)
                      ? "text-primary dark:text-light-blue font-semibold"
                      : "dark:text-light-blue/70 text-secondary hover:text-primary dark:hover:text-light-blue"
                  }`}
                >
                  {link.label}
                  <ChevronDown size={14} className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} />
                </button>
                {servicesOpen && (
                  <div className="absolute top-full left-0 mt-2 w-72 dark:bg-black bg-background border dark:border-white/10 border-light-blue rounded-xl shadow-2xl dark:shadow-black/50 shadow-black/10 py-2 z-50">
                    {SERVICES.map((s) => (
                      <Link
                        key={s.href}
                        href={s.href}
                        className="block px-4 py-2.5 text-sm dark:text-light-blue/70 text-secondary dark:hover:text-background hover:text-black dark:hover:bg-white/5 hover:bg-light-blue/50 hover:pl-5 transition-all duration-150"
                      >
                        {s.label}
                      </Link>
                    ))}
                    <div className="border-t dark:border-white/10 border-light-blue mt-2 pt-2 px-4">
                      <Link href="/services" className="text-sm text-primary dark:text-light-blue font-semibold hover:underline">
                        View All Services →
                      </Link>
                    </div>
                  </div>
                )}
              </li>
            ) : (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                    isActive(link.href)
                      ? "text-primary dark:text-light-blue font-semibold"
                      : "dark:text-light-blue/70 text-secondary hover:text-primary dark:hover:text-light-blue"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            )
          )}
        </ul>

        {/* Right side: theme toggle + CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="w-9 h-9 flex items-center justify-center rounded-lg dark:text-light-blue/70 text-secondary dark:hover:text-background hover:text-black dark:hover:bg-white/10 hover:bg-light-blue transition-all duration-200"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-primary hover:bg-dark-blue text-background text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 hover:scale-105 no-theme-transition"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile: theme toggle + hamburger */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="w-9 h-9 flex items-center justify-center rounded-lg dark:text-light-blue/70 text-secondary transition-colors"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => setOpen(!open)}
            className="p-2 dark:text-light-blue text-secondary transition-colors"
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        } dark:bg-black bg-background border-t dark:border-white/10 border-light-blue`}
      >
        <ul className="px-4 py-4 space-y-1">
          {NAV_LINKS.map((link) =>
            link.hasDropdown ? (
              <li key={link.href}>
                <button
                  onClick={() => setMobileServicesOpen((v) => !v)}
                  className={`w-full flex items-center justify-between px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                    isActive(link.href)
                      ? "text-primary dark:text-light-blue dark:bg-primary/20 bg-light-blue"
                      : "dark:text-light-blue/70 text-secondary dark:hover:text-background hover:text-black dark:hover:bg-white/5 hover:bg-light-blue/50"
                  }`}
                >
                  {link.label}
                  <ChevronDown size={14} className={`transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""}`} />
                </button>
                {mobileServicesOpen && (
                  <div className="ml-4 mt-1 space-y-1 border-l-2 border-primary/30 pl-3">
                    {SERVICES.map((s) => (
                      <Link
                        key={s.href}
                        href={s.href}
                        onClick={() => setOpen(false)}
                        className="block py-2 text-sm dark:text-light-blue/60 text-secondary dark:hover:text-light-blue hover:text-primary transition-colors"
                      >
                        {s.label}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ) : (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                    isActive(link.href)
                      ? "text-primary dark:text-light-blue dark:bg-primary/20 bg-light-blue"
                      : "dark:text-light-blue/70 text-secondary dark:hover:text-background hover:text-black dark:hover:bg-white/5 hover:bg-light-blue/50"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            )
          )}
          <li className="pt-2">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="block text-center bg-primary hover:bg-dark-blue text-background text-sm font-semibold px-5 py-3 rounded-lg transition-colors no-theme-transition"
            >
              Get Started
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
