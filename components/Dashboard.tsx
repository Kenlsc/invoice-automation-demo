import Link from "next/link";
import { money, runThreeWayMatch } from "@/lib/matchingEngine";
import type { GoodsReceipt, Invoice, PurchaseOrder } from "@/lib/types";
import { MatchScoreBadge } from "./MatchScoreBadge";
import { StatCard } from "./StatCard";

type DashboardProps = {
  invoices: Invoice[];
  purchaseOrders: PurchaseOrder[];
  goodsReceipts: GoodsReceipt[];
};

type QueueResult = {
  invoice: Invoice;
  result: ReturnType<typeof runThreeWayMatch>;
};

function findPurchaseOrder(invoice: Invoice, purchaseOrders: PurchaseOrder[]) {
  const purchaseOrder = purchaseOrders.find((po) => po.id === invoice.purchaseOrderId);
  if (!purchaseOrder) {
    throw new Error(`Missing purchase order ${invoice.purchaseOrderId}`);
  }
  return purchaseOrder;
}

function findGoodsReceipt(invoice: Invoice, goodsReceipts: GoodsReceipt[]) {
  const goodsReceipt = goodsReceipts.find((receipt) => receipt.id === invoice.goodsReceiptId);
  if (!goodsReceipt) {
    throw new Error(`Missing goods receipt ${invoice.goodsReceiptId}`);
  }
  return goodsReceipt;
}

const workflowStatusLabels: Record<Invoice["status"], string> = {
  pending: "Pending",
  approved: "Approved",
  exception: "Exception",
  paid: "Paid"
};

const workflowStatusStyles: Record<Invoice["status"], string> = {
  pending: "border-sky/20 bg-sky/[0.08] text-sky",
  approved: "border-forest/20 bg-forest/[0.08] text-forest",
  exception: "border-purple-200/80 bg-purple-50/80 text-purple-700",
  paid: "border-line bg-slate-50 text-ink/65"
};

const processSteps = [
  {
    title: "Invoice intake",
    detail: "Capture supplier invoice data into an AP work queue."
  },
  {
    title: "3-way match",
    detail: "Compare invoice lines against purchase order and receipt records."
  },
  {
    title: "Exception routing",
    detail: "Surface price, quantity and receipt issues for the right owner."
  },
  {
    title: "Approval",
    detail: "Move clean or resolved invoices through delegated approval."
  },
  {
    title: "Audit trail",
    detail: "Keep match evidence and approval notes ready for payment review."
  }
];

const businessValueItems = [
  {
    label: "AP intake automation",
    text: "Turns invoice processing into a structured queue instead of inbox triage."
  },
  {
    label: "Three-way controls",
    text: "Connects invoices, POs and goods receipts so policy checks are visible."
  },
  {
    label: "Exception management",
    text: "Separates straight-through candidates from invoices that need intervention."
  },
  {
    label: "Audit-ready workflow",
    text: "Shows reviewer notes, match outcomes and approval state in one place."
  }
];

const demoWalkthroughSteps = [
  "Start with the KPI cards to read total queue value, straight-through rate and blocked invoices.",
  "Use the process flow to understand where invoice intake, matching, routing and approval fit.",
  "Scan the invoice worklist and compare match status with workflow status.",
  "Open an invoice with a review or blocked badge to inspect line-level match evidence.",
  "Review exception flags and the approval timeline to see how AP issues are controlled."
];

const statusLegend = [
  { label: "Auto-approve", description: "Clean match, ready for straight-through processing.", className: "border-forest/25 bg-forest/10 text-forest" },
  { label: "Needs review", description: "Low or medium variance that needs AP review.", className: "border-amber/30 bg-amber/10 text-amber" },
  { label: "Blocked", description: "High severity exception blocking approval.", className: "border-red-200 bg-red-50 text-red-700" },
  { label: "Workflow exception", description: "Business process is waiting on resolution.", className: workflowStatusStyles.exception }
];

const DEMO_TODAY = "2026-05-02";

const priorityStyles = {
  urgent: "border-red-200 bg-red-50 text-red-700",
  high: "border-purple-200/80 bg-purple-50/80 text-purple-700",
  review: "border-amber/25 bg-amber/[0.09] text-amber",
  ready: "border-forest/20 bg-forest/[0.08] text-forest",
  historical: "border-line bg-slate-50 text-ink/65"
};

