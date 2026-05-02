import type { GoodsReceipt, Invoice, PurchaseOrder } from "./types";

export const purchaseOrders: PurchaseOrder[] = [
  {
    id: "PO-1042",
    supplierId: "SUP-100",
    supplierName: "Northstar Office Supplies",
    department: "Operations",
    buyer: "Mina Patel",
    lines: [
      { sku: "PPR-A4", description: "A4 copier paper", quantity: 40, unitPrice: 6.5 },
      { sku: "TON-88", description: "Printer toner cartridge", quantity: 8, unitPrice: 84 },
      { sku: "DSK-MAT", description: "Desk mat", quantity: 12, unitPrice: 18 }
    ]
  },
  {
    id: "PO-1051",
    supplierId: "SUP-210",
    supplierName: "Metro Facilities Group",
    department: "Facilities",
    buyer: "Jordan Li",
    lines: [
      { sku: "CLN-WK", description: "Weekly cleaning service", quantity: 4, unitPrice: 620 },
      { sku: "SAN-KIT", description: "Sanitisation supply kit", quantity: 10, unitPrice: 32 }
    ]
  },
  {
    id: "PO-1064",
    supplierId: "SUP-330",
    supplierName: "BrightByte IT",
    department: "Information Services",
    buyer: "Ava Nguyen",
    lines: [
      { sku: "USB-C-DK", description: "USB-C docking station", quantity: 15, unitPrice: 148 },
      { sku: "HDMI-2M", description: "HDMI cable 2m", quantity: 20, unitPrice: 14 }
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
  }
];

export const invoices: Invoice[] = [
  {
    id: "INV-9001",
    invoiceNumber: "NS-77821",
    supplierId: "SUP-100",
    supplierName: "Northstar Office Supplies",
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
      { role: "Finance approval", owner: "Priya Shah", status: "complete", timestamp: "2026-04-14 11:40", note: "Approved for scheduled payment." }
    ]
  },
  {
    id: "INV-9002",
    invoiceNumber: "MFG-4410",
    supplierId: "SUP-210",
    supplierName: "Metro Facilities Group",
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
      { role: "Buyer review", owner: "Jordan Li", status: "current", note: "Confirm whether two extra kits were delivered after receipt posting." },
      { role: "Finance approval", owner: "Priya Shah", status: "waiting", note: "Waiting for buyer resolution." }
    ]
  },
  {
    id: "INV-9003",
    invoiceNumber: "BB-2026-118",
    supplierId: "SUP-330",
    supplierName: "BrightByte IT",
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
      { role: "Cost centre owner", owner: "Ava Nguyen", status: "waiting", note: "Awaiting tolerance review." },
      { role: "Finance approval", owner: "Priya Shah", status: "waiting", note: "Waiting for cost centre owner approval." }
    ]
  }
];
