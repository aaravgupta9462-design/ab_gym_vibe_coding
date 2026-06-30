import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { db } from "@/lib/db";
import { Dumbbell, Search, Sparkles } from "lucide-react";
import Link from "next/link";

export const revalidate = 0;

interface ExercisesPageProps {
  searchParams: Promise<{
    search?: string;
    muscle?: string;
    equipment?: string;
  }>;
}

export default async function ExercisesPage({ searchParams }: ExercisesPageProps) {
  const params = await searchParams;
  const searchVal = params.search || "";
  const muscleVal = params.muscle || "";
  const equipVal = params.equipment || "";

  // Query database filtering by name, muscle, and equipment
  const exercises = await db.exercise.findMany({
    where: {
      muscleGroup: muscleVal ? { equals: muscleVal } : undefined,
      equipment: equipVal ? { equals: equipVal } : undefined,
      OR: searchVal ? [
        { name: { contains: searchVal } },
        { instructions: { contains: searchVal } }
      ] : undefined
    },
    orderBy: { name: "asc" }
  });

  // Extract distinct list of muscle groups and equipment types for filter selectors
  const allMuscleGroups = ["Chest", "Back", "Shoulders", "Arms", "Legs", "Core", "Full Body"];
  const allEquipmentTypes = ["Barbell", "Dumbbell", "Cable", "Kettlebell", "Bodyweight", "Machine"];

  return (
    <>
      <Navbar />
      <main style={{ padding: "4rem 0", minHeight: "80vh" }}>
        <style dangerouslySetInnerHTML={{__html: `
          .exercise-filter-bar {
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
          .exercise-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
            gap: 2rem;
          }
          .ex-card-img {
            height: 180px;
            width: 100%;
            object-fit: cover;
            border-radius: var(--radius-md) var(--radius-md) 0 0;
            border-bottom: 1px solid var(--border-color);
          }
          .ex-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
          }
          .ex-label-group {
            display: flex;
            gap: 0.5rem;
            margin-bottom: 1rem;
          }
          .ex-instruction-label {
            font-weight: 600;
            font-size: 0.9rem;
            margin-bottom: 0.5rem;
            color: var(--text-primary);
          }
          .ex-instruction-text {
            font-size: 0.85rem;
            color: var(--text-secondary);
            line-height: 1.5;
            margin-bottom: 1.25rem;
            max-height: 110px;
            overflow-y: auto;
          }
          .tips-list {
            margin-top: 1rem;
            padding-top: 1rem;
            border-top: 1px dashed var(--border-color);
            display: flex;
            flex-direction: column;
            gap: 0.35rem;
          }
          .tips-item {
            font-size: 0.8rem;
            color: var(--primary);
            display: flex;
            align-items: flex-start;
            gap: 0.4rem;
          }
        `}} />

        <div className="container">
          <div style={{ marginBottom: "3rem" }}>
            <div className="badge badge-primary" style={{ marginBottom: "1rem" }}>Training Atlas</div>
            <h1>Exercises Library</h1>
            <p className="text-muted" style={{ marginTop: "0.25rem", maxWidth: "600px" }}>
              Explore step-by-step guides for over 20+ basic and compound gym movements. Master your posture and optimize strength gains.
            </p>
          </div>

          {/* Filters form */}
          <form method="GET" action="/exercises" className="exercise-filter-bar">
            <div className="filter-item">
              <input
                type="text"
                name="search"
                defaultValue={searchVal}
                placeholder="Search exercises..."
                className="form-input"
              />
            </div>
            <div className="filter-item">
              <select name="muscle" defaultValue={muscleVal} className="form-select">
                <option value="">All Muscles</option>
                {allMuscleGroups.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>
            <div className="filter-item">
              <select name="equipment" defaultValue={equipVal} className="form-select">
                <option value="">All Equipment</option>
                {allEquipmentTypes.map((eq) => (
                  <option key={eq} value={eq}>{eq}</option>
                ))}
              </select>
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button type="submit" className="btn btn-primary">Filter</button>
              {(searchVal || muscleVal || equipVal) && (
                <Link href="/exercises" className="btn btn-secondary">Clear</Link>
              )}
            </div>
          </form>

          {/* Exercise cards list */}
          {exercises.length > 0 ? (
            <div className="exercise-grid">
              {exercises.map((ex) => {
                const tipsList: string[] = JSON.parse(ex.tips);
                return (
                  <div key={ex.id} className="card animate-fade-in" style={{ padding: 0 }}>
                    {ex.imageUrl && (
                      <img src={ex.imageUrl} alt={ex.name} className="ex-card-img" />
                    )}
                    <div style={{ padding: "1.5rem" }}>
                      <div className="ex-header">
                        <h3 style={{ fontSize: "1.2rem", fontWeight: 700 }}>{ex.name}</h3>
                        <span className="badge badge-accent" style={{ fontSize: "0.6rem" }}>{ex.difficulty}</span>
                      </div>

                      <div className="ex-label-group">
                        <span className="badge badge-primary" style={{ fontSize: "0.65rem" }}>{ex.muscleGroup}</span>
                        <span className="badge badge-secondary" style={{ fontSize: "0.65rem" }}>{ex.equipment}</span>
                      </div>

                      <div className="ex-instruction-label">Instructions</div>
                      <p className="ex-instruction-text">{ex.instructions}</p>

                      {tipsList.length > 0 && (
                        <div className="tips-list">
                          <div style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", color: "var(--text-muted)", letterSpacing: "0.05em", marginBottom: "0.25rem" }}>
                            Pro Tips
                          </div>
                          {tipsList.slice(0, 3).map((tip, idx) => (
                            <div key={idx} className="tips-item">
                              <Sparkles size={10} style={{ marginTop: "0.2rem" }} />
                              <span>{tip}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="card text-center text-muted" style={{ padding: "4rem 2rem" }}>
              <Dumbbell size={32} style={{ marginBottom: "0.75rem", opacity: 0.5 }} />
              <p style={{ fontSize: "1.1rem" }}>No exercises found matching these criteria.</p>
              <Link href="/exercises" className="btn btn-outline" style={{ marginTop: "1.25rem" }}>View All Exercises</Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
