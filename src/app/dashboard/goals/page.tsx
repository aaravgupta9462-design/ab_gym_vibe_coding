"use client";

import { useEffect, useState } from "react";
import { Plus, Target, Trash2, CheckCircle2, RotateCcw, AlertCircle, Loader2 } from "lucide-react";

interface Goal {
  id: string;
  type: string;
  title: string;
  target: number;
  current: number;
  unit: string;
  deadline: string;
  status: string;
}

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form State
  const [type, setType] = useState("Weight Loss");
  const [title, setTitle] = useState("");
  const [target, setTarget] = useState("");
  const [current, setCurrent] = useState("");
  const [unit, setUnit] = useState("kg");
  const [deadline, setDeadline] = useState("");

  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    try {
      const res = await fetch("/api/goals");
      const data = await res.json();
      if (res.ok) {
        setGoals(data.goals);
      }
    } catch (err) {
      console.error("Fetch goals client error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    if (!title || !target || !current || !unit || !deadline) {
      setError("Please fill in all fields.");
      setSubmitting(false);
      return;
    }

    try {
      const res = await fetch("/api/goals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          title,
          target: parseFloat(target),
          current: parseFloat(current),
          unit,
          deadline,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setGoals([data.goal, ...goals]);
        // Reset form
        setTitle("");
        setTarget("");
        setCurrent("");
        setDeadline("");
      } else {
        setError(data.error || "Failed to create goal");
      }
    } catch (err) {
      console.error("Create goal client error:", err);
      setError("Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateProgress = async (id: string, newCurrent: number) => {
    try {
      const res = await fetch("/api/goals", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, current: newCurrent }),
      });
      if (res.ok) {
        setGoals(goals.map(g => g.id === id ? { ...g, current: newCurrent } : g));
      }
    } catch (err) {
      console.error("Update goal client error:", err);
    }
  };

  const handleUpdateStatus = async (id: string, status: string) => {
    try {
      const res = await fetch("/api/goals", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (res.ok) {
        setGoals(goals.map(g => g.id === id ? { ...g, status } : g));
      }
    } catch (err) {
      console.error("Update status client error:", err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this goal?")) return;
    try {
      const res = await fetch("/api/goals", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        setGoals(goals.filter(g => g.id !== id));
      }
    } catch (err) {
      console.error("Delete goal client error:", err);
    }
  };

  const calculatePercent = (g: Goal) => {
    if (g.target === 0) return 0;
    let pct = (g.current / g.target) * 100;
    pct = pct > 100 ? 100 : pct;
    return Math.min(Math.round(pct), 100);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
      <div>
        <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem", fontWeight: 800 }}>Fitness Goals Tracker</h1>
        <p className="text-muted">Define your fitness milestones, track daily progress metrics, and celebrate your achievements.</p>
      </div>

      <div className="grid-two-col">
        {/* Left Side: Create Goal Form */}
        <div className="card card-glass" style={{ height: "fit-content" }}>
          <h3 style={{ marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 700 }}>
            <Plus size={20} style={{ color: "var(--primary)" }} /> Add New Milestone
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

          <form onSubmit={handleCreate}>
            <div className="form-group">
              <label className="form-label">Goal Category</label>
              <select className="form-select" value={type} onChange={(e) => setType(e.target.value)}>
                <option value="Weight Loss">Weight Loss</option>
                <option value="Muscle Gain">Muscle Gain</option>
                <option value="Strength">Strength / Lift Load</option>
                <option value="Consistency">Consistency / Sessions</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Goal Title</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Bench Press PR, Target Body Fat"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div style={{ display: "flex", gap: "1rem" }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">Target</label>
                <input
                  type="number"
                  step="any"
                  className="form-input"
                  placeholder="100"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  required
                />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">Current Value</label>
                <input
                  type="number"
                  step="any"
                  className="form-input"
                  placeholder="80"
                  value={current}
                  onChange={(e) => setCurrent(e.target.value)}
                  required
                />
              </div>
              <div className="form-group" style={{ width: "80px" }}>
                <label className="form-label">Unit</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="kg"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: "2rem" }}>
              <label className="form-label">Target Deadline</label>
              <input
                type="date"
                className="form-input"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: "100%" }} disabled={submitting}>
              {submitting ? "Adding Goal..." : "Add Goal"}
            </button>
          </form>
        </div>

        {/* Right Side: Goals List */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <h3 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Active Milestones</h3>

          {loading ? (
            <div className="text-center" style={{ padding: "4rem" }}>
              <Loader2 size={32} className="animate-spin" style={{ color: "var(--primary)" }} />
            </div>
          ) : goals.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {goals.map((g) => {
                const percent = calculatePercent(g);
                const isCompleted = g.status === "COMPLETED";

                return (
                  <div key={g.id} className="card card-glass animate-fade-in" style={{
                    padding: "1.5rem 2rem",
                    borderLeft: isCompleted ? "4px solid var(--primary)" : "1px solid var(--border-color)"
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                      <div>
                        <span className="badge badge-secondary" style={{ fontSize: "0.6rem" }}>{g.type}</span>
                        <h4 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "0.25rem", textDecoration: isCompleted ? "line-through" : "none", color: isCompleted ? "var(--text-muted)" : "var(--text-primary)" }}>
                          {g.title}
                        </h4>
                        <span className="text-muted" style={{ fontSize: "0.8rem" }}>
                          Deadline: {new Date(g.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                        </span>
                      </div>
                      
                      <button onClick={() => handleDelete(g.id)} className="btn btn-outline" style={{ padding: "0.4rem", borderRadius: "var(--radius-sm)", borderColor: "transparent", color: "var(--error)" }} aria-label="Delete Goal">
                        <Trash2 size={16} />
                      </button>
                    </div>

                    {/* Progress Bar */}
                    <div style={{ marginBottom: "1.25rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", marginBottom: "0.35rem" }}>
                        <span className="text-muted">Progress: {g.current} / {g.target} {g.unit}</span>
                        <span style={{ fontWeight: 600, color: isCompleted ? "var(--primary)" : "var(--text-primary)" }}>{percent}%</span>
                      </div>
                      <div style={{ width: "100%", height: "8px", backgroundColor: "rgba(255,255,255,0.05)", borderRadius: "99px", overflow: "hidden" }}>
                        <div style={{ width: `${percent}%`, height: "100%", background: "var(--gradient-primary)", borderRadius: "99px", transition: "width var(--transition-normal)" }} />
                      </div>
                    </div>

                    {/* Quick Updates Controls */}
                    <div style={{ display: "flex", gap: "0.75rem", justifyContent: "flex-end", alignItems: "center" }}>
                      {!isCompleted ? (
                        <>
                          <button
                            onClick={() => handleUpdateProgress(g.id, Math.max(0, g.current - 1))}
                            className="btn btn-sm btn-outline"
                          >
                            -1
                          </button>
                          <button
                            onClick={() => handleUpdateProgress(g.id, g.current + 1)}
                            className="btn btn-sm btn-outline"
                          >
                            +1
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(g.id, "COMPLETED")}
                            className="btn btn-sm btn-primary"
                            style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}
                          >
                            <CheckCircle2 size={14} /> Mark Done
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => handleUpdateStatus(g.id, "IN_PROGRESS")}
                          className="btn btn-sm btn-outline"
                          style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}
                        >
                          <RotateCcw size={14} /> Reopen
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="card card-glass text-center text-muted" style={{ padding: "4rem 2rem" }}>
              <AlertCircle size={32} style={{ marginBottom: "0.75rem", opacity: 0.5 }} />
              <p style={{ fontSize: "1rem" }}>No fitness goals defined yet. Fill out the form to set your targets.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
