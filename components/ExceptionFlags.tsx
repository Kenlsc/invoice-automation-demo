import type { ExceptionFlag } from "@/lib/types";

type ExceptionFlagsProps = {
  flags: ExceptionFlag[];
};

const severityStyles: Record<ExceptionFlag["severity"], string> = {
  low: "border-sky/[0.18] bg-sky/[0.07] text-sky",
  medium: "border-amber/20 bg-amber/[0.08] text-amber",
  high: "border-red-200/80 bg-red-50/80 text-red-700"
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
      <div className="rounded-xl border border-forest/20 bg-forest/[0.06] p-4 text-sm text-forest">
        <p className="font-semibold">No exception flags raised</p>
        <p className="mt-1 leading-6">The computed evidence supports straight-through approval and audit-ready payment review.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {flags.map((flag, index) => (
        <div key={`${flag.code}-${index}`} className={`rounded-xl border p-4 ${severityStyles[flag.severity]}`}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold">{flag.title}</p>
                <span className="rounded-full bg-white/80 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.1em]">{flag.code}</span>
              </div>
              <p className="mt-2 text-sm leading-6">{flag.message}</p>
            </div>
            <div className="shrink-0 text-left sm:text-right">
              <p className="text-xs font-semibold uppercase tracking-[0.12em]">{severityLabels[flag.severity]}</p>
              <p className="mt-1 text-sm font-semibold">{businessImpact[flag.severity]}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
