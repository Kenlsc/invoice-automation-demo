import type { ExceptionFlag } from "@/lib/types";

type ExceptionFlagsProps = {
  flags: ExceptionFlag[];
};

const severityStyles: Record<ExceptionFlag["severity"], string> = {
  low: "border-sky/20 bg-sky/10 text-sky",
  medium: "border-amber/20 bg-amber/10 text-amber",
  high: "border-red-200 bg-red-50 text-red-700"
};

const severityLabels: Record<ExceptionFlag["severity"], string> = {
  low: "Low severity",
  medium: "Medium severity",
  high: "High severity"
};

const businessImpact: Record<ExceptionFlag["severity"], string> = {
  low: "Monitor during review",
  medium: "Requires approval rationale",
  high: "Blocks approval until resolved"
};

export function ExceptionFlags({ flags }: ExceptionFlagsProps) {
  if (flags.length === 0) {
    return (
      <div className="rounded-lg border border-forest/20 bg-forest/10 p-4 text-sm text-forest">
        <p className="font-semibold">No exception flags raised</p>
        <p className="mt-1 leading-6">The computed evidence supports straight-through approval and audit-ready payment review.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {flags.map((flag, index) => (
        <div key={`${flag.code}-${index}`} className={`rounded-lg border p-4 ${severityStyles[flag.severity]}`}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold">{flag.title}</p>
                <span className="rounded-full bg-white/70 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide">{flag.code}</span>
              </div>
              <p className="mt-1 text-sm leading-6">{flag.message}</p>
            </div>
            <div className="shrink-0 text-left sm:text-right">
              <p className="text-xs font-semibold uppercase tracking-wide">{severityLabels[flag.severity]}</p>
              <p className="mt-1 text-sm font-semibold">{businessImpact[flag.severity]}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
