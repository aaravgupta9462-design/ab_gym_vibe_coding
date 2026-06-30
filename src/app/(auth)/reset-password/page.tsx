"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Lock, Eye, EyeOff, CheckCircle, ArrowLeft } from "lucide-react";

function ResetPasswordForm() {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const resetToken = searchParams.get("token");

  const passwordChecks = [
    { label: "At least 6 characters", valid: newPassword.length >= 6 },
    { label: "Contains a number", valid: /\d/.test(newPassword) },
    { label: "Passwords match", valid: newPassword.length > 0 && newPassword === confirmPassword },
  ];

  const allValid = passwordChecks.every((c) => c.valid);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (!resetToken) {
      setError("Invalid reset session. Please start the forgot password process again.");
      setLoading(false);
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      setLoading(false);
      return;
    }

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters long.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resetToken, newPassword }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Password reset failed.");
      } else {
        setSuccess(true);
        setTimeout(() => {
          router.push("/login");
        }, 3000);
      }
    } catch {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="card card-glass animate-fade-in" style={{ padding: "2.5rem", textAlign: "center" }}>
        <div style={{
          width: "72px", height: "72px",
          borderRadius: "50%",
          background: "rgba(16, 185, 129, 0.15)",
          border: "2px solid var(--primary)",
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 1.5rem",
          animation: "fadeIn 0.4s ease forwards",
        }}>
          <CheckCircle size={36} style={{ color: "var(--primary)" }} />
        </div>
        <h2 className="text-gradient" style={{ fontSize: "1.5rem", marginBottom: "0.75rem" }}>
          Password Reset Successful!
        </h2>
        <p className="text-muted" style={{ fontSize: "0.95rem", marginBottom: "1.5rem" }}>
          Your password has been updated. Redirecting you to login...
        </p>
        <div style={{
          width: "100%", height: "4px",
          borderRadius: "var(--radius-full)",
          background: "var(--bg-tertiary)",
          overflow: "hidden",
        }}>
          <div style={{
            width: "100%", height: "100%",
            background: "var(--gradient-primary)",
            animation: "shrink 3s linear forwards",
          }} />
        </div>
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes shrink {
            from { width: 100%; }
            to { width: 0%; }
          }
        `}} />
        <Link
          href="/login"
          className="btn btn-primary"
          style={{ width: "100%", marginTop: "1.5rem" }}
        >
          Go to Login Now
        </Link>
      </div>
    );
  }

  return (
    <div className="card card-glass animate-fade-in" style={{ padding: "2.5rem" }}>
      {/* Back link */}
      <Link
        href="/forgot-password"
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
        <ArrowLeft size={16} /> Start Over
      </Link>

      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
        <div style={{
          width: "48px", height: "48px",
          borderRadius: "var(--radius-md)",
          background: "var(--gradient-glow)",
          border: "1px solid var(--border-glow)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Lock size={22} style={{ color: "var(--primary)" }} />
        </div>
        <div>
          <h2 className="text-gradient" style={{ fontSize: "1.4rem" }}>Set New Password</h2>
          <p className="text-muted" style={{ fontSize: "0.85rem" }}>
            Choose a strong password for your account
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
              background: "var(--gradient-primary)",
              color: "#000",
            }}>
              {i < 2 ? "✓" : (i + 1)}
            </div>
            <span style={{
              fontSize: "0.75rem", fontWeight: 500,
              color: "var(--text-primary)",
            }}>{label}</span>
            {i < 2 && (
              <div style={{
                flex: 1, height: "2px",
                background: "var(--primary)",
              }} />
            )}
          </div>
        ))}
      </div>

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

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="newPassword">New Password</label>
          <div style={{ position: "relative" }}>
            <input
              id="newPassword"
              type={showPassword ? "text" : "password"}
              className="form-input"
              placeholder="••••••••"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              disabled={loading}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute", right: "0.75rem", top: "50%", transform: "translateY(-50%)",
                background: "none", border: "none", cursor: "pointer",
                color: "var(--text-muted)", padding: "0.25rem",
              }}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="confirmPassword">Confirm Password</label>
          <div style={{ position: "relative" }}>
            <input
              id="confirmPassword"
              type={showConfirm ? "text" : "password"}
              className="form-input"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              disabled={loading}
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              style={{
                position: "absolute", right: "0.75rem", top: "50%", transform: "translateY(-50%)",
                background: "none", border: "none", cursor: "pointer",
                color: "var(--text-muted)", padding: "0.25rem",
              }}
            >
              {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Password strength checklist */}
        <div style={{ marginBottom: "1.5rem" }}>
          {passwordChecks.map((check) => (
            <div key={check.label} style={{
              display: "flex", alignItems: "center", gap: "0.5rem",
              fontSize: "0.8rem", marginBottom: "0.35rem",
              color: check.valid ? "var(--primary)" : "var(--text-muted)",
              transition: "color var(--transition-fast)",
            }}>
              <CheckCircle size={14} style={{
                opacity: check.valid ? 1 : 0.3,
                transition: "opacity var(--transition-fast)",
              }} />
              {check.label}
            </div>
          ))}
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          style={{ width: "100%", marginBottom: "1.5rem" }}
          disabled={loading || !allValid}
        >
          {loading ? "Resetting Password..." : "Reset Password"}
        </button>
      </form>

      <p className="text-center text-muted" style={{ fontSize: "0.9rem" }}>
        Remember your password?{" "}
        <Link href="/login" style={{ color: "var(--primary)", fontWeight: 600 }}>
          Sign In
        </Link>
      </p>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={
      <div className="card card-glass animate-fade-in" style={{ padding: "2.5rem", textAlign: "center" }}>
        <p className="text-muted">Loading...</p>
      </div>
    }>
      <ResetPasswordForm />
    </Suspense>
  );
}
