import { MapPin, Dumbbell, Award, TrendingUp, Cpu, ShieldCheck } from "lucide-react";

const FEATURES = [
  {
    icon: <MapPin size={24} style={{ color: "var(--primary)" }} />,
    title: "All-India Gym Access",
    description: "Your membership card works at any of our 25+ premium centers across major Indian cities.",
  },
  {
    icon: <Dumbbell size={24} style={{ color: "var(--secondary)" }} />,
    title: "100+ Workout Splits",
    description: "Browse curated workout plans for all skill levels: Push/Pull/Legs, HIIT, and Core splits.",
  },
  {
    icon: <Award size={24} style={{ color: "var(--primary)" }} />,
    title: "Elite Personal Coaching",
    description: "Get customized guidance, form correction, and custom diet regimes from certified coaches.",
  },
  {
    icon: <TrendingUp size={24} style={{ color: "var(--secondary)" }} />,
    title: "Smart Progress Trackers",
    description: "Log your daily sets, reps, body measurements, and body fat percentage directly inside the dashboard.",
  },
  {
    icon: <Cpu size={24} style={{ color: "var(--primary)" }} />,
    title: "State-of-the-Art Gear",
    description: "Train with premium biomechanically optimized machinery, CrossFit rigs, and custom cardio decks.",
  },
  {
    icon: <ShieldCheck size={24} style={{ color: "var(--secondary)" }} />,
    title: "Locker & Steam Bath",
    description: "Unwind after hard training sessions with premium showers, safe locker utilities, and steam bath sections.",
  },
];

export default function FeaturesGrid() {
  return (
    <section className="section" style={{ backgroundColor: "#0c0c0e" }}>
      <div className="container">
        <div className="text-center" style={{ marginBottom: "4rem" }}>
          <h2 style={{ marginBottom: "1rem" }} className="text-gradient">Designed for High Performance</h2>
          <p className="text-muted" style={{ maxWidth: "600px", margin: "0 auto", fontSize: "1.05rem" }}>
            We combine high-end equipment, professional coaches, and modern digital tracking to offer a seamless fitness package.
          </p>
        </div>

        <div className="grid-responsive">
          {FEATURES.map((f, i) => (
            <div key={i} className="card card-glass hover-scale" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{
                backgroundColor: "rgba(255, 255, 255, 0.03)",
                width: "48px",
                height: "48px",
                borderRadius: "var(--radius-md)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid var(--border-color)"
              }}>
                {f.icon}
              </div>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 600 }}>{f.title}</h3>
              <p className="text-muted" style={{ fontSize: "0.95rem", lineHeight: "1.5" }}>{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
