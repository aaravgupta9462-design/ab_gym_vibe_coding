import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { db } from "@/lib/db";
import { Clock, Flame, Dumbbell, Award, ArrowLeft, Timer, HelpCircle, Sparkles } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export const revalidate = 0;

interface WorkoutDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function WorkoutDetailPage({ params }: WorkoutDetailPageProps) {
  const resolvedParams = await params;
  const { id } = resolvedParams;

  // Query workout plan including linked exercises and their full specifications
  const plan = await db.workoutPlan.findUnique({
    where: { id },
    include: {
      exercises: {
        orderBy: { order: "asc" },
        include: { exercise: true }
      }
    }
  });

  if (!plan) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main style={{ padding: "4rem 0", minHeight: "80vh" }}>
        <style dangerouslySetInnerHTML={{__html: `
          .workout-header-card {
            background: linear-gradient(135deg, rgba(16, 185, 129, 0.05) 0%, rgba(6, 182, 212, 0.05) 100%), #18181b;
            border: 1px solid var(--border-color);
            border-radius: var(--radius-xl);
            padding: 3rem 2.5rem;
            margin-bottom: 3.5rem;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
          }
          .back-link {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            color: var(--text-secondary);
            font-size: 0.9rem;
            margin-bottom: 1.5rem;
            transition: color var(--transition-fast);
          }
          .back-link:hover {
            color: var(--primary);
          }
          .header-meta {
            display: flex;
            flex-wrap: wrap;
            gap: 2rem;
            margin-top: 1.5rem;
            padding-top: 1.5rem;
            border-top: 1px solid var(--border-color);
            color: var(--text-secondary);
            font-size: 0.95rem;
          }
          .header-meta-item {
            display: flex;
            align-items: center;
            gap: 0.5rem;
          }
          .header-meta-item svg {
            color: var(--primary);
          }
          .exercise-list-section {
            display: flex;
            flex-direction: column;
            gap: 2.5rem;
          }
          .ex-detail-card {
            border: 1px solid var(--border-color);
            border-radius: var(--radius-lg);
            background: var(--bg-secondary);
            padding: 2.5rem;
            display: grid;
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          @media (min-width: 992px) {
            .ex-detail-card {
              grid-template-columns: 1fr 1.2fr;
            }
          }
          .ex-side-meta {
            display: flex;
            flex-direction: column;
            gap: 1.25rem;
            border-right: none;
            padding-right: 0;
          }
          @media (min-width: 992px) {
            .ex-side-meta {
              border-right: 1px solid var(--border-color);
              padding-right: 2rem;
            }
          }
          .ex-title-row {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 1rem;
          }
          .ex-target-specs {
            background-color: rgba(255, 255, 255, 0.02);
            border: 1px dashed var(--border-color);
            border-radius: var(--radius-md);
            padding: 1.25rem;
            display: flex;
            justify-content: space-around;
            text-align: center;
          }
          .spec-value {
            font-family: var(--font-display);
            font-size: 1.25rem;
            font-weight: 700;
            color: var(--primary);
          }
          .spec-label {
            font-size: 0.75rem;
            color: var(--text-muted);
            text-transform: uppercase;
            letter-spacing: 0.05em;
            margin-top: 0.25rem;
          }
        `}} />

        <div className="container">
          {/* Back to Workouts Link */}
          <Link href="/workouts" className="back-link">
            <ArrowLeft size={16} /> Back to Workout Splits
          </Link>

          {/* Workout Header Info */}
          <div className="workout-header-card animate-fade-in">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="badge badge-primary" style={{ padding: "0.3rem 0.8rem" }}>{plan.category}</span>
              <span className="badge badge-accent" style={{ padding: "0.3rem 0.8rem" }}>{plan.difficulty}</span>
            </div>

            <h1 style={{ marginTop: "1rem", fontSize: "2.5rem", fontWeight: 800 }}>{plan.name}</h1>
            <p className="text-muted" style={{ marginTop: "0.75rem", fontSize: "1.1rem", maxWidth: "800px", lineHeight: "1.6" }}>
              {plan.description}
            </p>

