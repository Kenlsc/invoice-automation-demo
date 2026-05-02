import type { MatchResult } from "@/lib/types";

type MatchScoreBadgeProps = {
  result: MatchResult;
};

const statusLabels: Record<MatchResult["status"], string> = {
  "auto-approve": "Auto-approve",
  "needs-review": "Needs review",
  blocked: "Blocked"
};

const styles: Record<MatchResult["status"], string> = {
  "auto-approve": "border-forest/20 bg-forest/[0.08] text-forest",
  "needs-review": "border-amber/25 bg-amber/[0.09] text-amber",
  blocked: "border-red-200/80 bg-red-50/80 text-red-700"
};

export function MatchScoreBadge({ result }: MatchScoreBadgeProps) {
  return (
    <div className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold ${styles[result.status]}`}>
      <span className="tabular-nums">{result.score}%</span>
      <span className="h-1 w-1 rounded-full bg-current opacity-70" />
      <span>{statusLabels[result.status]}</span>
    </div>
  );
}
