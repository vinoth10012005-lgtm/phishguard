import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import type { FeatureFlag } from "../backend.d";

interface Props {
  flags: Array<FeatureFlag>;
}

function getFlagStatus(flag: FeatureFlag): "flagged" | "caution" | "ok" {
  if (!flag.triggered) return "ok";
  if (Number(flag.riskWeight) >= 10) return "flagged";
  return "caution";
}

const statusConfig = {
  flagged: {
    label: "Flagged",
    icon: <XCircle className="w-4 h-4 text-danger" />,
    textClass: "text-danger font-semibold",
    rowClass: "bg-danger-soft/30",
  },
  caution: {
    label: "Caution",
    icon: <AlertTriangle className="w-4 h-4 text-warning" />,
    textClass: "text-warning font-semibold",
    rowClass: "bg-warning-soft/30",
  },
  ok: {
    label: "OK",
    icon: <CheckCircle2 className="w-4 h-4 text-success" />,
    textClass: "text-success",
    rowClass: "",
  },
};

export default function FeatureTable({ flags }: Props) {
  // Sort: flagged first, then caution, then ok
  const sorted = [...flags].sort((a, b) => {
    const order = { flagged: 0, caution: 1, ok: 2 };
    return order[getFlagStatus(a)] - order[getFlagStatus(b)];
  });

  return (
    <div className="overflow-x-auto" data-ocid="feature.table">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left px-4 sm:px-5 py-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Signal
            </th>
            <th className="text-left px-4 sm:px-5 py-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Description
            </th>
            <th className="text-right px-4 sm:px-5 py-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((flag, i) => {
            const status = getFlagStatus(flag);
            const cfg = statusConfig[status];
            return (
              <tr
                key={flag.name}
                className={`border-b border-border last:border-0 transition-colors ${
                  status === "ok" ? "opacity-60" : ""
                } ${cfg.rowClass}`}
                data-ocid={`feature.item.${i + 1}`}
              >
                <td className="px-4 sm:px-5 py-3 font-medium text-foreground whitespace-nowrap">
                  {flag.name}
                </td>
                <td className="px-4 sm:px-5 py-3 text-muted-foreground max-w-xs">
                  {flag.description}
                </td>
                <td className="px-4 sm:px-5 py-3 text-right">
                  <div
                    className={`flex items-center justify-end gap-1.5 ${cfg.textClass}`}
                  >
                    {cfg.icon}
                    <span>{cfg.label}</span>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
