import Link from "next/link";
import { money, runThreeWayMatch } from "@/lib/matchingEngine";
import type { GoodsReceipt, Invoice, MatchResult, PurchaseOrder } from "@/lib/types";
import { ApprovalTimeline } from "./ApprovalTimeline";
import { ExceptionFlags } from "./ExceptionFlags";
import { MatchScoreBadge } from "./MatchScoreBadge";

type InvoiceDetailProps = {
  invoice: Invoice;
  purchaseOrder: PurchaseOrder;
  goodsReceipt: GoodsReceipt;
};

const statusContext: Record<
  MatchResult["status"],
  {
    eyebrow: string;
    title: string;
    message: string;
    action: string;
    className: string;
  }
> = {
  "auto-approve": {
    eyebrow: "Straight-through candidate",
    title: "Auto-approve based on clean three-way evidence",
    message: "The invoice, purchase order and goods receipt align within tolerance, with no exception flags raised by the matching engine.",
    action: "Reviewer focus: confirm payment scheduling and retain the match evidence for audit.",
    className: "border-forest/25 bg-forest/10 text-forest"
  },
  "needs-review": {
    eyebrow: "Reviewer decision required",
    title: "Needs review before approval can progress",
    message: "The match is close enough to keep moving, but one or more exception flags need a business decision before final approval.",
    action: "Reviewer focus: inspect the flagged line evidence, resolve the variance owner and document the approval rationale.",
    className: "border-amber/30 bg-amber/10 text-amber"
  },
  blocked: {
    eyebrow: "Approval blocked",
    title: "Blocked by high-severity exception evidence",
    message: "At least one high-severity control issue is present, so the invoice should not move to approval until the exception is resolved.",
    action: "Reviewer focus: validate receipt, PO or supplier evidence and route the item to the accountable buyer or finance owner.",
    className: "border-red-200 bg-red-50 text-red-700"
  }
};

const lineStatusStyles = {
  matched: "border-forest/25 bg-forest/10 text-forest",
  review: "border-amber/30 bg-amber/10 text-amber"
};

