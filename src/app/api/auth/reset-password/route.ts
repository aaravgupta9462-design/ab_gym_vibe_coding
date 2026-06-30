import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const { resetToken, newPassword } = await req.json();

    if (!resetToken || !newPassword) {
      return NextResponse.json(
        { error: "Reset token and new password are required." },
        { status: 400 }
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters long." },
        { status: 400 }
      );
    }

    // Find the verified OTP record
    const otpRecord = await db.otpToken.findUnique({
      where: { id: resetToken },
    });

    if (!otpRecord || !otpRecord.verified) {
      return NextResponse.json(
        { error: "Invalid or expired reset session. Please start over." },
        { status: 400 }
      );
    }

    // Find the user by the phone number stored in the OTP record
    const user = await db.user.findFirst({
      where: { phone: otpRecord.phone },
    });

    if (!user) {
      return NextResponse.json(
        { error: "User account not found." },
        { status: 404 }
      );
    }

    // Hash the new password and update
    const hashedPassword = await bcrypt.hash(newPassword, 12);

    await db.user.update({
      where: { id: user.id },
      data: { password: hashedPassword },
    });

    // Cleanup: Delete all OTP tokens for this phone number
    await db.otpToken.deleteMany({
      where: { phone: otpRecord.phone },
    });

    return NextResponse.json({
      success: true,
      message: "Password reset successfully! You can now log in with your new password.",
    });
  } catch (error) {
    console.error("Reset password error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
