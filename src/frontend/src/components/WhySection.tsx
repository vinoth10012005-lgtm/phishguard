import { Card, CardContent } from "@/components/ui/card";
import { BarChart3, Eye, Lock, Zap } from "lucide-react";

const features = [
  {
    icon: <Zap className="w-6 h-6 text-primary" />,
    title: "Instant Results",
    description:
      "Heuristic analysis runs in milliseconds on-chain — no external API calls, no latency.",
  },
  {
    icon: <Eye className="w-6 h-6 text-primary" />,
    title: "Full Transparency",
    description:
      "Every decision is explained signal by signal. You see exactly why a URL was flagged.",
  },
  {
    icon: <Lock className="w-6 h-6 text-primary" />,
    title: "Privacy First",
    description:
      "URLs are analyzed on the Internet Computer without being stored or logged anywhere.",
  },
  {
    icon: <BarChart3 className="w-6 h-6 text-primary" />,
    title: "22+ Risk Signals",
    description:
      "From IP-in-URL detection to subdomain depth, every heuristic is tuned for accuracy.",
  },
];

export default function WhySection() {
  return (
    <section
      id="why"
      className="py-20 px-4 bg-card border-y border-border"
      data-ocid="why.section"
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-3">
            Why PhishGuard?
          </h2>
          <p className="text-muted-foreground text-base max-w-xl mx-auto">
            Built for security-conscious users who need speed, accuracy, and
            explainability in one place.
          </p>
        </div>

        {/* 4-column grid (2 cols mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <Card
              key={f.title}
              className="border border-border shadow-card hover:shadow-card-md transition-shadow"
              data-ocid={`why.item.${i + 1}`}
            >
              <CardContent className="p-5">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  {f.icon}
                </div>
                <h3 className="font-display font-semibold text-foreground text-base mb-1.5">
                  {f.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {f.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
