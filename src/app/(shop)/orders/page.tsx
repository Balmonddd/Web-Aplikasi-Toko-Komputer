export const dynamic = "force-dynamic";
export const revalidate = 0;

import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";
import { formatPrice, formatDate } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Package, ExternalLink, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

async function getOrders(userId: string) {
  return await prisma.order.findMany({
    where: { userId },
    include: {
      items: {
        include: {
          product: {
            select: { name: true, slug: true, images: true }
          }
        }
      }
    },
    orderBy: { createdAt: "desc" }
  });
}

export default async function OrdersPage() {
  const session = await auth();
  
  if (!session?.user) {
    redirect("/login?callbackUrl=/orders");
  }

  const orders = await getOrders(session.user.id);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 md:py-16">
      <h1 className="text-3xl font-display font-bold mb-8">My Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center py-20 bg-card rounded-2xl border border-border">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
            <Package className="h-8 w-8 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-semibold mb-2">No orders yet</h2>
          <p className="text-muted-foreground mb-6">You haven&apos;t placed any orders. Start exploring our products!</p>
          <Button asChild>
            <Link href="/products">Browse Products</Link>
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          {orders.map((order: any) => (
            <div key={order.id} className="rounded-2xl border border-border bg-card overflow-hidden">
              {/* Order Header */}
              <div className="border-b border-border bg-muted/30 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-x-8 gap-y-2">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Order Placed</p>
                    <p className="text-sm font-medium">{formatDate(order.createdAt)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Total</p>
                    <p className="text-sm font-medium">{formatPrice(order.total)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Order #</p>
                    <p className="text-sm font-medium">{order.orderNumber}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Badge 
                    variant={order.status === "DELIVERED" ? "success" : order.status === "PAID" ? "default" : order.status === "CANCELLED" ? "destructive" : "warning"}
                  >
                    {order.status === "PENDING" ? "Dalam Proses" : 
                     order.status === "PAID" ? "Lunas" :
                     order.status === "SHIPPED" ? "Dikirim" :
                     order.status === "DELIVERED" ? "Selesai" :
                     order.status === "CANCELLED" ? "Dibatalkan" : order.status}
                  </Badge>
                  {order.status === "PENDING" && order.paymentUrl && (
                    <Button size="sm" asChild>
                      <a href={order.paymentUrl} target="_blank" rel="noopener noreferrer">
                        Pay Now <ExternalLink className="h-3 w-3 ml-1.5" />
                      </a>
                    </Button>
                  )}
                </div>
              </div>

              {/* Order Items */}
              <div className="p-6">
                <div className="space-y-6">
                  {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                  {order.items.map((item: any) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-muted border border-border">
                        {item.product.images[0] ? (
                          <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" />
                        ) : (
                          <Package className="h-6 w-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-muted-foreground" />
                        )}
                      </div>
                      <div className="flex flex-1 flex-col sm:flex-row sm:justify-between gap-2">
                        <div>
                          <Link href={`/products/${item.product.slug}`} className="font-semibold text-lg hover:text-primary transition-colors line-clamp-1">
                            {item.product.name}
                          </Link>
                          <p className="text-sm text-muted-foreground mt-1">Quantity: {item.quantity}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-primary">{formatPrice(item.price)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Footer */}
              <div className="border-t border-border/50 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-muted/10">
                <div className="text-sm">
                  <p className="text-muted-foreground"><span className="text-foreground font-medium">Shipped to:</span> {order.shippingName}</p>
                  <p className="text-muted-foreground mt-0.5">{order.shippingAddress}, {order.shippingCity} {order.shippingPostal}</p>
                </div>
                {order.status === "DELIVERED" && (
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/products`} className="gap-2">
                      <RefreshCw className="h-3 w-3" /> Buy Again
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
