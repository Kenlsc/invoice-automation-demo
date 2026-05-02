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
  "auto-approve": "border-forest/25 bg-forest/10 text-forest",
  "needs-review": "border-amber/30 bg-amber/10 text-amber",
  blocked: "border-red-200 bg-red-50 text-red-700"
};

export function MatchScoreBadge({ result }: MatchScoreBadgeProps) {
  return (
    <div className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-xs font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] ${styles[result.status]}`}>
      <span className="tabular-nums">{result.score}%</span>
      <span className="h-1 w-1 rounded-full bg-current opacity-70" />
      <span>{statusLabels[result.status]}</span>
    </div>
  );
}
