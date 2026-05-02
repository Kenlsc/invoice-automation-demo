import type { GoodsReceipt, Invoice, PurchaseOrder } from "./types";

export const purchaseOrders: PurchaseOrder[] = [
  {
    id: "PO-1042",
    supplierId: "SUP-100",
    supplierName: "Demo Office Supplies",
    department: "Operations",
    buyer: "Demo Buyer",
    lines: [
      { sku: "PPR-A4", description: "A4 copier paper", quantity: 40, unitPrice: 6.5 },
      { sku: "TON-88", description: "Printer toner cartridge", quantity: 8, unitPrice: 84 },
      { sku: "DSK-MAT", description: "Desk mat", quantity: 12, unitPrice: 18 }
    ]
  },
  {
    id: "PO-1051",
    supplierId: "SUP-210",
    supplierName: "Demo Facilities Services",
    department: "Facilities",
    buyer: "Demo Buyer",
    lines: [
      { sku: "CLN-WK", description: "Weekly cleaning service", quantity: 4, unitPrice: 620 },
      { sku: "SAN-KIT", description: "Sanitisation supply kit", quantity: 10, unitPrice: 32 }
    ]
  },
  {
    id: "PO-1064",
    supplierId: "SUP-330",
    supplierName: "Demo IT Hardware",
    department: "Information Services",
    buyer: "Demo Buyer",
    lines: [
      { sku: "USB-C-DK", description: "USB-C docking station", quantity: 15, unitPrice: 148 },
      { sku: "HDMI-2M", description: "HDMI cable 2m", quantity: 20, unitPrice: 14 }
    ]
  },
  {
    id: "PO-1072",
    supplierId: "SUP-420",
    supplierName: "Demo Logistics Partner",
    department: "Distribution",
    buyer: "Demo Buyer",
    lines: [
      { sku: "FRT-METRO", description: "Metro freight run", quantity: 10, unitPrice: 95 },
      { sku: "FUEL-ADJ", description: "Fuel adjustment", quantity: 1, unitPrice: 140 }
    ]
  },
  {
    id: "PO-1088",
    supplierId: "SUP-510",
    supplierName: "Demo Catering Supplies",
    department: "People Operations",
    buyer: "Demo Buyer",
    lines: [
      { sku: "MEAL-PACK", description: "Workshop meal pack", quantity: 80, unitPrice: 11 },
      { sku: "BEV-SET", description: "Beverage set", quantity: 40, unitPrice: 4.5 }
    ]
  },
  {
    id: "PO-1107",
    supplierId: "SUP-210",
    supplierName: "Demo Facilities Services",
    department: "Facilities",
    buyer: "Demo Buyer",
    lines: [
      { sku: "CLN-AH", description: "After-hours cleaning service", quantity: 6, unitPrice: 180 },
      { sku: "CARPET", description: "Carpet care service", quantity: 2, unitPrice: 260 }
    ]
  },
  {
    id: "PO-1114",
    supplierId: "SUP-620",
    supplierName: "Demo Software Services",
    department: "Information Services",
    buyer: "Demo Buyer",
    lines: [
      { sku: "SaaS-MONTH", description: "Monthly software subscription", quantity: 1, unitPrice: 1200 },
      { sku: "SUP-HRS", description: "Configuration support hours", quantity: 5, unitPrice: 150 }
    ]
  },
  {
    id: "PO-1120",
    supplierId: "SUP-420",
    supplierName: "Demo Logistics Partner",
    department: "Distribution",
    buyer: "Demo Buyer",
    lines: [
      { sku: "COURIER", description: "Courier run", quantity: 12, unitPrice: 45 },
      { sku: "STORAGE", description: "Short-term storage fee", quantity: 1, unitPrice: 300 }
    ]
  },
  {
    id: "PO-1133",
    supplierId: "SUP-730",
    supplierName: "Demo Maintenance Supplies",
    department: "Facilities",
    buyer: "Demo Buyer",
    lines: [
      { sku: "HVAC-FLT", description: "HVAC filter", quantity: 30, unitPrice: 28 },
      { sku: "FAST-KIT", description: "Fastener kit", quantity: 100, unitPrice: 0.8 }
    ]
  }
];

