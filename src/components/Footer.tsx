import Link from "next/link";
import { Instagram, Twitter, Youtube, Facebook, Activity } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: "var(--bg-secondary)",
      borderTop: "1px solid var(--border-color)",
      padding: "4rem 0 2rem 0",
      marginTop: "auto"
    }}>
      <style dangerouslySetInnerHTML={{__html: `
        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 3rem;
          margin-bottom: 3rem;
        }
        .footer-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1.25rem;
        }
        .footer-col h4 {
          font-family: var(--font-display);
          font-size: 1rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 1.5rem;
          color: var(--text-primary);
        }
        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .footer-links a {
          color: var(--text-secondary);
          font-size: 0.9rem;
          transition: color var(--transition-fast);
        }
        .footer-links a:hover {
          color: var(--primary);
        }
        .footer-socials {
          display: flex;
          gap: 1.25rem;
          margin-top: 1rem;
        }
        .footer-socials a {
          color: var(--text-secondary);
          transition: color var(--transition-fast), transform var(--transition-fast);
        }
        .footer-socials a:hover {
          color: var(--primary);
          transform: translateY(-2px);
        }
        .footer-bottom {
          border-top: 1px solid var(--border-color);
          padding-top: 2rem;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          color: var(--text-muted);
          font-size: 0.85rem;
        }
        @media (min-width: 992px) {
          .footer-brand-col {
            grid-column: span 2;
          }
        }
      `}} />

      <div className="container">
        <div className="footer-grid">
          {/* Brand Col */}
          <div className="footer-col footer-brand-col">
            <div className="footer-logo">
              <Activity style={{ color: "var(--primary)" }} size={22} />
              <span style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "1.25rem",
                letterSpacing: "-0.02em"
              }} className="text-gradient">AB FITNESS</span>
            </div>
            <p className="text-muted" style={{ fontSize: "0.9rem", lineHeight: "1.6", maxWidth: "340px", marginBottom: "1.5rem" }}>
              India's premium gym franchise network. Elevating training standards through elite amenities and complete digital tracking.
            </p>
            <div className="footer-socials">
              <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
              <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
              <a href="#" aria-label="YouTube"><Youtube size={20} /></a>
              <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4>Workouts</h4>
            <ul className="footer-links">
              <li><Link href="/workouts">Workout Plans</Link></li>
              <li><Link href="/workouts">Exercise Library</Link></li>
              <li><Link href="/tips">FAQ & Tips</Link></li>
              <li><Link href="/register">Join Membership</Link></li>
            </ul>
          </div>

          {/* Locations */}
          <div className="footer-col">
            <h4>Franchise Hubs</h4>
            <ul className="footer-links">
              <li><Link href="/locations?city=Mumbai">Mumbai</Link></li>
              <li><Link href="/locations?city=Delhi">Delhi</Link></li>
              <li><Link href="/locations?city=Bengaluru">Bengaluru</Link></li>
              <li><Link href="/locations?city=Pune">Pune</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="footer-col">
            <h4>Get In Touch</h4>
            <ul className="footer-links">
              <li><a href="mailto:support@abfitness.in">support@abfitness.in</a></li>
              <li><a href="tel:+919876543210">+91 98765 43210</a></li>
              <li><Link href="/locations">Find Nearest Gym</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} AB Fitness Gym Franchise. All Rights Reserved.</p>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <a href="#" style={{ color: "inherit" }}>Privacy Policy</a>
            <a href="#" style={{ color: "inherit" }}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
