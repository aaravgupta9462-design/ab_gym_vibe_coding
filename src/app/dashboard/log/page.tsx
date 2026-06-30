"use client";

import { useEffect, useState } from "react";
import { Plus, Dumbbell, Calendar, Info, Loader2 } from "lucide-react";

interface Exercise {
  id: string;
  name: string;
  muscleGroup: string;
}

interface Log {
  id: string;
  sets: number;
  reps: number;
  weight: number;
  duration?: number | null;
  notes?: string | null;
  date: string;
  exercise: {
    name: string;
    muscleGroup: string;
  };
}

export default function WorkoutLogPage() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [logs, setLogs] = useState<Log[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form State
  const [exerciseId, setExerciseId] = useState("");
  const [sets, setSets] = useState("3");
  const [reps, setReps] = useState("10");
  const [weight, setWeight] = useState("");
  const [duration, setDuration] = useState("");
  const [notes, setNotes] = useState("");
  const [date, setDate] = useState(new Date().toISOString().substring(0, 10));

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      const [exRes, logRes] = await Promise.all([
        fetch("/api/exercises"),
        fetch("/api/workout-log"),
      ]);

      const exData = await exRes.json();
      const logData = await logRes.json();

      if (exRes.ok) setExercises(exData.exercises);
      if (logRes.ok) setLogs(logData.logs);
    } catch (err) {
      console.error("Logger fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    if (!exerciseId || !sets || !reps || !weight) {
      setError("Please fill in all required fields.");
      setSubmitting(false);
      return;
    }

    try {
      const res = await fetch("/api/workout-log", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          exerciseId,
          sets: parseInt(sets),
          reps: parseInt(reps),
          weight: parseFloat(weight),
          duration: duration ? parseInt(duration) : undefined,
          notes,
          date,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        // Prepend new log
        const matchedExercise = exercises.find((ex) => ex.id === exerciseId);
        const newLog: Log = {
          ...data.log,
          exercise: {
            name: matchedExercise?.name || "Exercise",
            muscleGroup: matchedExercise?.muscleGroup || "Body",
          },
        };
        setLogs([newLog, ...logs]);

        // Reset inputs (keep date & exerciseId as convenience)
        setWeight("");
        setDuration("");
        setNotes("");
      } else {
        setError(data.error || "Failed to log workout");
      }
    } catch (err) {
      console.error("Logger submit error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
      <div>
        <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem", fontWeight: 800 }}>Workout Logger</h1>
        <p className="text-muted">Log your sets, repetitions, and weights to analyze your progress over time.</p>
      </div>

      <div className="grid-two-col">
        {/* Left column: Entry Form */}
        <div className="card card-glass" style={{ height: "fit-content" }}>
          <h3 style={{ marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 700 }}>
            <Plus size={20} style={{ color: "var(--primary)" }} /> Record Set Details
          </h3>

          {error && (
            <div style={{
              backgroundColor: "rgba(239, 68, 68, 0.1)",
              border: "1px solid var(--error)",
              borderRadius: "var(--radius-sm)",
              padding: "0.75rem",
              color: "var(--error)",
              fontSize: "0.85rem",
              marginBottom: "1rem"
            }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="exercise">Exercise Movement *</label>
              <select
                id="exercise"
                className="form-select"
                value={exerciseId}
                onChange={(e) => setExerciseId(e.target.value)}
                required
              >
                <option value="">Select an exercise</option>
                {exercises.map((ex) => (
                  <option key={ex.id} value={ex.id}>
                    {ex.name} ({ex.muscleGroup})
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: "flex", gap: "1rem" }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label" htmlFor="sets">Sets *</label>
                <input
                  id="sets"
                  type="number"
                  min="1"
                  className="form-input"
                  value={sets}
                  onChange={(e) => setSets(e.target.value)}
                  required
                />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label" htmlFor="reps">Reps *</label>
                <input
                  id="reps"
                  type="number"
                  min="1"
                  className="form-input"
                  value={reps}
                  onChange={(e) => setReps(e.target.value)}
                  required
                />
              </div>
            </div>

            <div style={{ display: "flex", gap: "1rem" }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label" htmlFor="weight">Weight (kg) *</label>
                <input
                  id="weight"
                  type="number"
                  step="any"
                  min="0"
                  className="form-input"
                  placeholder="e.g. 60"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  required
                />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label" htmlFor="duration">Duration (mins)</label>
                <input
                  id="duration"
                  type="number"
                  min="0"
                  className="form-input"
                  placeholder="e.g. 5"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="date">Workout Date *</label>
              <input
                id="date"
                type="date"
                className="form-input"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: "2rem" }}>
              <label className="form-label" htmlFor="notes">Notes / Feel</label>
              <input
                id="notes"
                type="text"
                className="form-input"
                placeholder="e.g. Felt strong, form was perfect"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: "100%" }} disabled={submitting}>
              {submitting ? "Logging..." : "Log Set"}
            </button>
          </form>
        </div>

        {/* Right column: Logs History */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <h3 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Workout Log History</h3>

          {loading ? (
            <div className="text-center" style={{ padding: "4rem" }}>
              <Loader2 size={32} className="animate-spin" style={{ color: "var(--primary)" }} />
            </div>
          ) : logs.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", maxHeight: "600px", overflowY: "auto", paddingRight: "0.25rem" }}>
              {logs.map((log) => (
                <div key={log.id} style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "1rem 1.5rem",
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "var(--radius-md)"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <div style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "var(--radius-sm)",
                      backgroundColor: "rgba(6, 182, 212, 0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}>
                      <Dumbbell size={18} style={{ color: "var(--secondary)" }} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: "0.95rem", fontWeight: 600 }}>{log.exercise.name}</h4>
                      <p className="text-muted" style={{ fontSize: "0.8rem", display: "flex", alignItems: "center", gap: "0.25rem", marginTop: "0.15rem" }}>
                        <Calendar size={12} /> {formatDate(log.date)}
                        {log.notes && (
                          <>
                            <span>•</span>
                            <span style={{ fontStyle: "italic" }} title={log.notes}>{log.notes}</span>
                          </>
                        )}
                      </p>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <span style={{ fontWeight: 700, color: "var(--primary)", fontSize: "1rem" }}>{log.sets} × {log.reps} reps</span>
                    <p className="text-muted" style={{ fontSize: "0.8rem", marginTop: "0.15rem" }}>{log.weight} kg {log.duration ? `(${log.duration}m)` : ""}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card card-glass text-center text-muted" style={{ padding: "4rem 2rem" }}>
              <Info size={32} style={{ marginBottom: "0.75rem", opacity: 0.5 }} />
              <p style={{ fontSize: "1rem" }}>No workouts logged yet. Start recording your sessions.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
