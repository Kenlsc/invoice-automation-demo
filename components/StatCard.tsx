type StatCardProps = {
  label: string;
  value: string;
  supportingText: string;
  tone?: "neutral" | "success" | "warning" | "danger";
};

const toneStyles: Record<NonNullable<StatCardProps["tone"]>, string> = {
  neutral: "border-line bg-white",
  success: "border-forest/20 bg-forest/[0.045]",
  warning: "border-amber/25 bg-amber/[0.055]",
  danger: "border-red-200 bg-red-50/70"
};

export function StatCard({ label, value, supportingText, tone = "neutral" }: StatCardProps) {
  return (
    <div className={`rounded-xl border p-5 shadow-[0_4px_14px_rgba(23,32,38,0.035)] ${toneStyles[tone]}`}>
      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ink/55">{label}</p>
      <p className="mt-3 text-2xl font-semibold tracking-tight text-ink">{value}</p>
      <p className="mt-2 text-sm leading-6 text-ink/62">{supportingText}</p>
    </div>
  );
}
