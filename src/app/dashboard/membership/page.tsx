import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import Link from "next/link";
import { ShieldAlert, Award, CheckCircle } from "lucide-react";
import "./membership.css";

export const revalidate = 0; // Fresh details on load

export default async function MembershipPage() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  if (!userId) {
    return null;
  }

  // Fetch membership & payments history
  const [membership, payments] = await Promise.all([
    db.membership.findFirst({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: { plan: true },
    }),
    db.payment.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const hasActiveMembership = membership && membership.status === "ACTIVE";

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="membership-container">
      {/* Header */}
      <div>
        <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem", fontWeight: 800 }}>Gym Membership</h1>
        <p className="text-muted">View your active membership details, digital entry card, and payment transactions ledger.</p>
      </div>

      {hasActiveMembership ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
          {/* Card Layout Grid */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "2.5rem", alignItems: "center" }}>
            
            {/* The Digital Card Column */}
            <div className="gym-card-wrapper">
              <div className={`digital-gym-card tier-${membership.plan.tier.toLowerCase()}`}>
                <div className="card-overlay" />
                
                {/* Logo and Chip */}
                <div className="card-header-block">
                  <div className="card-logo">AB FITNESS</div>
                  <div className="card-chip" />
                </div>

                {/* Card Number and QR Code */}
                <div className="card-middle-block">
                  <div className="card-number">{membership.cardNumber}</div>
                  
                  {/* Decorative QR Code SVG */}
                  <div className="card-qr">
                    <svg width="48" height="48" viewBox="0 0 29 29" fill="none" shapeRendering="crispEdges">
                      <path d="M0 0h7v7H0zM22 0h7v7h-7zM0 22h7v7H0zM2 2h3v3H2zM24 2h3v3h-3zM2 24h3v3H2z" fill="#000" />
                      <path d="M9 0h1v1H9zM12 0h1v1h-1zM15 0h2v1h-2zM19 0h1v1h-1zM9 2h2v1H9zM13 2h1v1h-1zM16 2h1v1h-1zM19 2h2v1h-2zM10 4h1v1h-1zM12 4h1v1h-1zM15 4h3v1h-3zM9 6h1v1H9zM11 6h2v1h-2zM15 6h1v1h-1zM17 6h2v1h-2zM0 9h2v1H0zM3 9h2v1H3zM6 9h1v1H6zM9 9h2v1H9zM13 9h1v1h-1zM16 9h3v1h-3zM20 9h1v1h-1zM23 9h2v1h-2zM27 9h2v1h-2zM1 11h1v1H1zM3 11h1v1H3zM6 11h2v1H6zM9 11h3v1h-3zM14 11h2v1h-2zM18 11h1v1h-1zM21 11h3v1h-3zM26 11h2v1h-2zM0 13h3v1H0zM4 13h1v1H4zM7 13h1v1H7zM9 13h1v1H9zM12 13h2v1h-2zM16 13h1v1h-1zM18 13h3v1h-3zM23 13h1v1h-1zM26 13h3v1h-3zM0 16h2v1H0zM4 16h1v1H4zM7 16h3v1H7zM12 16h1v1h-1zM15 16h2v1h-2zM19 16h1v1h-1zM22 16h2v1h-2zM26 16h1v1h-1zM1 18h1v1H1zM3 18h2v1H3zM7 18h1v1H7zM10 18h2v1h-2zM14 18h1v1h-1zM16 18h1v1h-1zM19 18h3v1h-3zM24 18h1v1h-1zM27 18h2v1h-2zM0 20h2v1H0zM3 20h1v1H3zM6 20h2v1H6zM9 20h1v1H9zM12 20h3v1h-3zM17 20h1v1h-1zM20 20h2v1h-2zM24 20h1v1h-1zM27 20h1v1h-1z" fill="#000" />
                    </svg>
                  </div>
                </div>

                {/* Details Footer */}
                <div className="card-footer-block">
                  <div className="card-holder">
                    <span className="card-label">Card Holder</span>
                    <span className="card-val">{session.user.name}</span>
                  </div>
                  <div style={{ display: "flex", gap: "1.5rem" }}>
                    <div>
                      <span className="card-label">Tier</span>
                      <span className="card-val" style={{ color: "var(--primary)" }}>{membership.plan.tier}</span>
                    </div>
                    <div>
                      <span className="card-label">Valid Thru</span>
                      <span className="card-val">{formatDate(membership.endDate)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Membership Details Column */}
            <div className="card card-glass" style={{ flex: 1, minWidth: "300px", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Award size={20} style={{ color: "var(--primary)" }} /> Membership Summary
              </h3>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem", fontSize: "0.95rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--border-color)", paddingBottom: "0.5rem" }}>
                  <span className="text-muted">Subscription Plan</span>
                  <span style={{ fontWeight: 600 }}>{membership.plan.name}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--border-color)", paddingBottom: "0.5rem" }}>
                  <span className="text-muted">Pricing Cycle</span>
                  <span style={{ fontWeight: 600 }}>₹{membership.plan.price} / month</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--border-color)", paddingBottom: "0.5rem" }}>
                  <span className="text-muted">Start Date</span>
                  <span style={{ fontWeight: 600 }}>{formatDate(membership.startDate)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: "0.5rem" }}>
                  <span className="text-muted">Expiration Date</span>
                  <span style={{ fontWeight: 600 }}>{formatDate(membership.endDate)}</span>
                </div>
              </div>

              <div style={{
                backgroundColor: "rgba(16, 185, 129, 0.05)",
                border: "1px solid rgba(16, 185, 129, 0.2)",
                borderRadius: "var(--radius-md)",
                padding: "1rem",
                fontSize: "0.85rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                color: "var(--primary)"
              }}>
                <CheckCircle size={16} />
                <span>Your membership is active. Scan your card at any hub entrance to check in.</span>
              </div>
            </div>

          </div>

          {/* Payment Transactions Ledger */}
          <div>
            <h3 style={{ fontSize: "1.3rem", marginBottom: "1rem", fontWeight: 700 }}>Payment Ledger</h3>
            <div className="payment-table-container">
              <table className="payment-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Order Receipt ID</th>
                    <th>Payment ID</th>
                    <th>Description</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map((pay) => (
                    <tr key={pay.id}>
                      <td style={{ color: "var(--text-secondary)" }}>{formatDate(pay.createdAt)}</td>
                      <td style={{ fontFamily: "monospace", fontSize: "0.85rem" }}>{pay.razorpayOrderId}</td>
                      <td style={{ fontFamily: "monospace", fontSize: "0.85rem" }}>{pay.razorpayPaymentId || "N/A"}</td>
                      <td>{pay.description || "Membership Subscription"}</td>
                      <td style={{ fontWeight: 600 }}>₹{pay.amount}</td>
                      <td>
                        <span className={`badge ${
                          pay.status === "SUCCESS" ? "badge-primary" : 
                          pay.status === "PENDING" ? "badge-accent" : "badge-outline"
                        }`} style={{ fontSize: "0.7rem", padding: "0.2rem 0.5rem" }}>
                          {pay.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {payments.length === 0 && (
                    <tr>
                      <td colSpan={6} className="text-center text-muted" style={{ padding: "2.5rem" }}>
                        No payment transactions records found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* No Membership State */
        <div className="card card-glass text-center animate-fade-in" style={{ padding: "4rem 2rem", maxWidth: "600px", margin: "2rem auto" }}>
          <ShieldAlert size={48} style={{ color: "var(--accent)", marginBottom: "1.5rem" }} />
          <h2 style={{ marginBottom: "1rem" }}>No Active Membership</h2>
          <p className="text-muted" style={{ marginBottom: "2rem", fontSize: "1.05rem" }}>
            You do not have an active membership. Unlock unrestricted access to all our 25+ premium gym centers, certified coaches, and group classes now.
          </p>
          <Link href="/#pricing" className="btn btn-primary btn-lg">
            Unlock Full Access
          </Link>
        </div>
      )}
    </div>
  );
}