export function Dashboard({ invoices, purchaseOrders, goodsReceipts }: DashboardProps) {
  const results = invoices.map((invoice) => ({
    invoice,
    result: runThreeWayMatch(invoice, findPurchaseOrder(invoice, purchaseOrders), findGoodsReceipt(invoice, goodsReceipts))
  }));
  const sortedResults = [...results].sort((a, b) => {
    const priorityDifference = getPriorityRank(a) - getPriorityRank(b);
    if (priorityDifference !== 0) {
      return priorityDifference;
    }
    return a.invoice.dueDate.localeCompare(b.invoice.dueDate);
  });
  const totalValue = results.reduce((total, item) => total + item.result.invoiceTotal, 0);
  const blockedCount = results.filter((item) => item.result.status === "blocked").length;
  const reviewCount = results.filter((item) => item.result.status === "needs-review").length;
  const straightThroughCount = results.filter((item) => item.result.status === "auto-approve").length;
  const exceptionCount = results.reduce((total, item) => total + item.result.flags.length, 0);
  const prioritySummary = buildPrioritySummary(results);
  const exceptionBreakdown = buildExceptionBreakdown(results);

  return (
    <main className="min-h-screen">
      <section className="px-4 pt-4 sm:px-6">
        <div className="glass-panel fade-up mx-auto max-w-6xl rounded-2xl px-5 py-6 md:px-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">AP invoice automation demo</p>
              <h1 className="mt-2 max-w-2xl text-3xl font-semibold tracking-tight text-ink md:text-4xl">Invoice work queue</h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-ink/70">
                Review invoice match status, workflow status and exceptions from a practical AP queue.
              </p>
            </div>
            <div className="premium-pill rounded-xl px-4 py-3 text-sm leading-6 text-ink/70">
              <p className="font-semibold text-ink">Demo mode</p>
              <p>Static demo data only. No OCR, APIs or database calls.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="fade-up mx-auto max-w-6xl px-6 py-6 [animation-delay:60ms]">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Invoice queue value" value={money(totalValue)} supportingText="Total value in the local demo queue" />
          <StatCard label="Straight-through candidates" value={`${straightThroughCount}/${invoices.length}`} supportingText="Clean three-way matches computed by the engine" tone="success" />
          <StatCard label="Review required" value={`${reviewCount}`} supportingText="Invoices with variance that need AP review" tone="warning" />
          <StatCard label="Blocked exceptions" value={`${blockedCount}`} supportingText={`${exceptionCount} computed match flags across the queue`} tone="danger" />
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <QueuePrioritySummary items={prioritySummary} />
          <ExceptionBreakdown items={exceptionBreakdown} />
        </div>

        <div className="glass-panel mt-6 overflow-hidden rounded-2xl p-2">
          <div className="px-5 py-4">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-ink">Invoice worklist</h2>
                <p className="mt-1 text-sm text-ink/60">Open a row to review line evidence, exception flags and approval history.</p>
              </div>
              <p className="text-sm font-medium text-ink/55">{invoices.length} demo invoices</p>
            </div>
          </div>
          <div className="hidden grid-cols-12 rounded-xl border border-line/70 bg-slate-50 px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-ink/50 md:grid">
            <span className="col-span-3">Invoice</span>
            <span className="col-span-2">Supplier</span>
            <span className="col-span-1">PO</span>
            <span className="col-span-2">Amount</span>
            <span className="col-span-2">Match status</span>
            <span className="col-span-1">Workflow</span>
            <span className="col-span-1 text-right">Action</span>
          </div>
          <div className="mt-2 space-y-2">
            {sortedResults.map(({ invoice, result }) => {
              const priority = getPriorityLabel({ invoice, result });
              return (
                <Link
                  href={`/invoices/${invoice.id}`}
                  key={invoice.id}
                  className="focus-ring hover-lift group grid grid-cols-12 items-center gap-y-3 rounded-xl border border-line/75 bg-white px-5 py-4 transition hover:border-sky/45 hover:bg-sky/[0.025]"
                >
                  <div className="col-span-12 md:col-span-3">
                    <p className="font-semibold text-ink">{invoice.invoiceNumber}</p>
                    <p className="text-sm text-ink/55">Due {invoice.dueDate}</p>
                    <span className={`mt-2 inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${priorityStyles[priority.tone]}`}>
                      {priority.label}
                    </span>
                  </div>
                  <p className="col-span-12 text-sm text-ink/75 md:col-span-2">{invoice.supplierName}</p>
                  <p className="col-span-6 text-sm font-medium text-ink/75 md:col-span-1">{invoice.purchaseOrderId}</p>
                  <p className="col-span-6 text-sm font-medium text-ink/75 md:col-span-2">{money(result.invoiceTotal)}</p>
                  <div className="col-span-12 md:col-span-2">
                    <MatchScoreBadge result={result} />
                    {result.flags.length > 0 ? (
                      <p className="mt-2 text-xs font-medium text-red-700">
                        {result.flags.length} exception{result.flags.length === 1 ? "" : "s"} flagged
                      </p>
                    ) : null}
                  </div>
                  <div className="col-span-7 md:col-span-1">
                    <span className={`inline-flex rounded-full border px-3 py-1.5 text-xs font-semibold ${workflowStatusStyles[invoice.status]}`}>
                      {workflowStatusLabels[invoice.status]}
                    </span>
                  </div>
                  <div className="col-span-5 text-right md:col-span-1">
                    <span className="inline-flex items-center justify-end gap-1 text-sm font-semibold text-sky underline-offset-4 group-hover:underline">
                      Open review <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1.45fr_0.85fr]">
          <ProcessFlow />
          <BusinessValueModule />
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[0.95fr_1.35fr]">
          <DemoWalkthrough />
          <StatusLegend />
        </div>
      </section>
    </main>
  );
}

function QueuePrioritySummary({ items }: { items: Array<{ label: string; count: number; detail: string; tone: keyof typeof priorityStyles }> }) {
  return (
    <section className="glass-panel rounded-2xl p-5">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">Queue priority</p>
          <h2 className="mt-1 text-lg font-semibold tracking-tight text-ink">What AP should review first</h2>
        </div>
        <p className="text-sm text-ink/55">Sorted by due date and control risk</p>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item.label} className="rounded-xl border border-line/75 bg-white p-4">
            <div className="flex items-start justify-between gap-3">
              <span className={`inline-flex rounded-full border px-3 py-1.5 text-xs font-semibold ${priorityStyles[item.tone]}`}>
                {item.label}
              </span>
              <span className="text-2xl font-semibold tracking-tight text-ink">{item.count}</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-ink/65">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ExceptionBreakdown({ items }: { items: Array<{ label: string; count: number; detail: string }> }) {
  return (
    <section className="glass-panel rounded-2xl p-5">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">Exception breakdown</p>
          <h2 className="mt-1 text-lg font-semibold tracking-tight text-ink">Why invoices need attention</h2>
        </div>
        <p className="text-sm text-ink/55">Computed match flags plus workflow risk</p>
      </div>
      <div className="mt-5 space-y-3">
        {items.map((item) => (
          <div key={item.label} className="rounded-xl border border-line/75 bg-white p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-sm font-semibold text-ink">{item.label}</h3>
                <p className="mt-1 text-sm leading-6 text-ink/65">{item.detail}</p>
              </div>
              <span className="text-xl font-semibold tracking-tight text-ink">{item.count}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProcessFlow() {
  return (
    <section className="glass-panel rounded-2xl p-5">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">Process flow</p>
          <h2 className="mt-1 text-lg font-semibold tracking-tight text-ink">Invoice-to-payment readiness</h2>
        </div>
        <p className="text-sm text-ink/55">Controls-first AP automation path</p>
      </div>
      <div className="mt-5 grid gap-3 lg:grid-cols-5">
        {processSteps.map((step, index) => (
          <div key={step.title} className="rounded-xl border border-line/75 bg-white p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-ink">
                {index + 1}
              </span>
              {index < processSteps.length - 1 ? <span className="hidden text-ink/30 lg:block">→</span> : null}
            </div>
            <h3 className="mt-4 text-sm font-semibold tracking-tight text-ink">{step.title}</h3>
            <p className="mt-2 text-sm leading-6 text-ink/60">{step.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function BusinessValueModule() {
  return (
    <section className="glass-panel rounded-2xl p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">BIS value</p>
      <h2 className="mt-1 text-lg font-semibold tracking-tight text-ink">What the demo demonstrates</h2>
      <div className="mt-5 space-y-4">
        {businessValueItems.map((item) => (
          <div key={item.label} className="rounded-xl border border-line/75 bg-white p-4">
            <h3 className="text-sm font-semibold text-ink">{item.label}</h3>
            <p className="mt-1 text-sm leading-6 text-ink/65">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function DemoWalkthrough() {
  return (
    <section className="glass-panel rounded-2xl p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">Demo walkthrough</p>
      <h2 className="mt-1 text-lg font-semibold tracking-tight text-ink">Reviewer path</h2>
      <ol className="mt-5 space-y-3">
        {demoWalkthroughSteps.map((step, index) => (
          <li key={step} className="grid grid-cols-[1.75rem_1fr] gap-3 text-sm leading-6 text-ink/70">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-ink">
              {index + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function StatusLegend() {
  return (
    <section className="glass-panel rounded-2xl p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">Status display</p>
      <h2 className="mt-1 text-lg font-semibold tracking-tight text-ink">Match and workflow visibility</h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {statusLegend.map((item) => (
          <div key={item.label} className="rounded-xl border border-line/75 bg-white p-4">
            <span className={`inline-flex rounded-full border px-3 py-1.5 text-xs font-semibold ${item.className}`}>
              {item.label}
            </span>
            <p className="mt-3 text-sm leading-6 text-ink/65">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function buildPrioritySummary(results: QueueResult[]) {
  const urgent = results.filter((item) => isUrgent(item.invoice) && item.invoice.status === "exception").length;
  const high = results.filter((item) => !isUrgent(item.invoice) && (item.result.status === "blocked" || isDuplicateLikeWorkflowException(item))).length;
  const review = results.filter((item) => item.result.status === "needs-review").length;
  const ready = results.filter((item) => item.result.status === "auto-approve" && item.invoice.status === "pending").length;
  const historical = results.filter((item) => item.invoice.status === "approved" || item.invoice.status === "paid").length;

  return [
    {
      label: "Urgent exceptions",
      count: urgent,
      detail: "Due within the next week and blocked by a workflow or match exception.",
      tone: "urgent" as const
    },
    {
      label: "High control risk",
      count: high,
      detail: "Blocked match evidence or duplicate-like workflow risk needing owner review.",
      tone: "high" as const
    },
    {
      label: "AP review",
      count: review,
      detail: "Price or total variance can continue once AP records a rationale.",
      tone: "review" as const
    },
    {
      label: "Ready for approval",
      count: ready,
      detail: "Clean pending matches that can move to delegated finance approval.",
      tone: "ready" as const
    },
    {
      label: "Historical audit",
      count: historical,
      detail: "Approved and paid examples retained as completed workflow evidence.",
      tone: "historical" as const
    }
  ];
}

function buildExceptionBreakdown(results: QueueResult[]) {
  const countByCode = new Map<string, number>();
  results.forEach((item) => {
    item.result.flags.forEach((flag) => {
      countByCode.set(flag.code, (countByCode.get(flag.code) ?? 0) + 1);
    });
  });

  const duplicateLikeCount = results.filter(isDuplicateLikeWorkflowException).length;

  return [
    {
      label: "Quantity over receipt",
      count: countByCode.get("QTY_OVER_RECEIPT") ?? 0,
      detail: "Invoice quantity is higher than receipted quantity, so buyer or receiver evidence is required."
    },
    {
      label: "Price variance",
      count: countByCode.get("PRICE_VARIANCE") ?? 0,
      detail: "Invoice unit price differs from the PO tolerance and needs an approval rationale."
    },
    {
      label: "Total variance",
      count: countByCode.get("TOTAL_VARIANCE") ?? 0,
      detail: "Invoice total no longer aligns with the purchase order total inside the demo tolerance."
    },
    {
      label: "Duplicate-like workflow risk",
      count: duplicateLikeCount,
      detail: "A clean match can still be held when AP needs to confirm it is not a repeated submission."
    }
  ].filter((item) => item.count > 0);
}

function getPriorityRank(item: QueueResult) {
  if (isUrgent(item.invoice) && item.invoice.status === "exception") {
    return 0;
  }

  if (item.result.status === "blocked" || isDuplicateLikeWorkflowException(item)) {
    return 1;
  }

  if (item.result.status === "needs-review") {
    return 2;
  }

  if (item.invoice.status === "paid") {
    return 5;
  }

  if (item.invoice.status === "approved") {
    return 4;
  }

  return 3;
}

function getPriorityLabel(item: QueueResult): { label: string; tone: keyof typeof priorityStyles } {
  if (isUrgent(item.invoice) && item.invoice.status === "exception") {
    return { label: "Urgent exception", tone: "urgent" };
  }

  if (isDuplicateLikeWorkflowException(item)) {
    return { label: "Duplicate risk review", tone: "high" };
  }

  if (item.result.status === "blocked") {
    return { label: "Blocked control", tone: "high" };
  }

  if (item.result.status === "needs-review") {
    return { label: "AP variance review", tone: "review" };
  }

  if (item.invoice.status === "paid") {
    return { label: "Paid history", tone: "historical" };
  }

  if (item.invoice.status === "approved") {
    return { label: "Approved history", tone: "historical" };
  }

  return { label: "Clean match", tone: "ready" };
}

function isDuplicateLikeWorkflowException(item: QueueResult) {
  return item.invoice.status === "exception" && item.result.status === "auto-approve";
}

function isUrgent(invoice: Invoice) {
  const daysUntilDue = daysBetween(DEMO_TODAY, invoice.dueDate);
  return daysUntilDue >= 0 && daysUntilDue <= 7;
}

function daysBetween(startDate: string, endDate: string) {
  const millisecondsPerDay = 24 * 60 * 60 * 1000;
  return Math.round((Date.parse(endDate) - Date.parse(startDate)) / millisecondsPerDay);
}
