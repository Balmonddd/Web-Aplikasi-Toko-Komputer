import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { addressSchema } from "@/lib/validations";
import { generateOrderNumber } from "@/lib/utils";
import { snap } from "@/lib/midtrans";

export async function POST(req: Request) {
  try {
    const session = await auth();
    
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const body = await req.json();
    
    const { items, address } = body;

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    // Validate address
    const validatedAddress = addressSchema.parse(address);

    // Verify products and calculate total on server side
    let subtotal = 0;
    const orderItemsData: { productId: string; quantity: number; price: number }[] = [];

    for (const item of items) {
      const product = await prisma.product.findUnique({
        where: { id: item.id }
      });

      if (!product || !product.isActive || product.stock < item.quantity) {
        return NextResponse.json(
          { error: `Product ${item.name} is unavailable or out of stock` },
          { status: 400 }
        );
      }

      subtotal += product.price * item.quantity;
      orderItemsData.push({
        productId: product.id,
        quantity: item.quantity,
        price: product.price // Lock the price at time of order
      });
    }

    const shippingCost = 0; // Free shipping for now
    const total = subtotal + shippingCost;
    const orderNumber = generateOrderNumber();

    // Create order and order items in a transaction
    const order = await prisma.$transaction(async (tx) => {
      const newOrder = await tx.order.create({
        data: {
          orderNumber,
          userId,
          subtotal,
          shippingCost,
          total,
          status: "PENDING",
          ...validatedAddress,
          items: {
            create: orderItemsData
          }
        }
      });

      // Update product stock
      for (const item of orderItemsData) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } }
        });
      }

      return newOrder;
    });

    // Create Midtrans transaction if keys are available
    if (!process.env.MIDTRANS_SERVER_KEY) {
      console.warn("Midtrans keys not found, creating offline/dummy order for testing");
      return NextResponse.json({ 
        orderId: order.id,
        orderNumber: order.orderNumber,
        token: "dummy-token-for-testing",
        redirectUrl: ""
      }, { status: 201 });
    }

    const parameter = {
      transaction_details: {
        order_id: order.id,
        gross_amount: Math.round(order.total)
      },
      customer_details: {
        first_name: validatedAddress.shippingName,
        email: session.user.email,
        phone: validatedAddress.shippingPhone,
        shipping_address: {
          first_name: validatedAddress.shippingName,
          phone: validatedAddress.shippingPhone,
          address: validatedAddress.shippingAddress,
          city: validatedAddress.shippingCity,
          postal_code: validatedAddress.shippingPostal,
          country_code: "IDN"
        }
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      item_details: items.map((item: any) => ({
        id: item.id,
        price: Math.round(item.price),
        quantity: item.quantity,
        name: item.name.substring(0, 50)
      }))
    };

    try {
      const transaction = await snap.createTransaction(parameter);
      
      // Update order with payment URL
      await prisma.order.update({
        where: { id: order.id },
        data: { paymentUrl: transaction.redirect_url }
      });

      return NextResponse.json({ 
        orderId: order.id,
        orderNumber: order.orderNumber,
        token: transaction.token,
        redirectUrl: transaction.redirect_url
      }, { status: 201 });
      
    } catch (midtransError) {
      console.error("Midtrans Error:", midtransError);
      return NextResponse.json(
        { error: "Failed to initialize payment gateway" },
        { status: 500 }
      );
    }

  } catch (error) {
    console.error("Order API Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
