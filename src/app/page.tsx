import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesGrid from "@/components/FeaturesGrid";
import Footer from "@/components/Footer";
import PricingCards from "@/components/PricingCards";
import { db } from "@/lib/db";
import Link from "next/link";
import { MapPin } from "lucide-react";

// Fallback plans in case the database isn't seeded/migrated yet
const FALLBACK_PLANS = [
  {
    id: "silver-id",
    name: "Silver Membership",
    slug: "silver",
    price: 999,
    duration: 1,
    tier: "SILVER",
    description: "Perfect for beginners who want to work out at their home branch.",
    features: JSON.stringify([
      "Access to home gym branch",
      "Standard cardio & strength equipment",
      "Locker room & shower access",
      "Mobile app workout logger"
    ]),
    popular: false,
  },
  {
    id: "gold-id",
    name: "Gold Membership",
    slug: "gold",
    price: 1999,
    duration: 1,
    tier: "GOLD",
    description: "Our most popular tier. Access any branch across India anytime.",
    features: JSON.stringify([
      "All-India gym access (any branch)",
      "Unlimited group fitness classes (Yoga, Zumba, Aerobics)",
      "Cardio, strength & CrossFit zones",
      "Premium locker room & steam bath access",
      "1 Personal trainer consultation per month"
    ]),
    popular: true,
  },
  {
    id: "platinum-id",
    name: "Platinum Membership",
    slug: "platinum",
    price: 3499,
    duration: 1,
    tier: "PLATINUM",
    description: "Ultimate luxury and guidance. Includes personal coaching and premium perks.",
    features: JSON.stringify([
      "All-India gym access (any branch)",
      "All Group & CrossFit classes",
      "4 Personal Trainer sessions per month",
      "Customized nutrition & diet plans",
      "Access to premium Cafe & Lounge",
      "Complimentary gym merchandise (T-shirt/shaker)"
    ]),
    popular: false,
  }
];

export const revalidate = 0; // Dynamic rendering to fetch fresh plans

export default async function Home() {
  let plans: any[] = FALLBACK_PLANS;

  try {
    const dbPlans = await db.plan.findMany({
      where: { active: true },
      orderBy: { price: "asc" }
    });
    if (dbPlans && dbPlans.length > 0) {
      plans = dbPlans;
    }
  } catch (error) {
    console.warn("Could not fetch plans from DB, using fallback data. Have you run migrations and seed?", error);
  }

  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <HeroSection />

        {/* Features Grid */}
        <FeaturesGrid />

        {/* Pricing/Plans Section */}
        <section className="section" id="pricing" style={{ position: "relative" }}>
          <style dangerouslySetInnerHTML={{__html: `
            .pricing-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
              gap: 2.5rem;
              align-items: stretch;
              margin-top: 4rem;
            }
            .pricing-card {
              display: flex;
              flex-direction: column;
              justify-content: space-between;
              height: 100%;
              border-radius: var(--radius-xl);
              background: var(--bg-secondary);
              border: 1px solid var(--border-color);
              padding: 3rem 2rem 2rem 2rem;
              transition: all var(--transition-normal);
              position: relative;
            }
            .pricing-card.popular {
              border-color: var(--primary);
              box-shadow: 0 10px 30px rgba(16, 185, 129, 0.15);
            }
            .pricing-card:hover {
              transform: translateY(-8px);
            }
            .pricing-card.popular:hover {
              box-shadow: 0 15px 40px rgba(16, 185, 129, 0.25), 0 0 15px rgba(6, 182, 212, 0.15);
            }
            .popular-badge {
              position: absolute;
              top: 1.5rem;
              right: 1.5rem;
              background: var(--gradient-primary);
              color: #000000;
              font-size: 0.75rem;
              font-weight: 700;
              text-transform: uppercase;
              padding: 0.35rem 0.85rem;
              border-radius: var(--radius-full);
              letter-spacing: 0.05em;
              display: flex;
              align-items: center;
              gap: 0.25rem;
            }
            .price-amount {
              font-family: var(--font-display);
              font-size: 3rem;
              font-weight: 800;
              color: var(--text-primary);
              line-height: 1;
              margin: 1.5rem 0 0.5rem 0;
            }
            .feature-list {
              list-style: none;
              margin: 2.5rem 0;
              display: flex;
              flex-direction: column;
              gap: 1rem;
            }
            .feature-item {
              display: flex;
              align-items: flex-start;
              gap: 0.75rem;
              font-size: 0.95rem;
              color: var(--text-secondary);
            }
            .feature-icon {
              color: var(--primary);
              flex-shrink: 0;
              margin-top: 0.2rem;
            }
            .loc-grid {
              display: grid;
              grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
              gap: 1.5rem;
              margin-top: 3rem;
            }
            .loc-item {
              background: rgba(255,255,255,0.02);
              border: 1px solid var(--border-color);
              border-radius: var(--radius-md);
              padding: 1.25rem;
              text-align: center;
              transition: all var(--transition-fast);
            }
            .loc-item:hover {
              border-color: var(--secondary);
              background: rgba(6, 182, 212, 0.05);
              transform: translateY(-2px);
            }
          `}} />

          <div className="container">
            <div className="text-center">
              <div className="badge badge-secondary" style={{ marginBottom: "1rem" }}>Plans & Tiers</div>
              <h2 className="text-gradient">Select Your Membership</h2>
              <p className="text-muted" style={{ maxWidth: "600px", margin: "0.5rem auto 0 auto", fontSize: "1.05rem" }}>
                Choose a plan that fits your training needs. Scale up or pause anytime.
              </p>
            </div>

            <PricingCards plans={plans} />
          </div>
        </section>

        {/* Locations Preview Section */}
        <section className="section" style={{ borderTop: "1px solid var(--border-color)", background: "#09090b" }}>
          <div className="container">
            <div className="text-center">
              <div className="badge badge-primary" style={{ marginBottom: "1rem" }}>Active Hubs</div>
              <h2>Our Franchise Locations</h2>
              <p className="text-muted" style={{ maxWidth: "550px", margin: "0.5rem auto 0 auto", fontSize: "1.05rem" }}>
                AB Fitness operates in major Indian cities. Access any center seamlessly.
              </p>
            </div>

            <div className="loc-grid">
              {["Mumbai", "Delhi", "Bengaluru", "Pune", "Hyderabad", "Chennai", "Ahmedabad", "Kolkata"].map((city) => (
                <Link key={city} href={`/locations?city=${city}`} className="loc-item">
                  <MapPin size={20} style={{ color: "var(--primary)", marginBottom: "0.5rem" }} />
                  <h4 style={{ fontSize: "1.1rem", fontWeight: 600 }}>{city}</h4>
                  <span className="text-muted" style={{ fontSize: "0.8rem" }}>Explore Centers</span>
                </Link>
              ))}
            </div>

            <div className="text-center" style={{ marginTop: "3rem" }}>
              <Link href="/locations" className="btn btn-secondary">
                View All 25+ Locations
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
