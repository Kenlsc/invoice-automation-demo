import type {
  ExceptionFlag,
  GoodsReceipt,
  Invoice,
  LineMatchResult,
  MatchResult,
  PurchaseOrder
} from "./types";

const PRICE_TOLERANCE = 0.02;
const TOTAL_TOLERANCE = 25;

export function money(value: number) {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD"
  }).format(value);
}

export function calculateInvoiceTotal(invoice: Invoice) {
  return invoice.lines.reduce((total, line) => total + line.quantity * line.unitPrice, 0);
}

export function calculatePurchaseOrderTotal(po: PurchaseOrder) {
  return po.lines.reduce((total, line) => total + line.quantity * line.unitPrice, 0);
}

export function runThreeWayMatch(
  invoice: Invoice,
  purchaseOrder: PurchaseOrder,
  goodsReceipt: GoodsReceipt
): MatchResult {
  const flags: ExceptionFlag[] = [];

  if (invoice.supplierId !== purchaseOrder.supplierId) {
    flags.push({
      code: "SUPPLIER_MISMATCH",
      title: "Supplier mismatch",
      severity: "high",
      message: "Invoice supplier does not match the purchase order supplier."
    });
  }

  if (goodsReceipt.purchaseOrderId !== purchaseOrder.id) {
    flags.push({
      code: "RECEIPT_PO_MISMATCH",
      title: "Receipt mismatch",
      severity: "high",
      message: "Goods receipt is not linked to the invoice purchase order."
    });
  }

  const lineResults = invoice.lines.map<LineMatchResult>((invoiceLine) => {
    const poLine = purchaseOrder.lines.find((line) => line.sku === invoiceLine.sku);
    const receiptLine = goodsReceipt.lines.find((line) => line.sku === invoiceLine.sku);
    const orderedQuantity = poLine?.quantity ?? 0;
    const receivedQuantity = receiptLine?.receivedQuantity ?? 0;
    const orderedUnitPrice = poLine?.unitPrice ?? 0;
    const quantityVariance = invoiceLine.quantity - receivedQuantity;
    const priceVariance = orderedUnitPrice === 0 ? 1 : (invoiceLine.unitPrice - orderedUnitPrice) / orderedUnitPrice;
    const matched = Boolean(poLine && receiptLine) && quantityVariance <= 0 && Math.abs(priceVariance) <= PRICE_TOLERANCE;

    if (!poLine) {
      flags.push({
        code: "UNKNOWN_SKU",
        title: "Line not on PO",
        severity: "high",
        message: `${invoiceLine.sku} appears on the invoice but not on the purchase order.`
      });
    }

    if (quantityVariance > 0) {
      flags.push({
        code: "QTY_OVER_RECEIPT",
        title: "Quantity over receipt",
        severity: "high",
        message: `${invoiceLine.sku} invoices ${invoiceLine.quantity} units, but only ${receivedQuantity} were receipted.`
      });
    }

    if (Math.abs(priceVariance) > PRICE_TOLERANCE) {
      flags.push({
        code: "PRICE_VARIANCE",
        title: "Price variance",
        severity: Math.abs(priceVariance) > 0.05 ? "high" : "medium",
        message: `${invoiceLine.sku} unit price differs from PO by ${(priceVariance * 100).toFixed(1)}%.`
      });
    }

    return {
      sku: invoiceLine.sku,
      description: invoiceLine.description,
      invoiceQuantity: invoiceLine.quantity,
      receivedQuantity,
      orderedQuantity,
      invoiceUnitPrice: invoiceLine.unitPrice,
      orderedUnitPrice,
      quantityVariance,
      priceVariance,
      lineTotal: invoiceLine.quantity * invoiceLine.unitPrice,
      matched
    };
  });

  const invoiceTotal = calculateInvoiceTotal(invoice);
  const purchaseOrderTotal = calculatePurchaseOrderTotal(purchaseOrder);
  const totalVariance = invoiceTotal - purchaseOrderTotal;

  if (Math.abs(totalVariance) > TOTAL_TOLERANCE) {
    flags.push({
      code: "TOTAL_VARIANCE",
      title: "Total variance",
      severity: Math.abs(totalVariance) > 100 ? "high" : "medium",
      message: `Invoice total differs from PO total by ${money(totalVariance)}.`
    });
  }

  const matchedLines = lineResults.filter((line) => line.matched).length;
  const baseScore = Math.round((matchedLines / Math.max(lineResults.length, 1)) * 100);
  const penalty = flags.reduce((total, flag) => total + (flag.severity === "high" ? 25 : flag.severity === "medium" ? 12 : 5), 0);
  const score = Math.max(baseScore - penalty, 0);
  const hasHighSeverity = flags.some((flag) => flag.severity === "high");
  const status = hasHighSeverity ? "blocked" : flags.length > 0 ? "needs-review" : "auto-approve";

  return {
    invoiceId: invoice.id,
    score,
    status,
    invoiceTotal,
    purchaseOrderTotal,
    totalVariance,
    flags,
    lines: lineResults
  };
}
