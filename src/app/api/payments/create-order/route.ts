import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { razorpay } from "@/lib/razorpay";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { planId } = await req.json();
    if (!planId) {
      return NextResponse.json({ error: "Plan ID is required" }, { status: 400 });
    }

    const plan = await db.plan.findUnique({
      where: { id: planId },
    });

    if (!plan) {
      return NextResponse.json({ error: "Plan not found" }, { status: 404 });
    }

    const isMock =
      !process.env.RAZORPAY_KEY_ID ||
      process.env.RAZORPAY_KEY_ID === "rzp_test_yourkeyhere" ||
      !process.env.RAZORPAY_KEY_SECRET ||
      process.env.RAZORPAY_KEY_SECRET === "your_key_secret_here";

    let orderId = `order_mock_${Math.random().toString(36).substring(2, 15)}`;

    if (!isMock) {
      try {
        const order = await razorpay.orders.create({
          amount: Math.round(plan.price * 100), // Razorpay accepts in paise
          currency: "INR",
          receipt: `rcpt_${Math.random().toString(36).substring(2, 8)}`,
        });
        orderId = order.id;
      } catch (err) {
        console.error("Razorpay order creation failed, using mock sandbox order:", err);
      }
    }

    // Insert pending payment record
    await db.payment.create({
      data: {
        userId: session.user.id,
        amount: plan.price,
        currency: "INR",
        status: "PENDING",
        razorpayOrderId: orderId,
        description: `Purchase of ${plan.name}`,
      },
    });

    return NextResponse.json({
      success: true,
      orderId,
      amount: plan.price,
      currency: "INR",
      isMock,
      planName: plan.name,
      planId: plan.id,
    });
  } catch (error) {
    console.error("Create order API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
