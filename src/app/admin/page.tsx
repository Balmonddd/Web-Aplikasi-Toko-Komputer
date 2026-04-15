import prisma from "@/lib/prisma";
import StatsCards from "@/components/admin/StatsCards";
import RevenueChart from "@/components/admin/RevenueChart";
import { formatPrice, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

async function getDashboardData() {
  const [
    totalOrders,
    totalProducts,
    totalCustomers,
    allOrders,
    recentOrders
  ] = await Promise.all([
    prisma.order.count(),
    prisma.product.count(),
    prisma.user.count({ where: { role: "CUSTOMER" } }),
    prisma.order.findMany({ select: { total: true, createdAt: true, status: true } }),
    prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { user: { select: { name: true, email: true } } }
    })
  ]);

  const totalRevenue = allOrders
    .filter(o => o.status !== "CANCELLED")
    .reduce((sum, order) => sum + order.total, 0);

  // Group revenue by month for chart (last 6 months)
  const monthlyRevenue = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    const month = d.toLocaleString('en-US', { month: 'short' });
    
    // Simplistic monthly revenue calc for demo
    const rx = allOrders.reduce((sum, order) => {
      if (order.status !== "CANCELLED" && new Date(order.createdAt).getMonth() === d.getMonth()) {
        return sum + order.total;
      }
      return sum;
    }, 0);

    monthlyRevenue.push({ month, revenue: rx });
  }

  return {
    totalRevenue,
    totalOrders,
    totalProducts,
    totalCustomers,
    recentOrders,
    monthlyRevenue
  };
}

export default async function AdminDashboardPage() {
  const data = await getDashboardData();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back. Here&apos;s what&apos;s happening with your store.</p>
        </div>
      </div>

      <StatsCards stats={data} />

      <div className="grid lg:grid-cols-3 gap-6 mt-8">
        <div className="lg:col-span-2">
          <RevenueChart data={data.monthlyRevenue} />
        </div>
        
        <div className="rounded-2xl border border-border bg-card overflow-hidden flex flex-col h-full">
          <div className="p-6 border-b border-border flex items-center justify-between">
            <h3 className="text-lg font-bold">Recent Orders</h3>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin/orders" className="gap-1 px-0 text-muted-foreground hover:text-foreground">
                View All <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          
          <div className="divide-y divide-border flex-1 overflow-y-auto">
            {data.recentOrders.length === 0 ? (
              <div className="p-6 text-center text-muted-foreground text-sm">
                No recent orders found.
              </div>
            ) : (
              data.recentOrders.map((order) => (
                <div key={order.id} className="p-4 hover:bg-muted/50 transition-colors">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold">{order.user.name || "Guest"}</span>
                    <span className="font-bold text-primary">{formatPrice(order.total)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{formatDate(order.createdAt)}</span>
                    <Badge 
                      variant={order.status === "DELIVERED" ? "success" : order.status === "PAID" ? "default" : order.status === "CANCELLED" ? "destructive" : "warning"}
                      className="text-[10px] px-1.5 py-0"
                    >
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