            <div className="header-meta">
              <div className="header-meta-item">
                <Clock size={18} />
                <span><strong>Duration:</strong> {plan.duration} mins</span>
              </div>
              <div className="header-meta-item">
                <Flame size={18} />
                <span><strong>Calories:</strong> {plan.calories} kcal projection</span>
              </div>
              <div className="header-meta-item">
                <Dumbbell size={18} />
                <span><strong>Exercises:</strong> {plan.exercises.length} Movements</span>
              </div>
            </div>
          </div>

          {/* List of mapped exercises */}
          <div style={{ marginBottom: "2.5rem" }}>
            <h2 style={{ fontSize: "1.75rem", marginBottom: "2rem", fontWeight: 700 }}>Exercise Split Layout</h2>
            
            <div className="exercise-list-section">
              {plan.exercises.map((item, idx) => {
                const ex = item.exercise;
                const tipsList: string[] = JSON.parse(ex.tips);
                return (
                  <div key={item.id} className="ex-detail-card animate-fade-in">
                    
                    {/* Left details - metadata & specifications */}
                    <div className="ex-side-meta">
                      <div className="ex-title-row">
                        <div>
                          <span style={{ color: "var(--primary)", fontWeight: 700, fontSize: "0.9rem", textTransform: "uppercase" }}>
                            Movement {idx + 1}
                          </span>
                          <h3 style={{ fontSize: "1.35rem", fontWeight: 700, marginTop: "0.25rem" }}>{ex.name}</h3>
                        </div>
                        <span className="badge badge-secondary" style={{ fontSize: "0.6rem" }}>{ex.muscleGroup}</span>
                      </div>

                      <div style={{ display: "flex", gap: "0.5rem", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                        <span><strong>Equipment:</strong> {ex.equipment}</span>
                        <span>•</span>
                        <span><strong>Level:</strong> {ex.difficulty.toLowerCase()}</span>
                      </div>

                      <div className="ex-target-specs">
                        <div>
                          <div className="spec-value">{item.sets}</div>
                          <div className="spec-label">Sets</div>
                        </div>
                        <div style={{ width: "1px", backgroundColor: "var(--border-color)" }} />
                        <div>
                          <div className="spec-value">{item.reps}</div>
                          <div className="spec-label">Reps</div>
                        </div>
                        <div style={{ width: "1px", backgroundColor: "var(--border-color)" }} />
                        <div>
                          <div className="spec-value" style={{ color: "var(--secondary)" }}>{item.restSeconds}s</div>
                          <div className="spec-label">Rest</div>
                        </div>
                      </div>
                    </div>

                    {/* Right details - instructions and tips */}
                    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                      <div>
                        <h4 style={{ fontSize: "1rem", fontWeight: 600, display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
                          <HelpCircle size={16} style={{ color: "var(--primary)" }} /> How to Perform
                        </h4>
                        <p className="text-muted" style={{ fontSize: "0.9rem", lineHeight: "1.6", marginBottom: "1.5rem" }}>
                          {ex.instructions}
                        </p>
                      </div>

                      {tipsList.length > 0 && (
                        <div style={{
                          backgroundColor: "rgba(255, 255, 255, 0.02)",
                          border: "1px solid var(--border-color)",
                          borderRadius: "var(--radius-md)",
                          padding: "1.25rem",
                          marginTop: "auto"
                        }}>
                          <div style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", color: "var(--text-muted)", letterSpacing: "0.05em", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.25rem" }}>
                            <Sparkles size={12} style={{ color: "var(--accent)" }} /> Form Safety Checks
                          </div>
                          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                            {tipsList.map((tip, tIdx) => (
                              <li key={tIdx} style={{ fontSize: "0.825rem", color: "var(--text-secondary)", display: "flex", gap: "0.4rem", alignItems: "flex-start" }}>
                                <span style={{ color: "var(--primary)" }}>✓</span>
                                <span>{tip}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