export const goodsReceipts: GoodsReceipt[] = [
  {
    id: "GR-5009",
    purchaseOrderId: "PO-1042",
    lines: [
      { sku: "PPR-A4", receivedQuantity: 40, receivedDate: "2026-04-12" },
      { sku: "TON-88", receivedQuantity: 8, receivedDate: "2026-04-12" },
      { sku: "DSK-MAT", receivedQuantity: 12, receivedDate: "2026-04-12" }
    ]
  },
  {
    id: "GR-5028",
    purchaseOrderId: "PO-1051",
    lines: [
      { sku: "CLN-WK", receivedQuantity: 4, receivedDate: "2026-04-18" },
      { sku: "SAN-KIT", receivedQuantity: 8, receivedDate: "2026-04-18" }
    ]
  },
  {
    id: "GR-5044",
    purchaseOrderId: "PO-1064",
    lines: [
      { sku: "USB-C-DK", receivedQuantity: 15, receivedDate: "2026-04-21" },
      { sku: "HDMI-2M", receivedQuantity: 20, receivedDate: "2026-04-21" }
    ]
  },
  {
    id: "GR-5061",
    purchaseOrderId: "PO-1072",
    lines: [
      { sku: "FRT-METRO", receivedQuantity: 10, receivedDate: "2026-04-22" },
      { sku: "FUEL-ADJ", receivedQuantity: 1, receivedDate: "2026-04-22" }
    ]
  },
  {
    id: "GR-5076",
    purchaseOrderId: "PO-1088",
    lines: [
      { sku: "MEAL-PACK", receivedQuantity: 75, receivedDate: "2026-04-27" },
      { sku: "BEV-SET", receivedQuantity: 40, receivedDate: "2026-04-27" }
    ]
  },
  {
    id: "GR-5093",
    purchaseOrderId: "PO-1107",
    lines: [
      { sku: "CLN-AH", receivedQuantity: 4, receivedDate: "2026-04-24" },
      { sku: "CARPET", receivedQuantity: 2, receivedDate: "2026-04-24" }
    ]
  },
  {
    id: "GR-5108",
    purchaseOrderId: "PO-1114",
    lines: [
      { sku: "SaaS-MONTH", receivedQuantity: 1, receivedDate: "2026-03-10" },
      { sku: "SUP-HRS", receivedQuantity: 5, receivedDate: "2026-03-10" }
    ]
  },
  {
    id: "GR-5122",
    purchaseOrderId: "PO-1120",
    lines: [
      { sku: "COURIER", receivedQuantity: 12, receivedDate: "2026-03-18" },
      { sku: "STORAGE", receivedQuantity: 1, receivedDate: "2026-03-18" }
    ]
  },
  {
    id: "GR-5137",
    purchaseOrderId: "PO-1133",
    lines: [
      { sku: "HVAC-FLT", receivedQuantity: 27, receivedDate: "2026-04-29" },
      { sku: "FAST-KIT", receivedQuantity: 100, receivedDate: "2026-04-29" }
    ]
  }
];

