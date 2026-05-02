# Procurement Invoice Automation Demo

Business-first portfolio demo for accounts payable and procurement invoice control. It shows how AP teams can review invoices against a purchase order and goods receipt before approval.

All data is synthetic and local to the repository. The app is not connected to any real company, supplier, OCR tool, API, database, payment system, or finance platform.

## 30-second overview

- **Problem:** AP and procurement teams often spend time manually checking whether an invoice matches the PO and the receipt evidence. This can slow approvals, hide exceptions, and make audit review harder.
- **Solution:** The demo performs deterministic 3-way matching between invoice, purchase order, and goods receipt records. It flags supplier, quantity, price, receipt, and total variance issues in plain language.
- **Impact:** The workflow shows how automation can reduce manual checking, improve approval control, and create a clearer audit trail for review decisions.

## Business problem

Invoice approval is not just data entry. Before an invoice is approved, the business needs confidence that:

- The supplier is the expected supplier.
- The invoice lines match the purchase order.
- The goods or services were received.
- Variances are visible before approval.
- Review decisions can be explained later.

Without a clear workflow, AP teams can face delays, inconsistent review decisions, and limited visibility into why an invoice was approved or blocked.

## Solution shown

This demo models a simple AP control workflow:

- A dashboard shows invoices that are ready, blocked, under review, approved, or paid.
- Each invoice detail page compares invoice, PO, and receipt evidence.
- Rule-based matching highlights exceptions and explains the control reason.
- A timeline shows AP intake, automated matching, buyer review, finance approval, and payment status.
- Historical records show how the same workflow supports audit review.

## Demo walkthrough

1. Open the dashboard to scan the AP queue, status totals, priorities, and exception breakdown.
2. Select an invoice from the queue to open its detail page.
3. Review the match score, source evidence, exception flags, and next control reason.
4. Use the timeline to see where the invoice sits in the approval process.
5. Compare clean matches, blocked invoices, urgent reviews, approved records, and paid historical examples.

## Screenshots

### Dashboard

AP queue with priority summary and exception breakdown.

![Dashboard screenshot](docs/screenshots/dashboard.png)

### Invoice detail

Reviewer-focused invoice view with invoice, PO, receipt, and supplier evidence.

![Invoice detail screenshot](docs/screenshots/invoice-detail.png)

### Exception timeline

Ownership and audit trail view for exception handling across the approval workflow.

![Exception timeline screenshot](docs/screenshots/exception-timeline.png)

## Scenario coverage

The local dataset contains ten synthetic invoices designed to show common AP/procurement outcomes.

| Invoice | Scenario | What it shows |
| --- | --- | --- |
| INV-9001 | Clean match | PO, receipt, and invoice lines match, creating a straight-through approval candidate. |
| INV-9002 | Quantity over receipt | Invoice quantity is higher than receipted quantity, blocking approval for buyer review. |
| INV-9003 | Price variance | Invoice unit price differs from the PO and needs review. |
| INV-9004 | Freight rate variance | A rate difference is routed for AP review before finance approval. |
| INV-9005 | Urgent due invoice | A due invoice is prioritised because receipt evidence is short. |
| INV-9006 | Duplicate-like risk | A clean match is still held for duplicate review. |
| INV-9007 | Service overbilling | Service evidence is lower than the billed amount. |
| INV-9008 | Approved historical invoice | Completed approval path is available as audit evidence. |
| INV-9009 | Paid historical invoice | Paid end state is shown without running payment actions. |
| INV-9010 | Partial receipt | The invoice includes partial receipt and price variance issues. |

## Business value

- **Automation:** Reduces repetitive manual checking by applying consistent matching rules.
- **Control:** Makes exceptions visible before approval so AP, procurement, and finance can focus review effort.
- **Audit:** Keeps the reason for each status clear, including what matched, what failed, and who needs to review next.

## Scope and assumptions

- All monetary amounts are AUD.
- All records are synthetic local demo fixtures.
- Matching is deterministic and rule-based.
- The workflow is simplified for portfolio and interview discussion.
- The app is a demo, not production accounts payable software.

Out of scope:

- OCR or document extraction
- External APIs or databases
- Authentication, role-based access, or production approvals
- ERP, accounting, procurement, email, or payment integrations
- Real suppliers, companies, employees, invoices, POs, or receipts

## Tech stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Local static demo data
- Deterministic business rules

## Project structure

```text
app/
  page.tsx                    Dashboard route
  invoices/[invoiceId]/page.tsx
                              Invoice detail route
components/
  ApprovalTimeline.tsx        Approval workflow timeline UI
  Dashboard.tsx               Invoice queue dashboard UI
  ExceptionFlags.tsx          Exception display UI
  InvoiceDetail.tsx           Invoice detail UI
  MatchScoreBadge.tsx         Match score indicator
  StatCard.tsx                Dashboard metric card
lib/
  demoData.ts                 Local invoices, purchase orders, and goods receipts
  matchingEngine.ts           Deterministic three-way matching logic
  types.ts                    Procurement workflow TypeScript types
docs/screenshots/
  dashboard.png
  invoice-detail.png
  exception-timeline.png
```

## Run locally

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

Useful checks:

```bash
npm run typecheck
npm run lint
npm run build
```

## Portfolio readiness

- Privacy-safe synthetic data only.
- Screenshot links are local and contain no private information.
- No API keys, credentials, tokens, or connection strings.
- Clear demo boundaries for portfolio and interview review.