export function InvoiceDetail({ invoice, purchaseOrder, goodsReceipt }: InvoiceDetailProps) {
  const result = runThreeWayMatch(invoice, purchaseOrder, goodsReceipt);
  const context = statusContext[result.status];
  const matchedLines = result.lines.filter((line) => line.matched).length;
  const highSeverityCount = result.flags.filter((flag) => flag.severity === "high").length;
  const highSeverityLabel =
    highSeverityCount > 0
      ? `${highSeverityCount} high-severity ${highSeverityCount === 1 ? "flag" : "flags"}`
      : "No high severity blockers";

  return (
    <main className="min-h-screen">
      <section className="border-b border-line/80 bg-white/85">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <Link href="/" className="text-sm font-semibold text-forest hover:text-forest/80">
            Back to dashboard
          </Link>
          <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-wide text-forest">Invoice detail workspace</p>
              <h1 className="mt-2 text-4xl font-semibold tracking-normal text-ink md:text-5xl">{invoice.invoiceNumber}</h1>
              <p className="mt-3 text-base leading-7 text-ink/70">
                {invoice.supplierName} | {invoice.id} | Received {invoice.receivedDate} | Due {invoice.dueDate}
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 rounded-lg border border-line bg-paper/80 px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] lg:items-end">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink/50">Computed match status</p>
              <MatchScoreBadge result={result} />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-8 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-6">
          <div className="rounded-lg border border-line bg-white p-5 shadow-soft">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <SummaryItem label="Purchase order" value={purchaseOrder.id} />
              <SummaryItem label="Goods receipt" value={goodsReceipt.id} />
              <SummaryItem label="Department" value={purchaseOrder.department} />
              <SummaryItem label="Invoice total" value={money(result.invoiceTotal)} />
            </div>
          </div>

          <section className="rounded-lg border border-line bg-white p-5 shadow-soft">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wide text-forest">Business context</p>
                <h2 className="mt-1 text-lg font-semibold text-ink">{context.title}</h2>
                <p className="mt-2 text-sm leading-6 text-ink/70">{context.message}</p>
                <p className="mt-3 text-sm font-medium leading-6 text-ink">{context.action}</p>
              </div>
              <div className={`w-fit rounded-full border px-3 py-1 text-xs font-semibold ${context.className}`}>
                {context.eyebrow}
              </div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <EvidenceMetric label="Matched lines" value={`${matchedLines}/${result.lines.length}`} />
              <EvidenceMetric label="Exception flags" value={`${result.flags.length}`} />
              <EvidenceMetric label="Total variance" value={money(result.totalVariance)} />
            </div>
          </section>

          <div className="overflow-hidden rounded-lg border border-line bg-white shadow-soft">
            <div className="border-b border-line bg-paper px-5 py-4">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-forest">Match evidence</p>
                  <h2 className="mt-1 text-lg font-semibold text-ink">Line matching table</h2>
                </div>
                <p className="text-sm text-ink/55">Invoice vs PO vs receipt evidence</p>
              </div>
            </div>
            <div className="overflow-x-auto overscroll-x-contain">
              <table className="w-full min-w-[980px] text-left text-sm">
                <thead className="border-b border-line text-xs uppercase tracking-wide text-ink/50">
                  <tr>
                    <th className="px-5 py-3">Line evidence</th>
                    <th className="px-5 py-3 text-right">Invoice qty</th>
                    <th className="px-5 py-3 text-right">PO qty</th>
                    <th className="px-5 py-3 text-right">Receipted qty</th>
                    <th className="px-5 py-3 text-right">Qty variance</th>
                    <th className="px-5 py-3 text-right">PO unit</th>
                    <th className="px-5 py-3 text-right">Invoice unit</th>
                    <th className="px-5 py-3 text-right">Price variance</th>
                    <th className="px-5 py-3 text-right">Line total</th>
                    <th className="px-5 py-3">Control status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {result.lines.map((line) => (
                    <tr key={line.sku} className="align-top">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-ink">{line.sku}</p>
                        <p className="mt-1 max-w-[15rem] text-sm leading-5 text-ink/65">{line.description}</p>
                      </td>
                      <td className="px-5 py-4 text-right tabular-nums text-ink/75">{line.invoiceQuantity}</td>
                      <td className="px-5 py-4 text-right tabular-nums text-ink/75">{line.orderedQuantity}</td>
                      <td className="px-5 py-4 text-right tabular-nums text-ink/75">{line.receivedQuantity}</td>
                      <td
                        className={`px-5 py-4 text-right tabular-nums font-semibold ${
                          line.quantityVariance > 0 ? "text-red-700" : line.quantityVariance === 0 ? "text-forest" : "text-ink/60"
                        }`}
                      >
                        {formatSignedNumber(line.quantityVariance)}
                      </td>
                      <td className="px-5 py-4 text-right tabular-nums text-ink/75">{money(line.orderedUnitPrice)}</td>
                      <td className="px-5 py-4 text-right tabular-nums text-ink/75">{money(line.invoiceUnitPrice)}</td>
                      <td className={`px-5 py-4 text-right tabular-nums font-semibold ${Math.abs(line.priceVariance) > 0.02 ? "text-amber" : "text-forest"}`}>
                        {formatPercent(line.priceVariance)}
                      </td>
                      <td className="px-5 py-4 text-right tabular-nums font-semibold text-ink">{money(line.lineTotal)}</td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${line.matched ? lineStatusStyles.matched : lineStatusStyles.review}`}>
                          {line.matched ? "Matched" : "Needs review"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-lg border border-line bg-white p-5 shadow-soft">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-forest">Exception flags</p>
                <h2 className="mt-1 text-lg font-semibold text-ink">Severity and business impact</h2>
              </div>
              <p className="text-sm text-ink/55">
                {highSeverityLabel}
              </p>
            </div>
            <div className="mt-4">
              <ExceptionFlags flags={result.flags} />
            </div>
          </div>
        </div>

        <aside className="rounded-lg border border-line bg-white p-5 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-wide text-forest">Approval workflow / audit trail</p>
          <h2 className="mt-1 text-lg font-semibold text-ink">Reviewer handoff path</h2>
          <p className="mt-2 text-sm leading-6 text-ink/60">
            Workflow notes show who owns each control step and what evidence is waiting before the invoice reaches payment readiness.
          </p>
          <div className="mt-5">
            <ApprovalTimeline steps={invoice.approvalTimeline} />
          </div>
        </aside>
      </section>
    </main>
  );
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-line bg-paper/60 p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-ink/50">{label}</p>
      <p className="mt-2 font-semibold text-ink">{value}</p>
    </div>
  );
}

function EvidenceMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-line bg-paper/70 p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-ink/50">{label}</p>
      <p className="mt-2 text-xl font-semibold text-ink">{value}</p>
    </div>
  );
}

function formatSignedNumber(value: number): string {
  if (value > 0) {
    return `+${value}`;
  }
  return `${value}`;
}

function formatPercent(value: number): string {
  const percentage = value * 100;
  if (percentage > 0) {
    return `+${percentage.toFixed(1)}%`;
  }
  return `${percentage.toFixed(1)}%`;
}
