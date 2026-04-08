import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldAlert, ShieldCheck, ShieldOff } from "lucide-react";
import type { AnalysisResult } from "../backend.d";
import FeatureTable from "./FeatureTable";

interface Props {
  result: AnalysisResult;
  url: string;
}

type Verdict = "Safe" | "Suspicious" | "Phishing";

const verdictConfig: Record<
  Verdict,
  {
    label: string;
    icon: React.ReactNode;
    badgeClass: string;
    cardClass: string;
    barClass: string;
    borderClass: string;
  }
> = {
  Safe: {
    label: "SAFE",
    icon: <ShieldCheck className="w-6 h-6 text-success" />,
    badgeClass: "bg-success-soft text-success border-success",
    cardClass: "border-success bg-success-soft/50",
    barClass: "bg-gradient-to-r from-success to-emerald-400",
    borderClass: "border-success",
  },
  Suspicious: {
    label: "SUSPICIOUS",
    icon: <ShieldAlert className="w-6 h-6 text-warning" />,
    badgeClass: "bg-warning-soft text-warning border-warning",
    cardClass: "border-warning bg-warning-soft/50",
    barClass: "bg-gradient-to-r from-warning to-yellow-400",
    borderClass: "border-warning",
  },
  Phishing: {
    label: "PHISHING",
    icon: <ShieldOff className="w-6 h-6 text-danger" />,
    badgeClass: "bg-danger-soft text-danger border-danger",
    cardClass: "border-danger bg-danger-soft/50",
    barClass: "bg-gradient-to-r from-danger to-red-400",
    borderClass: "border-danger",
  },
};

function getVerdict(prediction: string): Verdict {
  if (prediction === "Safe") return "Safe";
  if (prediction === "Suspicious") return "Suspicious";
  return "Phishing";
}

export default function ResultCard({ result, url }: Props) {
  const verdict = getVerdict(result.prediction);
  const cfg = verdictConfig[verdict];
  const confidence = Number(result.confidence);

  return (
    <div className="space-y-4 text-left" data-ocid="result.card">
      {/* Status + Confidence summary */}
      <Card className={`border-2 ${cfg.cardClass} shadow-card`}>
        <CardContent className="p-4 sm:p-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Status */}
            <div className="flex items-center gap-3">
              {cfg.icon}
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-0.5">
                  Status
                </p>
                <Badge
                  className={`text-sm font-bold px-3 py-0.5 border ${cfg.badgeClass}`}
                  data-ocid="result.row"
                >
                  {cfg.label}
                </Badge>
              </div>
            </div>

            {/* Confidence */}
            <div className="flex-1 sm:max-w-xs">
              <div className="flex justify-between mb-1.5">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest">
                  Confidence
                </span>
                <span className="text-sm font-bold text-foreground">
                  {confidence}%
                </span>
              </div>
              <div className="w-full h-2.5 bg-muted rounded-full overflow-hidden">
                {/* biome-ignore lint/a11y/useFocusableInteractive: decorative progress bar */}
                <div
                  className={`h-full rounded-full transition-all duration-700 ${cfg.barClass}`}
                  style={{ width: `${confidence}%` }}
                  role="progressbar"
                  aria-valuenow={confidence}
                  aria-valuemin={0}
                  aria-valuemax={100}
                />
              </div>
            </div>
          </div>

          {/* Analyzed URL */}
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground mb-1 uppercase tracking-widest font-medium">
              Analyzed URL
            </p>
            <p className="text-sm font-mono text-foreground break-all">{url}</p>
          </div>
        </CardContent>
      </Card>

      {/* Feature breakdown */}
      <Card className="border border-border shadow-card">
        <CardHeader className="pb-2">
          <CardTitle className="font-display text-base font-semibold">
            Feature Analysis Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <FeatureTable flags={result.flags} />
        </CardContent>
      </Card>
    </div>
  );
}
