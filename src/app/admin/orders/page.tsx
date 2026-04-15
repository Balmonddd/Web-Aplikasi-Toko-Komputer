import prisma from "@/lib/prisma";
import { formatPrice, formatDate } from "@/lib/utils";
import { Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    include: {
      user: { select: { name: true, email: true } }
    },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">Orders</h1>
          <p className="text-muted-foreground mt-1">Manage and track customer orders</p>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="p-4 border-b border-border flex items-center gap-4 bg-muted/30">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search orders..." 
              className="w-full h-9 pl-9 pr-4 rounded-md border border-input bg-background/50 text-sm focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground uppercase text-xs">
              <tr>
                <th className="px-6 py-4 font-medium">Order ID</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Customer</th>
                <th className="px-6 py-4 font-medium">Total</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-muted-foreground">
                    No orders found.
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4 font-medium text-primary">{order.orderNumber}</td>
                    <td className="px-6 py-4 text-muted-foreground">{formatDate(order.createdAt)}</td>
                    <td className="px-6 py-4">
                      <div className="font-medium">{order.user.name || "Guest"}</div>
                      <div className="text-xs text-muted-foreground">{order.user.email}</div>
                    </td>
                    <td className="px-6 py-4 font-medium">{formatPrice(order.total)}</td>
                    <td className="px-6 py-4">
                      <Badge 
                        variant={order.status === "DELIVERED" ? "success" : order.status === "PAID" ? "default" : order.status === "CANCELLED" ? "destructive" : "warning"}
                      >
                        {order.status === "PENDING" ? "Dalam Proses" : 
                         order.status === "PAID" ? "Lunas" :
                         order.status === "SHIPPED" ? "Dikirim" :
                         order.status === "DELIVERED" ? "Selesai" :
                         order.status === "CANCELLED" ? "Dibatalkan" : order.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <select 
                        defaultValue={order.status}
                        className="bg-background border border-input text-xs rounded-md px-2 py-1 focus:outline-none focus:ring-1 focus:ring-primary"
                      >
                        <option value="PENDING">Dalam Proses</option>
                        <option value="PAID">Lunas</option>
                        <option value="SHIPPED">Dikirim</option>
                        <option value="DELIVERED">Selesai</option>
                        <option value="CANCELLED">Dibatalkan</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
