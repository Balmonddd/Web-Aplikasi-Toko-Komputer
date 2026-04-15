"use client";

import { useState } from "react";
import AdminSidebar from "@/components/layout/AdminSidebar";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SessionProvider } from "next-auth/react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <SessionProvider>
      <div className="flex min-h-screen bg-muted/20">
        <AdminSidebar />
        
        <div className="flex-1 flex flex-col min-w-0">
          {/* Mobile Header */}
          <header className="md:hidden flex items-center justify-between px-4 h-16 border-b border-border bg-card">
            <div className="font-display font-bold">
              WiLL <span className="text-primary font-normal">Admin</span>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </header>

          {/* Mobile Menu Overlay */}
          {mobileMenuOpen && (
            <div className="md:hidden fixed inset-0 z-50 bg-background/80 backdrop-blur-sm top-16 border-t border-border">
              <div className="p-4 bg-card h-full flex flex-col items-start gap-4">
                 {/* Re-using simple links for mobile here instead of re-rending sidebar for simplicity */}
                 <a href="/admin" className="text-lg font-medium">Dashboard</a>
                 <a href="/admin/products" className="text-lg font-medium">Products</a>
                 <a href="/admin/orders" className="text-lg font-medium">Orders</a>
                 <a href="/admin/customers" className="text-lg font-medium">Customers</a>
                 <div className="mt-auto pb-8 w-full">
                   <Button variant="outline" className="w-full justify-start" asChild>
                     <a href="/">Back to Store</a>
                   </Button>
                 </div>
              </div>
            </div>
          )}

          <main className="flex-1 p-4 md:p-8 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </SessionProvider>
  );
}
