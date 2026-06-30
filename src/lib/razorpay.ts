import Razorpay from "razorpay";

// Safely instantiate Razorpay. If keys are missing, we fall back to placeholders 
// and our sandbox simulator will handle verification.
export const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || "rzp_test_yourkeyhere",
  key_secret: process.env.RAZORPAY_KEY_SECRET || "your_key_secret_here",
});

export function formatCurrencyINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

// Generates sequential card numbers like ABF-10001, ABF-10002, etc.
export function generateCardNumber(count: number): string {
  const baseNumber = 10000;
  const nextNum = baseNumber + count + 1;
  return `ABF-${nextNum}`;
}
