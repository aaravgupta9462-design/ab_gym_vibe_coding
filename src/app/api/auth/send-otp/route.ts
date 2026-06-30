import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { phone } = await req.json();

    if (!phone || phone.length < 10) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit mobile number." },
        { status: 400 }
      );
    }

    // Clean phone number (remove spaces, dashes, country code prefix)
    const cleanPhone = phone.replace(/[\s\-]/g, "").replace(/^\+91/, "");

    // Check if user with this phone number exists
    const user = await db.user.findFirst({
      where: { phone: cleanPhone },
    });

    if (!user) {
      return NextResponse.json(
        { error: "No account found with this mobile number." },
        { status: 404 }
      );
    }

    // Generate a random 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Delete any existing OTPs for this phone (cleanup)
    await db.otpToken.deleteMany({
      where: { phone: cleanPhone },
    });

    // Store OTP with 5-minute expiry
    await db.otpToken.create({
      data: {
        phone: cleanPhone,
        otp,
        expiresAt: new Date(Date.now() + 5 * 60 * 1000), // 5 minutes
      },
    });

    // SANDBOX MODE: Return OTP in response for local testing
    // In production, you would integrate Twilio / MSG91 / AWS SNS here
    // and NOT return the OTP in the response.
    return NextResponse.json({
      success: true,
      message: "OTP sent successfully!",
      sandbox: true,
      otp, // Only in sandbox mode — remove this in production
      phone: cleanPhone,
    });
  } catch (error) {
    console.error("Send OTP error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
