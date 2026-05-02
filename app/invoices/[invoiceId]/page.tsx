import { notFound } from "next/navigation";
import { InvoiceDetail } from "@/components/InvoiceDetail";
import { goodsReceipts, invoices, purchaseOrders } from "@/lib/demoData";

type InvoicePageProps = {
  params: {
    invoiceId: string;
  };
};

export function generateStaticParams() {
  return invoices.map((invoice) => ({
    invoiceId: invoice.id
  }));
}

export default function InvoicePage({ params }: InvoicePageProps) {
  const invoice = invoices.find((item) => item.id === params.invoiceId);

  if (!invoice) {
    notFound();
  }

  const purchaseOrder = purchaseOrders.find((item) => item.id === invoice.purchaseOrderId);
  const goodsReceipt = goodsReceipts.find((item) => item.id === invoice.goodsReceiptId);

  if (!purchaseOrder || !goodsReceipt) {
    notFound();
  }

  return <InvoiceDetail invoice={invoice} purchaseOrder={purchaseOrder} goodsReceipt={goodsReceipt} />;
}
