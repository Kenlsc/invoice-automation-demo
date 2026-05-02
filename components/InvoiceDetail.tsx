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
    className: "border-forest/20 bg-forest/[0.08] text-forest"
  },
  "needs-review": {
    eyebrow: "Reviewer decision required",
    title: "Needs review before approval can progress",
    message: "The match is close enough to keep moving, but one or more exception flags need a business decision before final approval.",
    action: "Reviewer focus: inspect the flagged line evidence, resolve the variance owner and document the approval rationale.",
    className: "border-amber/25 bg-amber/[0.09] text-amber"
  },
  blocked: {
    eyebrow: "Approval blocked",
    title: "Blocked by high-severity exception evidence",
    message: "At least one high-severity control issue is present, so the invoice should not move to approval until the exception is resolved.",
    action: "Reviewer focus: validate receipt, PO or supplier evidence and route the item to the accountable buyer or finance owner.",
    className: "border-red-200/80 bg-red-50/80 text-red-700"
  }
};

const lineStatusStyles = {
  matched: "border-forest/20 bg-forest/[0.08] text-forest",
  review: "border-amber/25 bg-amber/[0.09] text-amber"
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
  const nextStepGuidance = getNextStepGuidance(result, purchaseOrder);
  const controlReason = getNextControlReason(invoice, result, purchaseOrder);
  const sourceEvidence = getSourceEvidenceSummary(invoice, purchaseOrder, goodsReceipt, result);
  const exceptionOwnerGuidance = getExceptionOwnerGuidance(result, purchaseOrder);

  return (
    <main className="min-h-screen">
      <section className="sticky top-3 z-20 px-4 pt-3 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 rounded-xl border border-line/75 bg-white/[0.88] px-4 py-3 shadow-[0_12px_34px_rgba(15,23,42,0.08)] backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
            <Link href="/" className="focus-ring inline-flex w-fit rounded-lg px-2 py-1 text-sm font-semibold text-sky hover:bg-sky/[0.06]">
              ← Back to dashboard
            </Link>
            <div className="min-w-0 border-line/75 sm:border-l sm:pl-4">
              <p className="truncate text-sm font-semibold tracking-tight text-ink">{invoice.invoiceNumber}</p>
              <p className="truncate text-xs font-medium text-ink/55">{invoice.supplierName}</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink/50">Computed control score</p>
            <MatchScoreBadge result={result} />
          </div>
        </div>
      </section>

      <section className="px-4 pt-3 sm:px-6">
        <div className="glass-panel fade-up mx-auto max-w-6xl rounded-2xl px-5 py-5 md:px-6">
          <div className="mt-1 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">Invoice detail workspace</p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink md:text-4xl">{invoice.invoiceNumber}</h1>
              <p className="mt-2 text-sm leading-6 text-ink/70">
                {invoice.supplierName} / {invoice.id} / Received {invoice.receivedDate} / Due {invoice.dueDate}
              </p>
            </div>
            <div className="premium-pill flex flex-col items-start gap-3 rounded-xl px-4 py-3 lg:items-end">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink/55">Computed control score</p>
              <MatchScoreBadge result={result} />
            </div>
          </div>
        </div>
      </section>

      <section className="fade-up mx-auto grid max-w-6xl gap-6 px-6 py-6 [animation-delay:60ms] lg:grid-cols-[1fr_22rem]">
        <div className="space-y-6">
          <div className="glass-panel rounded-2xl p-5">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <SummaryItem label="Purchase order" value={purchaseOrder.id} />
              <SummaryItem label="Goods receipt" value={goodsReceipt.id} />
              <SummaryItem label="Department" value={purchaseOrder.department} />
              <SummaryItem label="Invoice total" value={money(result.invoiceTotal)} />
            </div>
          </div>

          <section className="glass-panel rounded-2xl p-5">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">Source evidence</p>
                <h2 className="mt-1 text-lg font-semibold tracking-tight text-ink">Local records used for this control view</h2>
              </div>
              <p className="text-sm text-ink/55">Static demo fixtures only</p>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {sourceEvidence.map((item) => (
                <div key={item.label} className="rounded-xl border border-line/75 bg-white p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-ink/55">{item.label}</p>
                  <p className="mt-2 text-sm font-semibold text-ink">{item.value}</p>
                  <p className="mt-1 text-sm leading-6 text-ink/65">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="glass-panel rounded-2xl p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">Reviewer focus</p>
                <h2 className="mt-1 text-lg font-semibold tracking-tight text-ink">{context.title}</h2>
                <p className="mt-2 text-sm leading-6 text-ink/70">{context.message}</p>
                <p className="mt-3 text-sm font-medium leading-6 text-ink">{context.action}</p>
              </div>
              <div className={`w-fit rounded-full border px-3 py-1.5 text-xs font-semibold ${context.className}`}>
                {context.eyebrow}
              </div>
            </div>
            <div className={`mt-5 rounded-xl border border-line/75 border-l-4 bg-white p-4 ${nextStepGuidance.accentClassName}`}>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink/55">Read-only demo guidance</p>
              <h3 className="mt-2 text-sm font-semibold text-ink">Next step</h3>
              <p className="mt-1 text-sm leading-6 text-ink/75">{nextStepGuidance.text}</p>
              <p className="mt-2 text-xs font-medium text-ink/50">This panel is informational only and does not trigger workflow routing.</p>
            </div>
            <div className={`mt-4 rounded-xl border border-line/75 border-l-4 bg-white p-4 ${controlReason.accentClassName}`}>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink/55">Next control reason / business risk</p>
              <h3 className="mt-2 text-sm font-semibold text-ink">{controlReason.title}</h3>
              <p className="mt-1 text-sm leading-6 text-ink/75">{controlReason.text}</p>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <EvidenceMetric label="Matched lines" value={`${matchedLines}/${result.lines.length}`} />
              <EvidenceMetric label="Exception flags" value={`${result.flags.length}`} />
              <EvidenceMetric label="Amount variance" value={money(result.totalVariance)} />
            </div>
          </section>

          <div className="glass-panel overflow-hidden rounded-2xl p-2">
            <div className="px-5 py-4">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">Match evidence</p>
                  <h2 className="mt-1 text-lg font-semibold tracking-tight text-ink">Line matching table</h2>
                </div>
                <p className="text-sm text-ink/55">Invoice vs PO vs receipt evidence</p>
              </div>
            </div>
            <div className="overflow-x-auto overscroll-x-contain">
              <table className="w-full min-w-[980px] text-left text-sm">
                <thead className="border-y border-line/70 bg-slate-50 text-xs uppercase tracking-[0.1em] text-ink/52">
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
                <tbody className="[&_tr+tr_td]:border-t [&_tr+tr_td]:border-line/70">
                  {result.lines.map((line) => (
                    <tr key={line.sku} className={`align-top transition hover:bg-slate-50 ${line.matched ? "bg-white" : "bg-amber/[0.035]"}`}>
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
                        <span className={`inline-flex rounded-full border px-3 py-1.5 text-xs font-semibold ${line.matched ? lineStatusStyles.matched : lineStatusStyles.review}`}>
                          {line.matched ? "Matched" : "Needs review"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-5">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">Exception flags</p>
                <h2 className="mt-1 text-lg font-semibold tracking-tight text-ink">Severity and business impact</h2>
              </div>
              <p className="text-sm text-ink/55">
                {highSeverityLabel}
              </p>
            </div>
            <div className="mt-4 rounded-xl border border-line/75 bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink/55">Exception ownership</p>
              <p className="mt-2 text-sm leading-6 text-ink/75">{exceptionOwnerGuidance}</p>
            </div>
            <div className="mt-4">
              <ExceptionFlags flags={result.flags} />
            </div>
          </div>
        </div>

        <aside className="glass-panel h-fit rounded-2xl p-5 lg:sticky lg:top-24">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">Approval workflow / audit trail</p>
          <h2 className="mt-1 text-lg font-semibold tracking-tight text-ink">Reviewer handoff path</h2>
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

function getNextStepGuidance(result: MatchResult, purchaseOrder: PurchaseOrder) {
  const quantityExceptionLine = result.lines.find((line) => line.quantityVariance > 0);

  if (result.status === "blocked" && quantityExceptionLine) {
    return {
      accentClassName: "border-l-red-500",
      text: `Buyer review - confirm whether ${quantityExceptionLine.quantityVariance} extra ${quantityExceptionLine.sku} ${formatUnitLabel(quantityExceptionLine.quantityVariance)} were received before finance approval.`
    };
  }

  if (result.status === "blocked") {
    return {
      accentClassName: "border-l-red-500",
      text: `Buyer review - resolve high-severity exception evidence with ${purchaseOrder.buyer} before finance approval.`
    };
  }

  if (result.status === "needs-review") {
    return {
      accentClassName: "border-l-amber",
      text: `AP review - confirm the variance rationale with ${purchaseOrder.buyer} before final approval.`
    };
  }

  return {
    accentClassName: "border-l-forest",
    text: "Finance approval - confirm payment scheduling using the clean three-way match evidence."
  };
}

function getNextControlReason(invoice: Invoice, result: MatchResult, purchaseOrder: PurchaseOrder) {
  if (invoice.status === "paid") {
    return {
      accentClassName: "border-l-slate-300",
      title: "Paid historical record",
      text: "The invoice is included as an audit-trail example. The business risk has already been closed in the demo timeline, so the page shows evidence rather than an active action."
    };
  }

  if (invoice.status === "approved" && result.status === "auto-approve") {
    return {
      accentClassName: "border-l-forest",
      title: "Approved from clean evidence",
      text: "PO, receipt and invoice values align. The remaining business control is payment scheduling and retaining the match evidence for audit review."
    };
  }

  if (invoice.status === "exception" && result.status === "auto-approve") {
    return {
      accentClassName: "border-l-purple-500",
      title: "Duplicate-like invoice risk",
      text: "The three-way match is clean, but the workflow is intentionally held because the supplier, PO and amount pattern resembles a recent invoice. AP should confirm it is not a repeated submission before finance approval."
    };
  }

  const quantityExceptionLine = result.lines.find((line) => line.quantityVariance > 0);

  if (result.status === "blocked" && quantityExceptionLine) {
    return {
      accentClassName: "border-l-red-500",
      title: "Receipt evidence is short",
      text: `${quantityExceptionLine.sku} is invoiced above the receipted quantity. The business risk is paying for goods or services that have not been confirmed as received by ${purchaseOrder.department}.`
    };
  }

  const priceExceptionLine = result.lines.find((line) => Math.abs(line.priceVariance) > 0.02);

  if (result.status === "needs-review" && priceExceptionLine) {
    return {
      accentClassName: "border-l-amber",
      title: "Price variance needs rationale",
      text: `${priceExceptionLine.sku} is priced outside the PO tolerance. The business risk is approving supplier charges that differ from the agreed procurement record without documented approval.`
    };
  }

  if (result.status === "blocked") {
    return {
      accentClassName: "border-l-red-500",
      title: "High-severity control exception",
      text: "The invoice has evidence that blocks approval. AP should route the issue to the accountable owner before finance relies on the transaction."
    };
  }

  if (result.status === "needs-review") {
    return {
      accentClassName: "border-l-amber",
      title: "Variance review required",
      text: "The invoice can continue only after AP records a clear business rationale for the variance and confirms the accountable approver."
    };
  }

  return {
    accentClassName: "border-l-forest",
    title: "Clean match ready for approval",
    text: "The invoice has no computed exception flags. The business risk is low, so the control focus moves from investigation to payment readiness."
  };
}

function getSourceEvidenceSummary(
  invoice: Invoice,
  purchaseOrder: PurchaseOrder,
  goodsReceipt: GoodsReceipt,
  result: MatchResult
) {
  const hasQuantityOverReceipt = result.lines.some((line) => line.quantityVariance > 0);
  const hasPartialReceipt = result.lines.some((line) => line.receivedQuantity < line.orderedQuantity && line.invoiceQuantity <= line.receivedQuantity);
  const supplierVerified = invoice.supplierId === purchaseOrder.supplierId;

  return [
    {
      label: "Invoice captured",
      value: `${invoice.invoiceNumber} / ${invoice.receivedDate}`,
      detail: "Invoice header and line details are loaded from synthetic local demo data."
    },
    {
      label: "PO linked",
      value: `${purchaseOrder.id} / ${purchaseOrder.department}`,
      detail: `Supplier and ordered line evidence come from the linked purchase order owned by ${purchaseOrder.buyer}.`
    },
    {
      label: "Receipt evidence",
      value: getReceiptEvidenceLabel(hasQuantityOverReceipt, hasPartialReceipt),
      detail: `${goodsReceipt.id} is compared against invoice quantities to show full, partial or short receipt coverage.`
    },
    {
      label: "Supplier record",
      value: supplierVerified ? "Verified against PO supplier" : "Supplier mismatch",
      detail: supplierVerified
        ? "The invoice supplier identifier matches the supplier on the purchase order."
        : "The invoice supplier identifier does not match the purchase order supplier."
    }
  ];
}

function getReceiptEvidenceLabel(hasQuantityOverReceipt: boolean, hasPartialReceipt: boolean) {
  if (hasQuantityOverReceipt) {
    return "Short receipt / over invoice";
  }

  if (hasPartialReceipt) {
    return "Partial receipt matched";
  }

  return "Full receipt matched";
}

function getExceptionOwnerGuidance(result: MatchResult, purchaseOrder: PurchaseOrder) {
  if (result.status === "blocked") {
    return `Owner: ${purchaseOrder.buyer}. Next step: confirm receipt or PO evidence, then return the invoice to finance approval once documented.`;
  }

  if (result.status === "needs-review") {
    return `Owner: AP reviewer with ${purchaseOrder.buyer}. Next step: document the variance rationale before approval continues.`;
  }

  return "Owner: AP reviewer. No exception action is currently required.";
}

function formatUnitLabel(value: number) {
  return Math.abs(value) === 1 ? "unit" : "units";
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line/75 bg-white p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-ink/55">{label}</p>
      <p className="mt-2 font-semibold text-ink">{value}</p>
    </div>
  );
}

function EvidenceMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line/75 bg-white p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-ink/55">{label}</p>
      <p className="mt-2 text-xl font-semibold tracking-tight text-ink">{value}</p>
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
