# Procurement Invoice Automation Demo

Portfolio-friendly BIS MVP showing a local procurement invoice workflow with deterministic three-way matching.

## What it demonstrates

- Dashboard for invoice queue visibility
- Invoice detail page with PO, goods receipt and invoice context
- Deterministic matching engine in `lib/matchingEngine.ts`
- Exception flags for supplier, receipt, quantity, price and total variance issues
- Approval timeline for AP intake, automated matching, buyer review and finance approval
- Static local demo data only

## Demo assumptions

- All monetary amounts are AUD.
- Match scores use a base score equal to the percentage of lines without exceptions (0-100), then subtract exception penalties: high severity subtracts 25, medium subtracts 12, and low subtracts 5.

## What it does not use

- No real OCR
- No external APIs
- No database
- No package installation performed by this setup step
- No deployment or remote git initialization

## Project structure

- `app/page.tsx` - dashboard route
- `app/invoices/[invoiceId]/page.tsx` - invoice detail route
- `components/` - dashboard, detail, flags, score badge and timeline UI
- `lib/types.ts` - procurement workflow types
- `lib/demoData.ts` - local invoices, purchase orders and goods receipts
- `lib/matchingEngine.ts` - deterministic three-way matching logic

## Run locally

Install dependencies when you are ready:

```bash
npm install
```

Start the local dev server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

Optional checks after dependencies are installed:

```bash
npm run typecheck
npm run lint
```
