"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (!email || !password) {
      setError("Please fill in all fields.");
      setLoading(false);
      return;
    }

    try {
      const res = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (res?.error) {
        // If error details are vague, map them or display direct
        setError(res.error || "Authentication failed. Please verify your email and password.");
      } else {
        router.refresh();
        router.push("/dashboard");
      }
    } catch (err) {
      console.error("Login client error:", err);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card card-glass animate-fade-in" style={{ padding: "2.5rem" }}>
      <h2 style={{ marginBottom: "0.5rem" }} className="text-gradient">Welcome Back</h2>
      <p className="text-muted" style={{ marginBottom: "2rem", fontSize: "0.95rem" }}>
        Enter your credentials to access your fitness dashboard.
      </p>

      {error && (
        <div style={{
          backgroundColor: "rgba(239, 68, 68, 0.1)",
          border: "1px solid var(--error)",
          borderRadius: "var(--radius-sm)",
          padding: "0.75rem 1rem",
          color: "var(--error)",
          fontSize: "0.9rem",
          marginBottom: "1.5rem"
        }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            className="form-input"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            className="form-input"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading}
          />
          <div style={{ textAlign: "right", marginTop: "0.25rem" }}>
            <Link
              href="/forgot-password"
              style={{
                color: "var(--primary)",
                fontSize: "0.85rem",
                fontWeight: 500,
                transition: "opacity var(--transition-fast)",
              }}
              onMouseOver={(e) => (e.currentTarget.style.opacity = "0.8")}
              onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Forgot Password?
            </Link>
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          style={{ width: "100%", marginBottom: "1.5rem" }}
          disabled={loading}
        >
          {loading ? "Signing In..." : "Sign In"}
        </button>
      </form>

      <p className="text-center text-muted" style={{ fontSize: "0.9rem" }}>
        Don't have an account?{" "}
        <Link href="/register" style={{ color: "var(--primary)", fontWeight: 600 }}>
          Create one now
        </Link>
      </p>
    </div>
  );
}
