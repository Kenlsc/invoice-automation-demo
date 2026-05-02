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
  pending: "border-sky/25 bg-sky/10 text-sky",
  approved: "border-forest/25 bg-forest/10 text-forest",
  exception: "border-purple-200 bg-purple-50 text-purple-700",
  paid: "border-line bg-paper text-ink/65"
};

const processSteps = [
  {
    title: "Invoice intake",
    detail: "Capture supplier invoice data into an AP work queue."
  },
  {
    title: "3-way matching",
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
    title: "Audit trail / payment readiness",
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

export function Dashboard({ invoices, purchaseOrders, goodsReceipts }: DashboardProps) {
  const results = invoices.map((invoice) => ({
    invoice,
    result: runThreeWayMatch(invoice, findPurchaseOrder(invoice, purchaseOrders), findGoodsReceipt(invoice, goodsReceipts))
  }));
  const totalValue = results.reduce((total, item) => total + item.result.invoiceTotal, 0);
  const blockedCount = results.filter((item) => item.result.status === "blocked").length;
  const reviewCount = results.filter((item) => item.result.status === "needs-review").length;
  const straightThroughCount = results.filter((item) => item.result.status === "auto-approve").length;
  const exceptionCount = results.reduce((total, item) => total + item.result.flags.length, 0);

  return (
    <main className="min-h-screen">
      <section className="border-b border-line/80 bg-white/85">
        <div className="mx-auto max-w-6xl px-6 py-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-wide text-forest">BIS portfolio demo</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-normal text-ink md:text-5xl">Procurement invoice automation</h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-ink/70">
                A polished local demo of invoice intake, three-way matching, exception control and approval readiness for procurement and AP teams.
              </p>
            </div>
            <div className="rounded-lg border border-line bg-paper/80 px-4 py-3 text-sm leading-6 text-ink/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
              <p className="font-semibold text-ink">Local portfolio build</p>
              <p>Static demo data only. No OCR, APIs or database calls.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Invoice queue value" value={money(totalValue)} supportingText="Total value in the local demo queue" />
          <StatCard label="Straight-through candidates" value={`${straightThroughCount}/${invoices.length}`} supportingText="Clean three-way matches computed by the engine" tone="success" />
          <StatCard label="Review required" value={`${reviewCount}`} supportingText="Invoices with variance that need AP review" tone="warning" />
          <StatCard label="Blocked exceptions" value={`${blockedCount}`} supportingText={`${exceptionCount} total exception flags across the queue`} tone="danger" />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.45fr_0.85fr]">
          <ProcessFlow />
          <BusinessValueModule />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[0.95fr_1.35fr]">
          <DemoWalkthrough />
          <StatusLegend />
        </div>

        <div className="mt-8 overflow-hidden rounded-lg border border-line bg-white shadow-soft">
          <div className="border-b border-line bg-white px-5 py-4">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-ink">Invoice worklist</h2>
                <p className="mt-1 text-sm text-ink/60">Prioritized AP queue with match and workflow visibility.</p>
              </div>
              <p className="text-sm font-medium text-ink/55">{invoices.length} demo invoices</p>
            </div>
          </div>
          <div className="hidden grid-cols-12 border-b border-line bg-paper px-5 py-3 text-xs font-semibold uppercase tracking-wide text-ink/55 md:grid">
            <span className="col-span-3">Invoice</span>
            <span className="col-span-2">Supplier</span>
            <span className="col-span-1">PO</span>
            <span className="col-span-2">Amount</span>
            <span className="col-span-2">Match status</span>
            <span className="col-span-2">Workflow status</span>
          </div>
          <div className="divide-y divide-line">
            {results.map(({ invoice, result }) => (
              <Link
                href={`/invoices/${invoice.id}`}
                key={invoice.id}
                className="grid grid-cols-12 items-center gap-y-3 px-5 py-4 transition hover:bg-paper"
              >
                <div className="col-span-12 md:col-span-3">
                  <p className="font-semibold text-ink">{invoice.invoiceNumber}</p>
                  <p className="text-sm text-ink/55">Due {invoice.dueDate}</p>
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
                <div className="col-span-12 md:col-span-2">
                  <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${workflowStatusStyles[invoice.status]}`}>
                    {workflowStatusLabels[invoice.status]}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function ProcessFlow() {
  return (
    <section className="rounded-lg border border-line bg-white p-5 shadow-soft">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-forest">Process flow</p>
          <h2 className="mt-1 text-lg font-semibold text-ink">Invoice-to-payment readiness</h2>
        </div>
        <p className="text-sm text-ink/55">Controls-first AP automation path</p>
      </div>
      <div className="mt-5 grid gap-3 lg:grid-cols-5">
        {processSteps.map((step, index) => (
          <div key={step.title} className="relative rounded-lg border border-line bg-paper/70 p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-line bg-white text-xs font-semibold text-ink">
                {index + 1}
              </span>
              {index < processSteps.length - 1 ? <span className="hidden text-ink/35 lg:block">→</span> : null}
            </div>
            <h3 className="mt-4 text-sm font-semibold text-ink">{step.title}</h3>
            <p className="mt-2 text-sm leading-6 text-ink/60">{step.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function BusinessValueModule() {
  return (
    <section className="rounded-lg border border-line bg-white p-5 shadow-soft">
      <p className="text-xs font-semibold uppercase tracking-wide text-forest">BIS value</p>
      <h2 className="mt-1 text-lg font-semibold text-ink">What the demo demonstrates</h2>
      <div className="mt-5 space-y-4">
        {businessValueItems.map((item) => (
          <div key={item.label} className="border-l-2 border-forest/30 pl-4">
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
    <section className="rounded-lg border border-line bg-white p-5 shadow-soft">
      <p className="text-xs font-semibold uppercase tracking-wide text-forest">Demo walkthrough</p>
      <h2 className="mt-1 text-lg font-semibold text-ink">Reviewer path</h2>
      <ol className="mt-5 space-y-3">
        {demoWalkthroughSteps.map((step, index) => (
          <li key={step} className="grid grid-cols-[1.75rem_1fr] gap-3 text-sm leading-6 text-ink/70">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-line bg-paper text-xs font-semibold text-ink">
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
    <section className="rounded-lg border border-line bg-white p-5 shadow-soft">
      <p className="text-xs font-semibold uppercase tracking-wide text-forest">Status display</p>
      <h2 className="mt-1 text-lg font-semibold text-ink">Match and workflow visibility</h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {statusLegend.map((item) => (
          <div key={item.label} className="rounded-lg border border-line bg-paper/60 p-4">
            <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${item.className}`}>
              {item.label}
            </span>
            <p className="mt-3 text-sm leading-6 text-ink/65">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
