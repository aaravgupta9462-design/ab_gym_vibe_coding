import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { db } from "@/lib/db";
import { Clock, Flame, Dumbbell } from "lucide-react";
import Link from "next/link";

export const revalidate = 0;

interface WorkoutsPageProps {
  searchParams: Promise<{
    search?: string;
    category?: string;
    difficulty?: string;
  }>;
}

export default async function WorkoutsPage({ searchParams }: WorkoutsPageProps) {
  const params = await searchParams;
  const searchVal = params.search || "";
  const catVal = params.category || "";
  const diffVal = params.difficulty || "";

  // Query database filtering by name, category, and difficulty
  const workoutPlans = await db.workoutPlan.findMany({
    where: {
      category: catVal ? { equals: catVal } : undefined,
      difficulty: diffVal ? { equals: diffVal } : undefined,
      OR: searchVal ? [
        { name: { contains: searchVal } },
        { description: { contains: searchVal } }
      ] : undefined
    },
    orderBy: { name: "asc" }
  });

  const categories = ["Full Body", "Strength", "Hypertrophy", "Cardio", "Core", "Conditioning"];
  const difficulties = ["BEGINNER", "INTERMEDIATE", "ADVANCED"];

  return (
    <>
      <Navbar />
      <main style={{ padding: "4rem 0", minHeight: "80vh" }}>
        <style dangerouslySetInnerHTML={{__html: `
          .workout-filter-bar {
            background-color: var(--bg-secondary);
            border: 1px solid var(--border-color);
            border-radius: var(--radius-lg);
            padding: 1.5rem;
            margin-bottom: 3rem;
            display: flex;
            gap: 1rem;
            flex-wrap: wrap;
          }
          .filter-item {
            flex: 1;
            min-width: 180px;
          }
          .workout-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
            gap: 2.5rem;
          }
          .workout-card-img {
            height: 200px;
            width: 100%;
            object-fit: cover;
            border-radius: var(--radius-md) var(--radius-md) 0 0;
            border-bottom: 1px solid var(--border-color);
          }
          .workout-metrics {
            display: flex;
            gap: 1.5rem;
            margin: 1.25rem 0;
            font-size: 0.9rem;
            color: var(--text-secondary);
            border-top: 1px solid var(--border-color);
            border-bottom: 1px solid var(--border-color);
            padding: 0.75rem 0.25rem;
          }
          .metric-item {
            display: flex;
            align-items: center;
            gap: 0.4rem;
          }
          .metric-item svg {
            color: var(--primary);
          }
        `}} />

        <div className="container">
          <div style={{ marginBottom: "3rem" }}>
            <div className="badge badge-primary" style={{ marginBottom: "1rem" }}>Training Hub</div>
            <h1>Workout Splits</h1>
            <p className="text-muted" style={{ marginTop: "0.25rem", maxWidth: "600px" }}>
              Access our complete catalog of professional workout plans. Log sets, reps, and check exercise instructions.
            </p>
          </div>

          {/* Filters Bar */}
          <form method="GET" action="/workouts" className="workout-filter-bar">
            <div className="filter-item">
              <input
                type="text"
                name="search"
                defaultValue={searchVal}
                placeholder="Search workouts..."
                className="form-input"
              />
            </div>
            <div className="filter-item">
              <select name="category" defaultValue={catVal} className="form-select">
                <option value="">All Categories</option>
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="filter-item">
              <select name="difficulty" defaultValue={diffVal} className="form-select">
                <option value="">All Difficulties</option>
                {difficulties.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button type="submit" className="btn btn-primary">Filter</button>
              {(searchVal || catVal || diffVal) && (
                <Link href="/workouts" className="btn btn-secondary">Clear</Link>
              )}
            </div>
          </form>

          {/* Workouts Grid */}
          {workoutPlans.length > 0 ? (
            <div className="workout-grid">
              {workoutPlans.map((w) => (
                <div key={w.id} className="card animate-fade-in" style={{ padding: 0, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    {w.imageUrl && (
                      <img src={w.imageUrl} alt={w.name} className="workout-card-img" />
                    )}
                    <div style={{ padding: "1.5rem 1.5rem 0 1.5rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span className="badge badge-primary" style={{ fontSize: "0.6rem" }}>{w.category}</span>
                        <span className="badge badge-accent" style={{ fontSize: "0.6rem" }}>{w.difficulty}</span>
                      </div>
                      
                      <h3 style={{ fontSize: "1.3rem", fontWeight: 700, marginTop: "0.75rem" }}>{w.name}</h3>
                      <p className="text-muted" style={{ fontSize: "0.9rem", marginTop: "0.5rem", lineHeight: "1.5" }}>
                        {w.description}
                      </p>

                      <div className="workout-metrics">
                        <div className="metric-item">
                          <Clock size={16} />
                          <span>{w.duration} mins</span>
                        </div>
                        <div className="metric-item">
                          <Flame size={16} />
                          <span>{w.calories} kcal</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div style={{ padding: "0 1.5rem 1.5rem 1.5rem" }}>
                    <Link href={`/workouts/${w.id}`} className="btn btn-secondary" style={{ width: "100%", justifyContent: "center" }}>
                      View Workout Split
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card text-center text-muted" style={{ padding: "4rem 2rem" }}>
              <Dumbbell size={32} style={{ marginBottom: "0.75rem", opacity: 0.5 }} />
              <p style={{ fontSize: "1.1rem" }}>No workout plans found matching your criteria.</p>
              <Link href="/workouts" className="btn btn-outline" style={{ marginTop: "1.25rem" }}>View All Workouts</Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
