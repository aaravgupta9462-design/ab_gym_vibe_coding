import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { LayoutDashboard, CreditCard, Target, ClipboardList, TrendingUp, Home, User } from "lucide-react";
import React from "react";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) {
    redirect("/login");
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "var(--bg-primary)" }}>
      {/* Dynamic CSS styles for Sidebar and Mobile Navigation */}
      <style dangerouslySetInnerHTML={{__html: `
        .dash-sidebar {
          width: 260px;
          background-color: var(--bg-secondary);
          border-right: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 2rem 1.5rem;
          position: fixed;
          top: 0;
          bottom: 0;
          left: 0;
          z-index: 40;
        }
        .dash-content {
          margin-left: 260px;
          flex: 1;
          padding: 3rem;
          min-height: 100vh;
          background-color: var(--bg-primary);
          padding-bottom: 6rem; /* Prevent mobile navigation overlap */
        }
        .sidebar-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 3rem;
          padding-left: 0.5rem;
        }
        .sidebar-menu {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .sidebar-item a {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          padding: 0.85rem 1rem;
          color: var(--text-secondary);
          font-weight: 500;
          border-radius: var(--radius-md);
          font-family: var(--font-display);
          font-size: 0.95rem;
          transition: all var(--transition-fast);
        }
        .sidebar-item a:hover {
          color: var(--primary);
          background-color: rgba(255, 255, 255, 0.02);
        }
        .sidebar-user {
          border-top: 1px solid var(--border-color);
          padding-top: 1.5rem;
          margin-top: auto;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .user-info {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .user-details {
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .user-name {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-primary);
          white-space: nowrap;
          text-overflow: ellipsis;
          overflow: hidden;
        }
        .user-role {
          font-size: 0.75rem;
          color: var(--primary);
          font-weight: 500;
          text-transform: uppercase;
        }
        .mobile-dash-nav {
          display: none;
        }
        @media (max-width: 991px) {
          .dash-sidebar {
            display: none !important;
          }
          .dash-content {
            margin-left: 0 !important;
            padding: 2rem 1.5rem !important;
            padding-bottom: 6rem !important;
          }
          .mobile-dash-nav {
            display: flex !important;
            position: fixed;
            bottom: 0;
            left: 0;
            width: 100%;
            background: rgba(24, 24, 27, 0.95);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border-top: 1px solid var(--border-color);
            justify-content: space-around;
            padding: 0.85rem 0;
            z-index: 50;
          }
          .mobile-nav-link {
            display: flex;
            flex-direction: column;
            align-items: center;
            font-size: 0.7rem;
            color: var(--text-secondary);
            gap: 0.25rem;
          }
          .mobile-nav-link:hover {
            color: var(--primary);
          }
        }
      `}} />

      {/* Desktop Sidebar (hidden on tablet/mobile screens) */}
      <aside className="dash-sidebar">
        <div>
          <div className="sidebar-logo">
            <span style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "1.3rem",
              letterSpacing: "-0.02em"
            }} className="text-gradient">AB FITNESS</span>
          </div>

          <ul className="sidebar-menu">
            <li className="sidebar-item">
              <Link href="/dashboard">
                <LayoutDashboard size={18} />
                <span>Overview</span>
              </Link>
            </li>
            <li className="sidebar-item">
              <Link href="/dashboard/membership">
                <CreditCard size={18} />
                <span>Membership Card</span>
              </Link>
            </li>
            <li className="sidebar-item">
              <Link href="/dashboard/goals">
                <Target size={18} />
                <span>Fitness Goals</span>
              </Link>
            </li>
            <li className="sidebar-item">
              <Link href="/dashboard/log">
                <ClipboardList size={18} />
                <span>Workout Logger</span>
              </Link>
            </li>
            <li className="sidebar-item">
              <Link href="/dashboard/progress">
                <TrendingUp size={18} />
                <span>Progress Tracker</span>
              </Link>
            </li>
            <li className="sidebar-item" style={{ marginTop: "2rem" }}>
              <Link href="/">
                <Home size={18} />
                <span>Back to Home</span>
              </Link>
            </li>
          </ul>
        </div>

        <div className="sidebar-user">
          <div className="user-info">
            <div style={{
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              backgroundColor: "rgba(16, 185, 129, 0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(16, 185, 129, 0.2)"
            }}>
              <User size={16} style={{ color: "var(--primary)" }} />
            </div>
            <div className="user-details">
              <span className="user-name">{session.user.name}</span>
              <span className="user-role">{session.user.role || "Member"}</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="dash-content">
        {children}
      </main>

      {/* Mobile Tab Navigation */}
      <nav className="mobile-dash-nav">
        <Link href="/dashboard" className="mobile-nav-link">
          <LayoutDashboard size={20} />
          <span>Overview</span>
        </Link>
        <Link href="/dashboard/membership" className="mobile-nav-link">
          <CreditCard size={20} />
          <span>Membership</span>
        </Link>
        <Link href="/dashboard/goals" className="mobile-nav-link">
          <Target size={20} />
          <span>Goals</span>
        </Link>
        <Link href="/dashboard/log" className="mobile-nav-link">
          <ClipboardList size={20} />
          <span>Log</span>
        </Link>
        <Link href="/dashboard/progress" className="mobile-nav-link">
          <TrendingUp size={20} />
          <span>Progress</span>
        </Link>
        <Link href="/" className="mobile-nav-link">
          <Home size={20} />
          <span>Home</span>
        </Link>
      </nav>
    </div>
  );
}
