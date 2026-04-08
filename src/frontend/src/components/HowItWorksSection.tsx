import { ClipboardList, Cpu, FileSearch, ShieldCheck } from "lucide-react";

const steps = [
  {
    icon: <ClipboardList className="w-7 h-7 text-primary" />,
    step: "01",
    title: "Paste a URL",
    description: "Enter any web address into the analyzer input field.",
  },
  {
    icon: <Cpu className="w-7 h-7 text-primary" />,
    step: "02",
    title: "Engine Runs",
    description: "Our Motoko backend evaluates 22+ heuristic signals.",
  },
  {
    icon: <FileSearch className="w-7 h-7 text-primary" />,
    step: "03",
    title: "Signals Scored",
    description:
      "Each feature is weighted and an aggregate risk score computed.",
  },
  {
    icon: <ShieldCheck className="w-7 h-7 text-primary" />,
    step: "04",
    title: "Verdict Returned",
    description: "Safe, Suspicious, or Phishing — with full breakdown.",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how" className="py-20 px-4" data-ocid="how.section">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-3">
            How It Works
          </h2>
          <p className="text-muted-foreground text-base max-w-lg mx-auto">
            From URL to verdict in four simple steps — all powered by the
            Internet Computer.
          </p>
        </div>

        {/* Steps row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div
              key={s.step}
              className="relative flex flex-col items-center text-center"
              data-ocid={`how.item.${i + 1}`}
            >
              {/* Connector line (hidden on last) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[calc(50%+2.5rem)] w-[calc(100%-5rem)] h-px bg-border" />
              )}

              {/* Icon circle */}
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 relative z-10">
                {s.icon}
              </div>

              {/* Step number */}
              <span className="text-xs font-bold text-primary uppercase tracking-widest mb-2">
                Step {s.step}
              </span>

              <h3 className="font-display font-semibold text-foreground text-base mb-1.5">
                {s.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
