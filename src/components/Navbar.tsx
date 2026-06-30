"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Menu, X, LogOut, User, Activity } from "lucide-react";

export default function Navbar() {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav style={{
      position: "sticky",
      top: 0,
      zIndex: 50,
      width: "100%",
      borderBottom: "1px solid var(--border-color)",
      backgroundColor: "var(--glass-bg)",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
      transition: "background-color var(--transition-fast)"
    }}>
      <style dangerouslySetInnerHTML={{__html: `
        .nav-container {
          display: flex;
          height: 4.5rem;
          align-items: center;
          justify-content: space-between;
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 2.5rem;
        }
        .nav-link {
          font-family: var(--font-sans);
          font-weight: 500;
          font-size: 0.95rem;
          color: var(--text-secondary);
        }
        .nav-link:hover {
          color: var(--primary);
        }
        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
        }
        .mobile-menu {
          display: none;
          flex-direction: column;
          padding: 1.5rem;
          background: var(--bg-secondary);
          border-bottom: 1px solid var(--border-color);
          gap: 1.25rem;
        }
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .mobile-toggle { display: block !important; }
          .mobile-menu.open { display: flex !important; }
        }
      `}} />

      <div className="container nav-container">
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Activity style={{ color: "var(--primary)" }} size={24} />
          <span style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: "1.4rem",
            letterSpacing: "-0.02em"
          }} className="text-gradient">AB FITNESS</span>
        </Link>

        {/* Desktop Links */}
        <div className="nav-links">
          <Link href="/workouts" className="nav-link">Workouts</Link>
          <Link href="/locations" className="nav-link">Locations</Link>
          <Link href="/tips" className="nav-link">Fitness Tips</Link>
          
          {session ? (
            <>
              <Link href="/dashboard" className="nav-link">Dashboard</Link>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginLeft: "1rem" }}>
                <span className="badge badge-primary" style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                  <User size={12} /> {session.user.name || "Member"}
                </span>
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="btn btn-sm btn-outline"
                  style={{ display: "flex", alignItems: "center", gap: "0.25rem", padding: "0.4rem 0.8rem" }}
                >
                  <LogOut size={14} /> Log Out
                </button>
              </div>
            </>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <Link href="/login" className="nav-link">Login</Link>
              <Link href="/register" className="btn btn-sm btn-primary">Get Started</Link>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button className="mobile-toggle" onClick={toggleMenu} aria-label="Toggle Menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isOpen ? "open" : ""}`}>
        <Link href="/workouts" className="nav-link" onClick={toggleMenu}>Workouts</Link>
        <Link href="/locations" className="nav-link" onClick={toggleMenu}>Locations</Link>
        <Link href="/tips" className="nav-link" onClick={toggleMenu}>Fitness Tips</Link>
        
        {session ? (
          <>
            <Link href="/dashboard" className="nav-link" onClick={toggleMenu}>Dashboard</Link>
            <div style={{ borderTop: "1px solid var(--border-color)", display: "flex", flexDirection: "column", gap: "1rem", paddingTop: "1rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <User size={16} style={{ color: "var(--primary)" }} />
                <span>{session.user.name}</span>
                <span className="badge badge-primary" style={{ marginLeft: "auto" }}>{session.user.role}</span>
              </div>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="btn btn-outline"
                style={{ width: "100%", justifyContent: "center" }}
              >
                <LogOut size={16} /> Log Out
              </button>
            </div>
          </>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", borderTop: "1px solid var(--border-color)", paddingTop: "1rem" }}>
            <Link href="/login" className="btn btn-outline" style={{ justifyContent: "center" }} onClick={toggleMenu}>Login</Link>
            <Link href="/register" className="btn btn-primary" style={{ justifyContent: "center" }} onClick={toggleMenu}>Get Started</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
