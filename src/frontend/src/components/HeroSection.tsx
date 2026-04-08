import UrlAnalyzer from "./UrlAnalyzer";

export default function HeroSection() {
  return (
    <section
      id="analyzer"
      className="py-20 sm:py-28 px-4"
      data-ocid="hero.section"
    >
      <div className="max-w-3xl mx-auto text-center">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          Real-time Phishing Detection
        </div>

        {/* Headline */}
        <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-foreground leading-tight tracking-tight mb-5">
          Identify and Block{" "}
          <span className="text-primary">Phishing Attacks</span> Instantly.
        </h1>

        {/* Supporting paragraph */}
        <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-10 max-w-xl mx-auto">
          Paste any URL below and PhishGuard's heuristic engine will analyze 22+
          risk signals — returning a verdict in milliseconds, with full
          feature-by-feature transparency.
        </p>

        {/* URL Analyzer module */}
        <UrlAnalyzer />
      </div>
    </section>
  );
}
