import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";

export default function NavBar() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className="sticky top-0 z-50 w-full bg-card border-b border-border shadow-xs"
      data-ocid="nav.panel"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-primary" strokeWidth={2.5} />
          <span className="font-display font-bold text-lg tracking-tight text-foreground">
            PHISHGUARD
          </span>
        </div>

        {/* Nav links – hidden on mobile */}
        <nav
          className="hidden md:flex items-center gap-6"
          aria-label="Main navigation"
        >
          {[
            { label: "Features", id: "why" },
            { label: "How It Works", id: "how" },
            { label: "Analyzer", id: "analyzer" },
          ].map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              data-ocid={`nav.${item.id}.link`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* CTA */}
        <Button
          size="sm"
          className="bg-primary text-primary-foreground hover:opacity-90"
          onClick={() => scrollTo("analyzer")}
          data-ocid="nav.get_started.button"
        >
          Get Started
        </Button>
      </div>
    </header>
  );
}
