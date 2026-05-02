import type { ApprovalStep } from "@/lib/types";

type ApprovalTimelineProps = {
  steps: ApprovalStep[];
};

const dotStyles: Record<ApprovalStep["status"], string> = {
  complete: "bg-forest",
  current: "bg-sky",
  blocked: "bg-red-600",
  waiting: "bg-line"
};

const statusStyles: Record<ApprovalStep["status"], string> = {
  complete: "border-forest/25 bg-forest/10 text-forest",
  current: "border-sky/25 bg-sky/10 text-sky",
  blocked: "border-red-200 bg-red-50 text-red-700",
  waiting: "border-line bg-paper text-ink/60"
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
        <li key={`${step.role}-${step.owner}-${index}`} className="relative grid grid-cols-[1.25rem_1fr] gap-3 pb-5 last:pb-0">
          {index < steps.length - 1 ? <span className="absolute bottom-0 left-[0.35rem] top-5 w-px bg-line" /> : null}
          <span className={`relative mt-1 h-3 w-3 rounded-full ring-4 ring-white ${dotStyles[step.status]}`} />
          <div className="rounded-lg border border-line bg-paper/60 p-4">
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
