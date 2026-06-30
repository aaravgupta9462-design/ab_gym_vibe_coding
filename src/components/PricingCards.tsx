"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Check, Star, Loader2, CreditCard } from "lucide-react";

interface Plan {
  id: string;
  name: string;
  slug: string;
  price: number;
  duration: number;
  tier: string;
  description: string | null;
  features: string;
  popular: boolean;
}

interface PricingCardsProps {
  plans: Plan[];
}

export default function PricingCards({ plans }: PricingCardsProps) {
  const { data: session } = useSession();
  const router = useRouter();
  const [loadingPlanId, setLoadingPlanId] = useState<string | null>(null);
  
  // Sandbox Modal State
  const [showSandbox, setShowSandbox] = useState(false);
  const [sandboxData, setSandboxData] = useState<{
    orderId: string;
    amount: number;
    planName: string;
    planId: string;
  } | null>(null);
  const [simulating, setSimulating] = useState(false);

  const handleCheckout = async (plan: Plan) => {
    if (!session) {
      router.push(`/register?plan=${plan.slug}`);
      return;
    }

    setLoadingPlanId(plan.id);

    try {
      const res = await fetch("/api/payments/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planId: plan.id }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Failed to initiate payment");
        setLoadingPlanId(null);
        return;
      }

      if (data.isMock) {
        // Show local sandbox checkout modal
        setSandboxData({
          orderId: data.orderId,
          amount: data.amount,
          planName: data.planName,
          planId: data.planId,
        });
        setShowSandbox(true);
      } else {
        // Load Razorpay SDK and open checkout overlay
        const options = {
          key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_yourkeyhere",
          amount: Math.round(data.amount * 100),
          currency: data.currency,
          name: "AB Fitness Gym",
          description: `Purchase of ${data.planName}`,
          order_id: data.orderId,
          handler: async function (response: any) {
            // Verify signature
            const verifyRes = await fetch("/api/payments/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
                planId: plan.id,
              }),
            });

            const verifyData = await verifyRes.json();
            if (verifyRes.ok) {
              router.refresh();
              router.push("/dashboard/membership");
            } else {
              alert(verifyData.error || "Verification failed");
            }
          },
          prefill: {
            name: session.user.name || "",
            email: session.user.email || "",
          },
          theme: {
            color: "#10b981",
          },
        };

        const rzp = new (window as any).Razorpay(options);
        rzp.open();
      }
    } catch (err) {
      console.error("Payment initiation client error:", err);
      alert("Something went wrong initiating checkout.");
    } finally {
      setLoadingPlanId(null);
    }
  };

  const handleSimulateSuccess = async () => {
    if (!sandboxData) return;
    setSimulating(true);

    try {
      const res = await fetch("/api/payments/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          razorpayOrderId: sandboxData.orderId,
          razorpayPaymentId: `pay_mock_${Math.random().toString(36).substring(2, 10)}`,
          razorpaySignature: "mock_signature",
          planId: sandboxData.planId,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setShowSandbox(false);
        router.refresh();
        router.push("/dashboard/membership");
      } else {
        alert(data.error || "Simulation failed");
      }
    } catch (err) {
      console.error("Simulation verify error:", err);
      alert("Error simulating payment verification");
    } finally {
      setSimulating(false);
    }
  };

  return (
    <>
      <div className="pricing-grid">
        {plans.map((plan) => {
          const featuresList: string[] = JSON.parse(plan.features);
          const isProcessing = loadingPlanId === plan.id;
          return (
            <div key={plan.id} className={`pricing-card ${plan.popular ? "popular" : ""}`}>
              {plan.popular && (
                <div className="popular-badge">
                  <Star size={12} fill="#000000" /> Popular Choice
                </div>
              )}
              <div>
                <h3 style={{ fontSize: "1.5rem" }}>{plan.name}</h3>
                <p className="text-muted" style={{ fontSize: "0.9rem", marginTop: "0.5rem" }}>{plan.description}</p>
                
                <div className="price-amount">
                  ₹{plan.price}
                  <span style={{ fontSize: "1rem", fontWeight: 500, color: "var(--text-muted)", marginLeft: "0.25rem" }}>/mo</span>
                </div>
                
                <ul className="feature-list">
                  {featuresList.map((feat, idx) => (
                    <li key={idx} className="feature-item">
                      <Check className="feature-icon" size={16} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button 
                onClick={() => handleCheckout(plan)} 
                className={`btn ${plan.popular ? "btn-primary" : "btn-secondary"}`}
                style={{ width: "100%", justifyContent: "center" }}
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <>
                    <Loader2 size={16} className="animate-spin" style={{ marginRight: "0.5rem" }} />
                    Processing...
                  </>
                ) : (
                  `Choose ${plan.tier}`
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Sandbox Checkout Simulator Modal */}
      {showSandbox && sandboxData && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0, 0, 0, 0.75)",
          zIndex: 999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backdropFilter: "blur(4px)",
        }}>
          <div className="card card-glass text-center animate-fade-in" style={{
            maxWidth: "430px",
            width: "90%",
            padding: "2.5rem",
            border: "1px solid var(--primary)",
            boxShadow: "0 0 30px var(--primary-glow)"
          }}>
            <div className="badge badge-primary" style={{ marginBottom: "1rem", display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
              <CreditCard size={12} /> Sandbox Simulator
            </div>
            
            <h3 className="text-gradient" style={{ fontSize: "1.75rem", marginBottom: "0.5rem" }}>Simulation Gateway</h3>
            <p className="text-muted" style={{ fontSize: "0.9rem", marginBottom: "1.5rem" }}>
              Test Razorpay integrations locally without actual API keys.
            </p>

            <div style={{
              textAlign: "left",
              backgroundColor: "rgba(255, 255, 255, 0.03)",
              border: "1px solid var(--border-color)",
              borderRadius: "var(--radius-md)",
              padding: "1rem 1.5rem",
              marginBottom: "2rem",
              fontSize: "0.9rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem"
            }}>
              <div>
                <strong style={{ color: "var(--text-secondary)" }}>Plan Name:</strong> {sandboxData.planName}
              </div>
              <div>
                <strong style={{ color: "var(--text-secondary)" }}>Pricing:</strong> ₹{sandboxData.amount}
              </div>
              <div>
                <strong style={{ color: "var(--text-secondary)" }}>Receipt ID:</strong> {sandboxData.orderId}
              </div>
            </div>

            <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
              <button 
                onClick={handleSimulateSuccess} 
                className="btn btn-primary"
                style={{ flex: 1 }}
                disabled={simulating}
              >
                {simulating ? "Verifying..." : "Simulate Success"}
              </button>
              <button 
                onClick={() => setShowSandbox(false)} 
                className="btn btn-secondary"
                style={{ flex: 1 }}
                disabled={simulating}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
