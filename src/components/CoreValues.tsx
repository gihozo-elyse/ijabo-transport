import { CheckCircle, ShieldCheck, Zap, Briefcase, TrendingUp } from "lucide-react";

const values = [
  { icon: CheckCircle, title: "Integrity", description: "We keep our promises.", detail: "Every commitment we make is one we honour — to our clients, partners and communities." },
  { icon: ShieldCheck, title: "Safety", description: "People come first.", detail: "The safety of our riders, drivers and passengers is non-negotiable in everything we do." },
  { icon: Zap, title: "Innovation", description: "We improve continuously.", detail: "We embrace technology and new ideas to deliver smarter, better transport solutions." },
  { icon: Briefcase, title: "Empowerment", description: "We create jobs and opportunities.", detail: "We invest in people — training, equipping and enabling them to build better futures." },
  { icon: TrendingUp, title: "Shared Prosperity", description: "We grow together.", detail: "Our success is measured by the growth and wellbeing of every stakeholder we serve." },
];

export default function CoreValues() {
  return (
    <section className="py-24 dark:bg-black bg-light-blue/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary dark:text-light-blue text-sm font-semibold tracking-widest uppercase">What Drives Us</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-black dark:text-background text-black">Our Core Values</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {values.map(({ icon: Icon, title, description, detail }) => (
            <div
              key={title}
              className="group dark:bg-dark-blue bg-background border dark:border-light-blue/10 border-light-blue hover:border-primary/50 dark:hover:border-light-blue/40 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl dark:hover:shadow-primary/10 hover:shadow-primary/5"
            >
              <div className="w-14 h-14 bg-primary/10 group-hover:bg-primary rounded-xl flex items-center justify-center mb-5 transition-all duration-300">
                <Icon size={26} className="text-primary dark:text-light-blue group-hover:text-background transition-colors duration-300" />
              </div>
              <h3 className="text-lg font-bold mb-1 dark:text-background text-black">{title}</h3>
              <p className="text-primary dark:text-light-blue text-sm font-medium mb-3">{description}</p>
              <p className="dark:text-grey text-secondary text-sm leading-relaxed">{detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
