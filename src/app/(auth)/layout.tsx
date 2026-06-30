import React from "react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", minHeight: "100vh", width: "100%" }}>
      {/* CSS Helper for responsive split layout */}
      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 991px) {
          .auth-branding-panel { display: none !important; }
          .auth-form-panel { width: 100% !important; }
        }
        .auth-branding-panel {
          width: 50%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 4rem;
          position: relative;
          background: linear-gradient(135deg, rgba(16, 185, 129, 0.05) 0%, rgba(6, 182, 212, 0.05) 100%), #121214;
          border-right: 1px solid var(--border-color);
        }
        .auth-form-panel {
          width: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          background-color: var(--bg-primary);
        }
      `}} />

      {/* Left side: Premium Gym Branding (Hidden on mobile/tablet) */}
      <div className="auth-branding-panel">
        <div>
          <h1 className="text-gradient" style={{ fontSize: "2.2rem", fontWeight: 800, letterSpacing: "-0.03em" }}>AB FITNESS</h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: "0.25rem" }}>All-India Franchise Network</p>
        </div>
        
        <div style={{ margin: "4rem 0" }}>
          <span style={{ display: "inline-block", height: "4px", width: "40px", background: "var(--gradient-primary)", marginBottom: "1.5rem", borderRadius: "2px" }} />
          <blockquote style={{ fontSize: "1.85rem", fontFamily: "var(--font-display)", fontWeight: 700, lineHeight: "1.45" }}>
            "The only bad workout is the one that didn't happen."
          </blockquote>
          <cite style={{ display: "block", marginTop: "1rem", color: "var(--primary)", fontStyle: "normal", fontWeight: 600, fontSize: "0.95rem" }}>— AB Elite Team</cite>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "2rem" }}>
          <div>
            <h3 className="text-gradient" style={{ fontSize: "2rem", marginBottom: "0.25rem" }}>25+</h3>
            <p className="text-muted" style={{ fontSize: "0.85rem" }}>Elite Centers</p>
          </div>
          <div>
            <h3 className="text-gradient" style={{ fontSize: "2rem", marginBottom: "0.25rem" }}>100+</h3>
            <p className="text-muted" style={{ fontSize: "0.85rem" }}>Workout Splits</p>
          </div>
          <div>
            <h3 className="text-gradient" style={{ fontSize: "2rem", marginBottom: "0.25rem" }}>50k+</h3>
            <p className="text-muted" style={{ fontSize: "0.85rem" }}>Active Members</p>
          </div>
        </div>
      </div>

      {/* Right side: Form children */}
      <div className="auth-form-panel">
        <div style={{ width: "100%", maxWidth: "420px" }}>
          {children}
        </div>
      </div>
    </div>
  );
}
