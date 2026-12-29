import { Shield, Coins, Users, Heart, BarChart2, Star, Globe, Lightbulb, Leaf, Smile } from "lucide-react";

const missions = [
  { icon: Shield, text: "To deliver safe, reliable and innovative transport solutions." },
  { icon: Coins, text: "To turn transport assets into shared and lasting wealth." },
  { icon: Users, text: "To create jobs and reduce unemployment through transport." },
  { icon: Heart, text: "To improve livelihoods in developing communities." },
  { icon: BarChart2, text: "To grow shareholder value while serving society." },
];

const visions = [
  { icon: Star, text: "To be Rwanda's most trusted transport company." },
  { icon: Globe, text: "To be Africa's model for smart mobility." },
  { icon: Lightbulb, text: "A future where transport creates opportunity for all." },
  { icon: Leaf, text: "To lead the shift to clean, sustainable mobility." },
  { icon: Smile, text: "Thriving communities, moving forward with us." },
];

function StatementCard({ icon: Icon, text, accent }: { icon: React.ElementType; text: string; accent?: boolean }) {
  return (
    <div className={`flex items-start gap-4 p-5 rounded-xl border transition-all duration-300 hover:-translate-y-0.5 ${
      accent
        ? "bg-primary/10 dark:bg-primary/20 border-primary/30 dark:border-light-blue/30 hover:border-primary/60 dark:hover:border-light-blue/60"
        : "dark:bg-light-blue/5 bg-light-blue/30 dark:border-light-blue/10 border-light-blue hover:border-primary/30 dark:hover:border-light-blue/30"
    }`}>
      <div className={`shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${
        accent ? "bg-primary/20 dark:bg-light-blue/20" : "dark:bg-light-blue/10 bg-light-blue"
      }`}>
        <Icon size={20} className={accent ? "text-primary dark:text-light-blue" : "text-secondary dark:text-light-blue/70"} />
      </div>
      <p className="dark:text-light-blue/80 text-secondary text-sm leading-relaxed pt-1">{text}</p>
    </div>
  );
}

export default function MissionVision() {
  return (
    <section id="mission" className="py-24 dark:bg-dark-blue bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary dark:text-light-blue text-sm font-semibold tracking-widest uppercase">Our Purpose</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-black dark:text-background text-black">
            Mission &amp; Vision
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-8 bg-primary dark:bg-light-blue rounded-full" />
              <h3 className="text-2xl font-bold dark:text-background text-black">Our Mission</h3>
            </div>
            <div className="space-y-3">
              {missions.map((m, i) => <StatementCard key={i} icon={m.icon} text={m.text} accent />)}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-8 dark:bg-light-blue/40 bg-secondary/40 rounded-full" />
              <h3 className="text-2xl font-bold dark:text-background text-black">Our Vision</h3>
            </div>
            <div className="space-y-3">
              {visions.map((v, i) => <StatementCard key={i} icon={v.icon} text={v.text} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
