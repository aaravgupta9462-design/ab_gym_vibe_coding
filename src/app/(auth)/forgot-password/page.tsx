"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Phone, Shield, ArrowLeft } from "lucide-react";

export default function ForgotPasswordPage() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [sandboxOtp, setSandboxOtp] = useState<string | null>(null);
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (!phone || phone.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to send OTP.");
      } else {
        // Show sandbox OTP simulator
        if (data.sandbox && data.otp) {
          setSandboxOtp(data.otp);
        }
        setStep("otp");
      }
    } catch {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (!otp || otp.length !== 6) {
      setError("Please enter the 6-digit OTP.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, otp }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "OTP verification failed.");
      } else {
        router.push(`/reset-password?token=${data.resetToken}`);
      }
    } catch {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card card-glass animate-fade-in" style={{ padding: "2.5rem" }}>
      {/* Back to Login link */}
      <Link
        href="/login"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.4rem",
          color: "var(--text-secondary)",
          fontSize: "0.85rem",
          marginBottom: "1.5rem",
          transition: "color var(--transition-fast)",
        }}
        onMouseOver={(e) => (e.currentTarget.style.color = "var(--primary)")}
        onMouseOut={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
      >
        <ArrowLeft size={16} /> Back to Login
      </Link>

      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
        <div style={{
          width: "48px", height: "48px",
          borderRadius: "var(--radius-md)",
          background: "var(--gradient-glow)",
          border: "1px solid var(--border-glow)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {step === "phone" ? (
            <Phone size={22} style={{ color: "var(--primary)" }} />
          ) : (
            <Shield size={22} style={{ color: "var(--primary)" }} />
          )}
        </div>
        <div>
          <h2 className="text-gradient" style={{ fontSize: "1.4rem" }}>
            {step === "phone" ? "Forgot Password?" : "Verify OTP"}
          </h2>
          <p className="text-muted" style={{ fontSize: "0.85rem" }}>
            {step === "phone"
              ? "Enter your registered mobile number"
              : `OTP sent to +91 ${phone}`}
          </p>
        </div>
      </div>

      {/* Step progress indicator */}
      <div style={{
        display: "flex", gap: "0.5rem", margin: "1.5rem 0",
        alignItems: "center",
      }}>
        {["Phone", "OTP", "Reset"].map((label, i) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: "0.5rem", flex: 1 }}>
            <div style={{
              width: "28px", height: "28px", borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "0.75rem", fontWeight: 700,
              background: i <= (step === "phone" ? 0 : 1)
                ? "var(--gradient-primary)"
                : "var(--bg-tertiary)",
              color: i <= (step === "phone" ? 0 : 1) ? "#000" : "var(--text-muted)",
              transition: "all var(--transition-normal)",
            }}>
              {i + 1}
            </div>
            <span style={{
              fontSize: "0.75rem", fontWeight: 500,
              color: i <= (step === "phone" ? 0 : 1) ? "var(--text-primary)" : "var(--text-muted)",
            }}>{label}</span>
            {i < 2 && (
              <div style={{
                flex: 1, height: "2px",
                background: i < (step === "phone" ? 0 : 1)
                  ? "var(--primary)"
                  : "var(--bg-tertiary)",
                transition: "background var(--transition-normal)",
              }} />
            )}
          </div>
        ))}
      </div>

      {/* Sandbox OTP Simulator Banner */}
      {sandboxOtp && step === "otp" && (
        <div style={{
          background: "linear-gradient(135deg, rgba(16, 185, 129, 0.12) 0%, rgba(6, 182, 212, 0.12) 100%)",
          border: "1px solid rgba(16, 185, 129, 0.3)",
          borderRadius: "var(--radius-md)",
          padding: "1rem 1.25rem",
          marginBottom: "1.5rem",
          animation: "fadeIn 0.3s ease forwards",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
            <div style={{
              fontSize: "0.65rem", fontWeight: 700,
              textTransform: "uppercase", letterSpacing: "0.1em",
              background: "var(--gradient-primary)",
              color: "#000", padding: "0.15rem 0.5rem",
              borderRadius: "var(--radius-full)",
            }}>
              Sandbox Simulator
            </div>
          </div>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.8rem", marginBottom: "0.5rem" }}>
            In production, this OTP would be sent via SMS to your phone.
            For testing, your OTP is:
          </p>
          <div style={{
            display: "flex", justifyContent: "center", gap: "0.5rem",
            padding: "0.75rem 0",
          }}>
            {sandboxOtp.split("").map((digit, i) => (
              <span key={i} style={{
                width: "40px", height: "48px",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "1.4rem", fontWeight: 800,
                fontFamily: "var(--font-display)",
                background: "var(--bg-primary)",
                border: "1px solid var(--primary)",
                borderRadius: "var(--radius-sm)",
                color: "var(--primary)",
                boxShadow: "0 0 10px rgba(16, 185, 129, 0.2)",
              }}>
                {digit}
              </span>
            ))}
          </div>
        </div>
      )}

      {error && (
        <div style={{
          backgroundColor: "rgba(239, 68, 68, 0.1)",
          border: "1px solid var(--error)",
          borderRadius: "var(--radius-sm)",
          padding: "0.75rem 1rem",
          color: "var(--error)",
          fontSize: "0.9rem",
          marginBottom: "1.5rem",
        }}>
          {error}
        </div>
      )}

      {/* Step 1: Phone Number Form */}
      {step === "phone" && (
        <form onSubmit={handleSendOtp}>
          <div className="form-group">
            <label className="form-label" htmlFor="phone">Mobile Number</label>
            <div style={{ position: "relative" }}>
              <span style={{
                position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)",
                color: "var(--text-muted)", fontSize: "0.95rem", fontWeight: 500,
              }}>+91</span>
              <input
                id="phone"
                type="tel"
                className="form-input"
                placeholder="9876543210"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                style={{ paddingLeft: "3.5rem" }}
                maxLength={10}
                required
                disabled={loading}
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: "100%", marginBottom: "1.5rem" }}
            disabled={loading || phone.length < 10}
          >
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>
        </form>
      )}

      {/* Step 2: OTP Verification Form */}
      {step === "otp" && (
        <form onSubmit={handleVerifyOtp}>
          <div className="form-group">
            <label className="form-label" htmlFor="otp">Enter 6-Digit OTP</label>
            <input
              id="otp"
              type="text"
              className="form-input"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
              maxLength={6}
              style={{
                textAlign: "center",
                fontSize: "1.5rem",
                fontWeight: 700,
                fontFamily: "var(--font-display)",
                letterSpacing: "0.5em",
              }}
              required
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: "100%", marginBottom: "1rem" }}
            disabled={loading || otp.length !== 6}
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            style={{ width: "100%", marginBottom: "1.5rem" }}
            onClick={() => {
              setStep("phone");
              setOtp("");
              setSandboxOtp(null);
              setError(null);
            }}
          >
            Change Number / Resend
          </button>
        </form>
      )}

      <p className="text-center text-muted" style={{ fontSize: "0.9rem" }}>
        Remember your password?{" "}
        <Link href="/login" style={{ color: "var(--primary)", fontWeight: 600 }}>
          Sign In
        </Link>
      </p>
    </div>
  );
}
