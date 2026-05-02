export type ApprovalStatus = "pending" | "approved" | "exception" | "paid";

export type ApprovalStep = {
  role: string;
  owner: string;
  status: "complete" | "current" | "blocked" | "waiting";
  timestamp?: string;
  note: string;
};

export type PurchaseOrderLine = {
  sku: string;
  description: string;
  quantity: number;
  unitPrice: number;
};

export type PurchaseOrder = {
  id: string;
  supplierId: string;
  supplierName: string;
  department: string;
  buyer: string;
  lines: PurchaseOrderLine[];
};

export type GoodsReceiptLine = {
  sku: string;
  receivedQuantity: number;
  receivedDate: string;
};

export type GoodsReceipt = {
  id: string;
  purchaseOrderId: string;
  lines: GoodsReceiptLine[];
};

export type InvoiceLine = {
  sku: string;
  description: string;
  quantity: number;
  unitPrice: number;
};

export type Invoice = {
  id: string;
  invoiceNumber: string;
  supplierId: string;
  supplierName: string;
  purchaseOrderId: string;
  goodsReceiptId: string;
  receivedDate: string;
  dueDate: string;
  status: ApprovalStatus;
  lines: InvoiceLine[];
  approvalTimeline: ApprovalStep[];
};

export type ExceptionSeverity = "low" | "medium" | "high";

export type ExceptionFlag = {
  code: string;
  title: string;
  severity: ExceptionSeverity;
  message: string;
};

export type LineMatchResult = {
  sku: string;
  description: string;
  invoiceQuantity: number;
  receivedQuantity: number;
  orderedQuantity: number;
  invoiceUnitPrice: number;
  orderedUnitPrice: number;
  quantityVariance: number;
  priceVariance: number;
  lineTotal: number;
  matched: boolean;
};

export type MatchResult = {
  invoiceId: string;
  score: number;
  status: "auto-approve" | "needs-review" | "blocked";
  invoiceTotal: number;
  purchaseOrderTotal: number;
  totalVariance: number;
  flags: ExceptionFlag[];
  lines: LineMatchResult[];
};
