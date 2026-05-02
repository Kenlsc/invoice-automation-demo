import type { ApprovalStep } from "@/lib/types";

type ApprovalTimelineProps = {
  steps: ApprovalStep[];
};

const dotStyles: Record<ApprovalStep["status"], string> = {
  complete: "bg-forest shadow-[0_0_0_5px_rgba(31,111,85,0.1)]",
  current: "bg-sky current-pulse",
  blocked: "bg-red-600 shadow-[0_0_0_5px_rgba(220,38,38,0.1)]",
  waiting: "bg-slate-300"
};

const statusStyles: Record<ApprovalStep["status"], string> = {
  complete: "border-forest/20 bg-forest/[0.08] text-forest",
  current: "border-sky/20 bg-sky/[0.08] text-sky",
  blocked: "border-red-200/80 bg-red-50/80 text-red-700",
  waiting: "border-line bg-slate-50 text-ink/55"
};

const statusLabels: Record<ApprovalStep["status"], string> = {
  complete: "Complete",
  current: "Current",
  blocked: "Blocked",
  waiting: "Waiting"
};

export function ApprovalTimeline({ steps }: ApprovalTimelineProps) {
  return (
    <ol className="space-y-0">
      {steps.map((step, index) => (
        <li key={`${step.role}-${step.owner}-${index}`} className="relative grid grid-cols-[1.35rem_1fr] gap-3 pb-5 last:pb-0">
          {index < steps.length - 1 ? <span className="absolute bottom-0 left-[0.4rem] top-5 w-px bg-line" /> : null}
          <span className={`relative mt-1.5 h-3.5 w-3.5 rounded-full ring-4 ring-white/90 ${dotStyles[step.status]}`} />
          <div className={`rounded-xl border border-line/75 bg-white p-4 ${step.status === "waiting" ? "opacity-[0.82]" : ""}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-ink">{step.role}</p>
                <p className="mt-1 text-sm text-ink/60">{step.owner}</p>
              </div>
              <span className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${statusStyles[step.status]}`}>
                {statusLabels[step.status]}
              </span>
            </div>
            <p className="mt-3 text-sm leading-6 text-ink/75">{step.note}</p>
            {step.timestamp ? <p className="mt-3 text-xs font-medium text-ink/50">{step.timestamp}</p> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
