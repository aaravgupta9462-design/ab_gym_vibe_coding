import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import crypto from "crypto";
import { generateCardNumber } from "@/lib/razorpay";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { razorpayOrderId, razorpayPaymentId, razorpaySignature, planId } = await req.json();

    if (!razorpayOrderId || !planId) {
      return NextResponse.json({ error: "Order ID and Plan ID are required" }, { status: 400 });
    }

    const isMock = razorpayOrderId.startsWith("order_mock_");
    let isValid = false;

    if (isMock) {
      isValid = razorpaySignature === "mock_signature";
    } else {
      const secret = process.env.RAZORPAY_KEY_SECRET;
      if (secret) {
        const body = razorpayOrderId + "|" + razorpayPaymentId;
        const expectedSignature = crypto
          .createHmac("sha256", secret)
          .update(body.toString())
          .digest("hex");
        isValid = expectedSignature === razorpaySignature;
      }
    }

    if (!isValid) {
      // Update payment status to FAILED in the database
      await db.payment.updateMany({
        where: { razorpayOrderId },
        data: { status: "FAILED" },
      });
      return NextResponse.json({ error: "Payment verification failed" }, { status: 400 });
    }

    // Retrieve plan details to compute membership duration
    const plan = await db.plan.findUnique({
      where: { id: planId },
    });

    if (!plan) {
      return NextResponse.json({ error: "Plan not found" }, { status: 404 });
    }

    // Find the corresponding pending payment
    const payment = await db.payment.findFirst({
      where: { razorpayOrderId, userId: session.user.id },
    });

    if (!payment) {
      return NextResponse.json({ error: "Transaction record not found" }, { status: 404 });
    }

    // Count existing memberships to generate sequential card number
    const count = await db.membership.count();
    const cardNumber = generateCardNumber(count);

    // Calculate dates
    const startDate = new Date();
    const endDate = new Date();
    endDate.setMonth(startDate.getMonth() + plan.duration);

    // Create the Membership record
    const membership = await db.membership.create({
      data: {
        userId: session.user.id,
        planId: plan.id,
        status: "ACTIVE",
        cardNumber,
        startDate,
        endDate,
        autoRenew: true,
      },
    });

    // Update the payment record to successful and associate it with the membership
    await db.payment.update({
      where: { id: payment.id },
      data: {
        status: "SUCCESS",
        razorpayPaymentId,
        razorpaySignature,
        membershipId: membership.id,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Payment verified successfully. Membership is active.",
      cardNumber,
      membershipId: membership.id,
    });
  } catch (error) {
    console.error("Payment verification API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
