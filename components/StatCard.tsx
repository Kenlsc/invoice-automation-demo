type StatCardProps = {
  label: string;
  value: string;
  supportingText: string;
  tone?: "neutral" | "success" | "warning" | "danger";
};

const toneStyles: Record<NonNullable<StatCardProps["tone"]>, string> = {
  neutral: "border-line bg-white",
  success: "border-forest/20 bg-forest/[0.04]",
  warning: "border-amber/20 bg-amber/[0.05]",
  danger: "border-red-200 bg-red-50/60"
};

export function StatCard({ label, value, supportingText, tone = "neutral" }: StatCardProps) {
  return (
    <div className={`rounded-lg border p-5 shadow-soft ${toneStyles[tone]}`}>
      <p className="text-xs font-semibold uppercase tracking-wide text-ink/50">{label}</p>
      <p className="mt-3 text-3xl font-semibold text-ink">{value}</p>
      <p className="mt-2 text-sm leading-6 text-ink/60">{supportingText}</p>
    </div>
  );
}
