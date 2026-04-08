import { Shield } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="bg-footer text-white/80" data-ocid="footer.panel">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div className="sm:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-5 h-5 text-white" strokeWidth={2.5} />
              <span className="font-display font-bold text-white tracking-tight">
                PHISHGUARD
              </span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              Heuristic-based phishing detection, powered by the Internet
              Computer. Fast, transparent, private.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-3">
              Links
            </h4>
            <ul className="space-y-2">
              {["Features", "How It Works", "Analyzer"].map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase().replace(" ", "-")}`}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-3">
              Resources
            </h4>
            <ul className="space-y-2">
              {["About Phishing", "Detection Methods", "Internet Computer"].map(
                (l) => (
                  <li key={l}>
                    <span className="text-sm text-white/40 cursor-default">
                      {l}
                    </span>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-center">
          <p className="text-xs text-white/40">
            &copy; {year}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white/70 transition-colors"
            >
              caffeine.ai
            </a>{" "}
            · Heuristic-based analysis only. Not a guarantee of safety.
          </p>
        </div>
      </div>
    </footer>
  );
}
