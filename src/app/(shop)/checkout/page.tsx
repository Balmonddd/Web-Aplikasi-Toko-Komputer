"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Script from "next/script";
import { useCartStore } from "@/store/cart-store";
import { AddressInput } from "@/lib/validations";
import AddressForm from "@/components/checkout/AddressForm";
import { formatPrice } from "@/lib/utils";
import { ShoppingBag, ChevronRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getTotal, clearCart } = useCartStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [orderId, setOrderId] = useState<string | null>(null);

  const total = getTotal();

  useEffect(() => {
    // Redirect if cart is empty and not on success screen
    if (items.length === 0 && !paymentSuccess) {
      router.push("/cart");
    }
  }, [items.length, router, paymentSuccess]);

  const onSubmit = async (data: AddressInput) => {
    setIsSubmitting(true);
    try {
      // 1. Create order and get token
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map(item => ({ id: item.id, quantity: item.quantity, price: item.price, name: item.name })),
          address: data,
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        if (res.status === 401 || result.error === "Unauthorized") {
          router.push("/login?callbackUrl=/checkout");
          return;
        }
        throw new Error(result.error || "Failed to create order");
      }

      // 2. Trigger Midtrans Snap popup
      if (result.token === "dummy-token-for-testing") {
        // Bypass Midtrans for local testing without API keys
        setOrderId(result.orderId);
        setPaymentSuccess(true);
        clearCart();
        return;
      }

      // @ts-expect-error Midtrans global object lacks typings
      if (window.snap) {
        // @ts-expect-error Midtrans global object lacks typings
        window.snap.pay(result.token, {
          onSuccess: function () {
            setOrderId(result.orderId);
            setPaymentSuccess(true);
            clearCart();
          },
          onPending: function () {
            setOrderId(result.orderId);
            setPaymentSuccess(true);
            clearCart();
            // Could redirect to pending orders page
          },
          onError: function () {
            alert("Payment failed. Please try again.");
            setIsSubmitting(false);
          },
          onClose: function () {
            setIsSubmitting(false);
            // User closed popup, redirect to orders page to retry payment with hard navigation
            window.location.href = `/orders`;
          }
        });
      }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      alert(error.message);
      setIsSubmitting(false);
    }
  };

  if (paymentSuccess) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <div className="flex justify-center mb-6">
          <div className="h-24 w-24 rounded-full bg-emerald-500/10 flex items-center justify-center">
            <CheckCircle2 className="h-12 w-12 text-emerald-500" />
          </div>
        </div>
        <h1 className="text-3xl font-bold mb-4 font-display">Order Successful!</h1>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          Thank you for shopping with WiLL Tech. Your order has been placed and is currently being processed.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg">
            <a href="/orders">View My Orders</a>
          </Button>
          <Button variant="outline" asChild size="lg">
            <Link href="/products">Continue Shopping</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (items.length === 0) return null;

  return (
    <>
      {/* Midtrans Snap script */}
      <Script
        src={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY?.startsWith("SB-Mid-client") 
          ? "https://app.sandbox.midtrans.com/snap/snap.js"
          : "https://app.midtrans.com/snap/snap.js"
        }
        data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY}
        strategy="lazyOnload"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link href="/cart" className="hover:text-foreground">Cart</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-foreground font-medium">Checkout</span>
        </div>

        <h1 className="text-3xl font-display font-bold mb-8">Checkout</h1>

        <div className="grid lg:grid-cols-12 gap-10">
          
          {/* Left: Address Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <h2 className="text-xl font-bold mb-6">Shipping Information</h2>
              <AddressForm onSubmit={onSubmit} isSubmitting={isSubmitting} />
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md bg-muted border border-border">
                      {item.image ? (
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      ) : (
                        <ShoppingBag className="h-4 w-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-muted-foreground" />
                      )}
                      <div className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center border-2 border-card">
                        {item.quantity}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-center">
                      <p className="text-sm font-medium line-clamp-2 leading-snug">{item.name}</p>
                      <p className="text-sm font-bold text-primary mt-1">{formatPrice(item.price)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-sm mb-6 pb-6 border-y border-border/50 py-6">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-semibold">{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-emerald-500 font-medium">Free</span>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-lg font-bold">Total</span>
                <span className="text-2xl font-bold text-primary">{formatPrice(total)}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
