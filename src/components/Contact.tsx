"use client";

import { useState, FormEvent } from "react";
import { MapPin, Phone, Mail, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

const SERVICES = [
  "Motorcycle Monitoring & Tracking",
  "Insurance & Transport Documentation",
  "Rider Training & Supply",
  "Driver on Demand",
  "Safe Ride Home",
];

const INITIAL_FORM = { name: "", email: "", phone: "", subject: "", service: "", message: "" };
type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState<Status>("idle");
  const [statusMsg, setStatusMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setStatusMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setStatusMsg(data.message || "Message sent successfully!");
        setForm(INITIAL_FORM);
      } else {
        setStatus("error");
        setStatusMsg(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setStatusMsg("Network error. Please check your connection and try again.");
    }
  };

  const inputClass =
    "w-full dark:bg-dark-blue bg-background border dark:border-light-blue/20 border-light-blue focus:border-primary dark:focus:border-light-blue focus:ring-1 focus:ring-primary dark:focus:ring-light-blue rounded-lg px-4 py-3 dark:text-background text-black dark:placeholder-light-blue/30 placeholder-grey text-sm outline-none transition-all duration-200";

  return (
    <section id="contact" className="py-24 dark:bg-black bg-light-blue/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary dark:text-light-blue text-sm font-semibold tracking-widest uppercase">Get In Touch</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-black dark:text-background text-black">Contact Us</h2>
          <p className="mt-4 dark:text-light-blue/70 text-secondary max-w-xl mx-auto">
            Ready to get started? Send us a message and our team will get back to you shortly.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-6 dark:text-background text-black">Contact Information</h3>
              <div className="space-y-5">
                {[
                  { icon: MapPin, label: "Physical Address", lines: ["<Physical address to be updated>", "Kigali, Rwanda"] },
                  { icon: Phone, label: "Phone Number", lines: ["<Phone number to be updated>"] },
                  { icon: Mail, label: "Email Address", lines: ["<Email address to be updated>"] },
                ].map(({ icon: Icon, label, lines }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 dark:bg-light-blue/10 rounded-lg flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-primary dark:text-light-blue" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold dark:text-background text-black mb-1">{label}</p>
                      {lines.map((line) => (
                        <p key={line} className="dark:text-light-blue/60 text-secondary text-sm">{line}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold dark:text-background text-black mb-4">Follow Us</h4>
              <div className="flex gap-3">
                {["Facebook", "Twitter", "Instagram", "LinkedIn"].map((platform) => (
                  <a
                    key={platform}
                    href="#"
                    aria-label={platform}
                    className="w-10 h-10 dark:bg-dark-blue bg-background border dark:border-light-blue/20 border-light-blue hover:border-primary dark:hover:border-light-blue hover:bg-primary/10 dark:hover:bg-light-blue/10 rounded-lg flex items-center justify-center dark:text-light-blue/60 text-secondary hover:text-primary dark:hover:text-light-blue transition-all duration-200 text-xs font-bold"
                  >
                    {platform[0]}
                  </a>
                ))}
              </div>
              <p className="dark:text-grey text-grey text-xs mt-2">&lt;Social media links to be updated&gt;</p>
            </div>

            <div className="dark:bg-dark-blue bg-background border dark:border-light-blue/20 border-light-blue rounded-xl p-5">
              <h4 className="text-sm font-semibold dark:text-background text-black mb-3">Business Hours</h4>
              <div className="space-y-2 text-sm">
                {[
                  { day: "Monday – Friday", hours: "8:00 AM – 6:00 PM", accent: false },
                  { day: "Saturday", hours: "9:00 AM – 4:00 PM", accent: false },
                  { day: "Sunday", hours: "Emergency only", accent: true },
                ].map(({ day, hours, accent }) => (
                  <div key={day} className="flex justify-between">
                    <span className="dark:text-light-blue/60 text-secondary">{day}</span>
                    <span className={accent ? "text-primary dark:text-light-blue font-medium" : "dark:text-background text-black"}>{hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="dark:bg-dark-blue bg-background border dark:border-light-blue/20 border-light-blue rounded-2xl p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium dark:text-light-blue/80 text-secondary mb-2">Full Name *</label>
                  <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your full name" required className={inputClass} />
                </div>
                <div>
                  <label className="block text-sm font-medium dark:text-light-blue/80 text-secondary mb-2">Email Address *</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required className={inputClass} />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium dark:text-light-blue/80 text-secondary mb-2">Phone Number *</label>
                  <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+250 7XX XXX XXX" required className={inputClass} />
                </div>
                <div>
                  <label className="block text-sm font-medium dark:text-light-blue/80 text-secondary mb-2">Subject *</label>
                  <input type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="How can we help?" required className={inputClass} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium dark:text-light-blue/80 text-secondary mb-2">Service of Interest *</label>
                <select name="service" value={form.service} onChange={handleChange} required className={`${inputClass} cursor-pointer`}>
                  <option value="" disabled>Select a service...</option>
                  {SERVICES.map((s) => (
                    <option key={s} value={s} className="dark:bg-dark-blue bg-background">{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium dark:text-light-blue/80 text-secondary mb-2">Message *</label>
                <textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell us more about your needs..." required rows={5} className={`${inputClass} resize-none`} />
              </div>

              {status === "success" && (
                <div className="flex items-center gap-3 bg-green-500/10 border border-green-500/30 text-green-700 dark:text-green-400 rounded-lg px-4 py-3 text-sm">
                  <CheckCircle size={18} className="shrink-0" />{statusMsg}
                </div>
              )}
              {status === "error" && (
                <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-400 rounded-lg px-4 py-3 text-sm">
                  <AlertCircle size={18} className="shrink-0" />{statusMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full flex items-center justify-center gap-3 bg-primary hover:bg-dark-blue disabled:opacity-60 disabled:cursor-not-allowed text-background font-semibold py-4 rounded-lg transition-all duration-200 hover:scale-[1.02] no-theme-transition"
              >
                {status === "loading" ? (
                  <><Loader2 size={18} className="animate-spin" />Sending...</>
                ) : (
                  <><Send size={18} />Send Message</>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
