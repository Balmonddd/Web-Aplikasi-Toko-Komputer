import { NextResponse } from "next/server";
import crypto from "crypto";
import prisma from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Verify signature key to ensure request is from Midtrans
    const serverKey = process.env.MIDTRANS_SERVER_KEY || "";
    const payloadBuffer = `${body.order_id}${body.status_code}${body.gross_amount}${serverKey}`;
    const hash = crypto.createHash("sha512").update(payloadBuffer).digest("hex");

    if (hash !== body.signature_key) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 403 });
    }

    const transactionStatus = body.transaction_status;
    const fraudStatus = body.fraud_status;
    const orderId = body.order_id; // Note: our db order.id is used as Midtrans order_id

    let newStatus: "PENDING" | "PAID" | "CANCELLED" = "PENDING";

    if (transactionStatus === "capture") {
      // For credit card transaction
      if (fraudStatus === "challenge") {
        newStatus = "PENDING";
      } else if (fraudStatus === "accept") {
        newStatus = "PAID";
      }
    } else if (transactionStatus === "settlement") {
      // For non credit card transaction
      newStatus = "PAID";
    } else if (transactionStatus === "cancel" || transactionStatus === "deny" || transactionStatus === "expire") {
      newStatus = "CANCELLED";
    } else if (transactionStatus === "pending") {
      newStatus = "PENDING";
    }

    // Update order status in DB
    if (newStatus !== "PENDING") {
      const order = await prisma.order.findUnique({
        where: { id: orderId },
        include: { items: true },
      });

      if (!order) {
        return NextResponse.json({ error: "Order not found" }, { status: 404 });
      }

      await prisma.order.update({
        where: { id: orderId },
        data: { 
          status: newStatus,
          paymentMethod: body.payment_type,
          paymentId: body.transaction_id,
          paidAt: newStatus === "PAID" ? new Date() : null
        }
      });

      // If cancelled, return stock
      if (newStatus === "CANCELLED" && order.status !== "CANCELLED") {
        await prisma.$transaction(
          order.items.map((item) => 
            prisma.product.update({
              where: { id: item.productId },
              data: { stock: { increment: item.quantity } }
            })
          )
        );
      }
    }

    return NextResponse.json({ message: "OK" });
  } catch (error) {
    console.error("Midtrans Notification Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
