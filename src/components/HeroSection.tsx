"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
}

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    setMounted(true);
    // Generate particles only after mounting on the client to avoid hydration mismatch
    const generated: Particle[] = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 6 + 4,
      opacity: Math.random() * 0.4 + 0.1,
    }));
    setParticles(generated);
  }, []);

  return (
    <section className="section" style={{
      position: "relative",
      overflow: "hidden",
      padding: "8rem 0 6rem 0",
      background: "radial-gradient(circle at 50% 30%, rgba(16, 185, 129, 0.08) 0%, rgba(0,0,0,0) 70%)"
    }}>
      <style dangerouslySetInnerHTML={{__html: `
        .hero-grid {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          position: relative;
          z-index: 10;
        }
        .hero-badge {
          margin-bottom: 1.5rem;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }
        .hero-title {
          font-size: 3.5rem;
          line-height: 1.15;
          margin-bottom: 1.5rem;
          font-weight: 800;
        }
        .hero-tagline {
          font-size: 1.25rem;
          color: var(--text-secondary);
          max-width: 650px;
          margin: 0 auto 2.5rem auto;
          line-height: 1.6;
        }
        .hero-cta {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .bg-particle {
          position: absolute;
          border-radius: 50%;
          background-color: var(--primary);
          pointer-events: none;
          filter: blur(1px);
          animation: float 6s ease-in-out infinite alternate;
        }
        @keyframes float {
          0% { transform: translateY(0px) translateX(0px); }
          100% { transform: translateY(-10px) translateX(5px); }
        }
        @media (max-width: 768px) {
          .hero-title { font-size: 2.5rem; }
          .hero-tagline { font-size: 1.1rem; }
        }
      `}} />

      {/* Decorative Particles (Client Side Only) */}
      {mounted && particles.map((p) => (
        <div
          key={p.id}
          className="bg-particle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            animationDelay: `${p.id * 0.2}s`,
            backgroundColor: p.id % 2 === 0 ? "var(--primary)" : "var(--secondary)"
          }}
        />
      ))}

      <div className="container hero-grid">
        <div className="badge badge-primary hero-badge">
          <Sparkles size={14} />
          <span>India's Premium Fitness Experience</span>
        </div>
        
        <h1 className="hero-title">
          Redefine Your Limit,<br />
          <span className="text-gradient">Train Without Boundaries</span>
        </h1>
        
        <p className="hero-tagline">
          Join AB Fitness and gain unrestricted access to 25+ elite gym centers across major Indian cities. Smart tracking, custom routines, and pro training are all wrapped in a single card.
        </p>

        <div className="hero-cta">
          <Link href="/register" className="btn btn-primary btn-lg">
            Join AB Fitness <ArrowRight size={18} />
          </Link>
          <Link href="/locations" className="btn btn-secondary btn-lg">
            Find Gym Near Me
          </Link>
        </div>
      </div>
    </section>
  );
}
