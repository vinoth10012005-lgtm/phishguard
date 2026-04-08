import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Search } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import type { AnalysisResult } from "../backend.d";
import { useActor } from "../hooks/useActor";
import ResultCard from "./ResultCard";

function isValidUrl(url: string) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export default function UrlAnalyzer() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const { actor } = useActor();

  const analyze = async () => {
    const trimmed = url.trim();
    if (!trimmed) {
      setError("Please enter a URL before analyzing.");
      return;
    }
    // Auto-prepend https:// if no protocol
    const normalized =
      trimmed.startsWith("http://") || trimmed.startsWith("https://")
        ? trimmed
        : `https://${trimmed}`;
    if (!isValidUrl(normalized)) {
      setError("Please enter a valid URL (e.g. https://example.com).");
      return;
    }
    if (!actor) {
      setError("Backend not ready. Please wait a moment and try again.");
      return;
    }
    setError("");
    setResult(null);
    setLoading(true);
    try {
      const res = await actor.analyzeUrl(normalized);
      setResult(res);
      // Smooth scroll to result
      setTimeout(() => {
        resultRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    } catch (e) {
      setError("Analysis failed. Please try again.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") analyze();
  };

  return (
    <div className="w-full" data-ocid="analyzer.panel">
      {/* Dark navy input container */}
      <div className="bg-navy rounded-2xl p-3 sm:p-4 flex flex-col sm:flex-row gap-3">
        <Input
          className="flex-1 bg-white/95 text-foreground placeholder:text-muted-foreground border-0 focus-visible:ring-2 focus-visible:ring-primary h-11 text-sm"
          placeholder="Enter a URL to analyze (e.g. https://example.com)"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="URL to analyze"
          data-ocid="analyzer.input"
        />
        <Button
          type="button"
          className="bg-primary text-primary-foreground hover:opacity-90 h-11 px-6 font-semibold shrink-0"
          onClick={analyze}
          disabled={loading || !actor}
          data-ocid="analyzer.submit_button"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing…
            </>
          ) : (
            <>
              <Search className="mr-2 h-4 w-4" />
              Analyze URL
            </>
          )}
        </Button>
      </div>

      {/* Microcopy */}
      <p className="text-xs text-muted-foreground mt-2.5 text-center">
        Results update live · Heuristic analysis · No data stored
      </p>

      {/* Error */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 bg-danger-soft border border-danger text-danger rounded-lg px-4 py-3 text-sm font-medium"
            role="alert"
            data-ocid="analyzer.error_state"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading skeleton */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-8 flex flex-col items-center gap-3"
            data-ocid="analyzer.loading_state"
          >
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-sm text-muted-foreground">
              Analyzing URL signals…
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Result */}
      <div ref={resultRef}>
        <AnimatePresence>
          {result && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="mt-8"
              data-ocid="analyzer.success_state"
            >
              <ResultCard result={result} url={url.trim()} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
