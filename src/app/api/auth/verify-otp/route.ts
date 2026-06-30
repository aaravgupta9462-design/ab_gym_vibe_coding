import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { phone, otp } = await req.json();

    if (!phone || !otp) {
      return NextResponse.json(
        { error: "Phone number and OTP are required." },
        { status: 400 }
      );
    }

    const cleanPhone = phone.replace(/[\s\-]/g, "").replace(/^\+91/, "");

    // Find the most recent unexpired, unverified OTP for this phone
    const otpRecord = await db.otpToken.findFirst({
      where: {
        phone: cleanPhone,
        verified: false,
        expiresAt: { gte: new Date() },
      },
      orderBy: { createdAt: "desc" },
    });

    if (!otpRecord) {
      return NextResponse.json(
        { error: "OTP has expired or is invalid. Please request a new one." },
        { status: 400 }
      );
    }

    if (otpRecord.otp !== otp) {
      return NextResponse.json(
        { error: "Incorrect OTP. Please check and try again." },
        { status: 400 }
      );
    }

    // Mark OTP as verified
    await db.otpToken.update({
      where: { id: otpRecord.id },
      data: { verified: true },
    });

    // Return the token ID as resetToken for the next step
    return NextResponse.json({
      success: true,
      message: "OTP verified successfully!",
      resetToken: otpRecord.id,
    });
  } catch (error) {
    console.error("Verify OTP error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