export const invoices: Invoice[] = [
  {
    id: "INV-9001",
    invoiceNumber: "DEMO-9001",
    supplierId: "SUP-100",
    supplierName: "Demo Office Supplies",
    purchaseOrderId: "PO-1042",
    goodsReceiptId: "GR-5009",
    receivedDate: "2026-04-14",
    dueDate: "2026-05-14",
    status: "approved",
    lines: [
      { sku: "PPR-A4", description: "A4 copier paper", quantity: 40, unitPrice: 6.5 },
      { sku: "TON-88", description: "Printer toner cartridge", quantity: 8, unitPrice: 84 },
      { sku: "DSK-MAT", description: "Desk mat", quantity: 12, unitPrice: 18 }
    ],
    approvalTimeline: [
      { role: "AP intake", owner: "Shared mailbox", status: "complete", timestamp: "2026-04-14 09:15", note: "Invoice captured and supplier recognised." },
      { role: "3-way match", owner: "Automation", status: "complete", timestamp: "2026-04-14 09:16", note: "PO, receipt and invoice matched within tolerance." },
      { role: "Finance approval", owner: "Demo Finance Approver", status: "complete", timestamp: "2026-04-14 11:40", note: "Approved for scheduled payment." }
    ]
  },
  {
    id: "INV-9002",
    invoiceNumber: "DEMO-9002",
    supplierId: "SUP-210",
    supplierName: "Demo Facilities Services",
    purchaseOrderId: "PO-1051",
    goodsReceiptId: "GR-5028",
    receivedDate: "2026-04-20",
    dueDate: "2026-05-20",
    status: "exception",
    lines: [
      { sku: "CLN-WK", description: "Weekly cleaning service", quantity: 4, unitPrice: 620 },
      { sku: "SAN-KIT", description: "Sanitisation supply kit", quantity: 10, unitPrice: 32 }
    ],
    approvalTimeline: [
      { role: "AP intake", owner: "Shared mailbox", status: "complete", timestamp: "2026-04-20 08:48", note: "Invoice captured and linked to PO-1051." },
      { role: "3-way match", owner: "Automation", status: "blocked", timestamp: "2026-04-20 08:49", note: "Receipt quantity is lower than invoice quantity." },
      { role: "Buyer review", owner: "Demo Buyer", status: "current", note: "Confirm whether two extra kits were delivered after receipt posting." },
      { role: "Finance approval", owner: "Demo Finance Approver", status: "waiting", note: "Waiting for buyer resolution." }
    ]
  },
  {
    id: "INV-9003",
    invoiceNumber: "DEMO-9003",
    supplierId: "SUP-330",
    supplierName: "Demo IT Hardware",
    purchaseOrderId: "PO-1064",
    goodsReceiptId: "GR-5044",
    receivedDate: "2026-04-23",
    dueDate: "2026-05-23",
    status: "pending",
    lines: [
      { sku: "USB-C-DK", description: "USB-C docking station", quantity: 15, unitPrice: 153 },
      { sku: "HDMI-2M", description: "HDMI cable 2m", quantity: 20, unitPrice: 14 }
    ],
    approvalTimeline: [
      { role: "AP intake", owner: "Shared mailbox", status: "complete", timestamp: "2026-04-23 10:07", note: "Invoice captured and supplier recognised." },
      { role: "3-way match", owner: "Automation", status: "current", timestamp: "2026-04-23 10:08", note: "Unit price variance detected for docking stations." },
      { role: "Cost centre owner", owner: "Demo Cost Centre Owner", status: "waiting", note: "Awaiting tolerance review." },
      { role: "Finance approval", owner: "Demo Finance Approver", status: "waiting", note: "Waiting for cost centre owner approval." }
    ]
  },
  {
    id: "INV-9004",
    invoiceNumber: "DEMO-9004",
    supplierId: "SUP-420",
    supplierName: "Demo Logistics Partner",
    purchaseOrderId: "PO-1072",
    goodsReceiptId: "GR-5061",
    receivedDate: "2026-04-24",
    dueDate: "2026-05-24",
    status: "pending",
    lines: [
      { sku: "FRT-METRO", description: "Metro freight run", quantity: 10, unitPrice: 99 },
      { sku: "FUEL-ADJ", description: "Fuel adjustment", quantity: 1, unitPrice: 140 }
    ],
    approvalTimeline: [
      { role: "AP intake", owner: "Shared mailbox", status: "complete", timestamp: "2026-04-24 13:08", note: "Invoice captured and linked to PO-1072." },
      { role: "3-way match", owner: "Automation", status: "current", timestamp: "2026-04-24 13:09", note: "Unit price variance detected for freight run." },
      { role: "AP review", owner: "Demo AP Reviewer", status: "waiting", note: "Confirm whether the updated freight rate is approved." },
      { role: "Finance approval", owner: "Demo Finance Approver", status: "waiting", note: "Waiting for AP variance rationale." }
    ]
  },
  {
    id: "INV-9005",
    invoiceNumber: "DEMO-9005",
    supplierId: "SUP-510",
    supplierName: "Demo Catering Supplies",
    purchaseOrderId: "PO-1088",
    goodsReceiptId: "GR-5076",
    receivedDate: "2026-04-30",
    dueDate: "2026-05-03",
    status: "exception",
    lines: [
      { sku: "MEAL-PACK", description: "Workshop meal pack", quantity: 80, unitPrice: 11 },
      { sku: "BEV-SET", description: "Beverage set", quantity: 40, unitPrice: 4.5 }
    ],
    approvalTimeline: [
      { role: "AP intake", owner: "Shared mailbox", status: "complete", timestamp: "2026-04-30 16:20", note: "Invoice captured with urgent due date." },
      { role: "3-way match", owner: "Automation", status: "blocked", timestamp: "2026-04-30 16:21", note: "Meal packs invoiced above receipted quantity." },
      { role: "Buyer review", owner: "Demo Buyer", status: "current", note: "Urgent review required before the due date because receipt evidence is short." },
      { role: "Finance approval", owner: "Demo Finance Approver", status: "waiting", note: "Blocked until receipt evidence is resolved." }
    ]
  },
  {
    id: "INV-9006",
    invoiceNumber: "DEMO-9006",
    supplierId: "SUP-100",
    supplierName: "Demo Office Supplies",
    purchaseOrderId: "PO-1042",
    goodsReceiptId: "GR-5009",
    receivedDate: "2026-04-15",
    dueDate: "2026-05-15",
    status: "exception",
    lines: [
      { sku: "PPR-A4", description: "A4 copier paper", quantity: 40, unitPrice: 6.5 },
      { sku: "TON-88", description: "Printer toner cartridge", quantity: 8, unitPrice: 84 },
      { sku: "DSK-MAT", description: "Desk mat", quantity: 12, unitPrice: 18 }
    ],
    approvalTimeline: [
      { role: "AP intake", owner: "Shared mailbox", status: "complete", timestamp: "2026-04-15 09:06", note: "Invoice captured with same supplier, PO and amount pattern as a recent invoice." },
      { role: "Duplicate risk check", owner: "Automation", status: "current", timestamp: "2026-04-15 09:07", note: "Duplicate-like invoice risk requires AP confirmation before approval." },
      { role: "AP review", owner: "Demo AP Reviewer", status: "waiting", note: "Confirm this is not a duplicate submission." },
      { role: "Finance approval", owner: "Demo Finance Approver", status: "waiting", note: "Waiting for duplicate risk review." }
    ]
  },
  {
    id: "INV-9007",
    invoiceNumber: "DEMO-9007",
    supplierId: "SUP-210",
    supplierName: "Demo Facilities Services",
    purchaseOrderId: "PO-1107",
    goodsReceiptId: "GR-5093",
    receivedDate: "2026-04-26",
    dueDate: "2026-05-12",
    status: "exception",
    lines: [
      { sku: "CLN-AH", description: "After-hours cleaning service", quantity: 6, unitPrice: 180 },
      { sku: "CARPET", description: "Carpet care service", quantity: 2, unitPrice: 260 }
    ],
    approvalTimeline: [
      { role: "AP intake", owner: "Shared mailbox", status: "complete", timestamp: "2026-04-26 11:15", note: "Facilities services invoice captured." },
      { role: "3-way match", owner: "Automation", status: "blocked", timestamp: "2026-04-26 11:16", note: "After-hours cleaning billed for more visits than receipted." },
      { role: "Facilities review", owner: "Demo Buyer", status: "current", note: "Confirm whether two additional visits were performed before approval." },
      { role: "Finance approval", owner: "Demo Finance Approver", status: "waiting", note: "Waiting for facilities service evidence." }
    ]
  },
  {
    id: "INV-9008",
    invoiceNumber: "DEMO-9008",
    supplierId: "SUP-620",
    supplierName: "Demo Software Services",
    purchaseOrderId: "PO-1114",
    goodsReceiptId: "GR-5108",
    receivedDate: "2026-03-11",
    dueDate: "2026-04-15",
    status: "approved",
    lines: [
      { sku: "SaaS-MONTH", description: "Monthly software subscription", quantity: 1, unitPrice: 1200 },
      { sku: "SUP-HRS", description: "Configuration support hours", quantity: 5, unitPrice: 150 }
    ],
    approvalTimeline: [
      { role: "AP intake", owner: "Shared mailbox", status: "complete", timestamp: "2026-03-11 10:22", note: "Historical invoice captured and supplier recognised." },
      { role: "3-way match", owner: "Automation", status: "complete", timestamp: "2026-03-11 10:23", note: "PO, receipt and invoice matched within tolerance." },
      { role: "Finance approval", owner: "Demo Finance Approver", status: "complete", timestamp: "2026-03-12 09:30", note: "Approved historical invoice retained for audit evidence." }
    ]
  },
  {
    id: "INV-9009",
    invoiceNumber: "DEMO-9009",
    supplierId: "SUP-420",
    supplierName: "Demo Logistics Partner",
    purchaseOrderId: "PO-1120",
    goodsReceiptId: "GR-5122",
    receivedDate: "2026-03-19",
    dueDate: "2026-04-18",
    status: "paid",
    lines: [
      { sku: "COURIER", description: "Courier run", quantity: 12, unitPrice: 45 },
      { sku: "STORAGE", description: "Short-term storage fee", quantity: 1, unitPrice: 300 }
    ],
    approvalTimeline: [
      { role: "AP intake", owner: "Shared mailbox", status: "complete", timestamp: "2026-03-19 08:35", note: "Historical invoice captured and linked to PO-1120." },
      { role: "3-way match", owner: "Automation", status: "complete", timestamp: "2026-03-19 08:36", note: "Clean match evidence recorded." },
      { role: "Finance approval", owner: "Demo Finance Approver", status: "complete", timestamp: "2026-03-20 14:05", note: "Approved for payment." },
      { role: "Payment run", owner: "Demo Finance Operations", status: "complete", timestamp: "2026-04-18 15:30", note: "Paid historical invoice retained in the demo audit trail." }
    ]
  },
  {
    id: "INV-9010",
    invoiceNumber: "DEMO-9010",
    supplierId: "SUP-730",
    supplierName: "Demo Maintenance Supplies",
    purchaseOrderId: "PO-1133",
    goodsReceiptId: "GR-5137",
    receivedDate: "2026-05-01",
    dueDate: "2026-05-31",
    status: "pending",
    lines: [
      { sku: "HVAC-FLT", description: "HVAC filter", quantity: 27, unitPrice: 29 },
      { sku: "FAST-KIT", description: "Fastener kit", quantity: 100, unitPrice: 0.8 }
    ],
    approvalTimeline: [
      { role: "AP intake", owner: "Shared mailbox", status: "complete", timestamp: "2026-05-01 12:04", note: "Invoice captured and linked to maintenance supplies PO." },
      { role: "3-way match", owner: "Automation", status: "current", timestamp: "2026-05-01 12:05", note: "Unit price variance detected on HVAC filters." },
      { role: "AP review", owner: "Demo AP Reviewer", status: "waiting", note: "Confirm whether price change is within agreed maintenance supply tolerance." },
      { role: "Finance approval", owner: "Demo Finance Approver", status: "waiting", note: "Waiting for AP variance rationale." }
    ]
  }
];
