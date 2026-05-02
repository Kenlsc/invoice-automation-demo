import { Dashboard } from "@/components/Dashboard";
import { goodsReceipts, invoices, purchaseOrders } from "@/lib/demoData";

export default function HomePage() {
  return <Dashboard invoices={invoices} purchaseOrders={purchaseOrders} goodsReceipts={goodsReceipts} />;
}
