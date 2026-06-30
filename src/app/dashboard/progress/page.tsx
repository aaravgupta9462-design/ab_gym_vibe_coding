"use client";

import { useEffect, useState } from "react";
import { Plus, TrendingUp, Calendar, AlertCircle, Loader2 } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface ProgressEntry {
  id: string;
  weight: number | null;
  bodyFat: number | null;
  chest: number | null;
  waist: number | null;
  hips: number | null;
  biceps: number | null;
  thighs: number | null;
  notes: string | null;
  date: string;
}

export default function ProgressPage() {
  const [progress, setProgress] = useState<ProgressEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form State
  const [weight, setWeight] = useState("");
  const [bodyFat, setBodyFat] = useState("");
  const [chest, setChest] = useState("");
  const [waist, setWaist] = useState("");
  const [hips, setHips] = useState("");
  const [biceps, setBiceps] = useState("");
  const [thighs, setThighs] = useState("");
  const [notes, setNotes] = useState("");
  const [date, setDate] = useState(new Date().toISOString().substring(0, 10));

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    try {
      const res = await fetch("/api/progress");
      const data = await res.json();
      if (res.ok) {
        setProgress(data.progress);
      }
    } catch (err) {
      console.error("Progress fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    if (!weight && !bodyFat && !chest && !waist && !hips && !biceps && !thighs) {
      setError("Please record at least one metric.");
      setSubmitting(false);
      return;
    }

    try {
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          weight: weight ? parseFloat(weight) : null,
          bodyFat: bodyFat ? parseFloat(bodyFat) : null,
          chest: chest ? parseFloat(chest) : null,
          waist: waist ? parseFloat(waist) : null,
          hips: hips ? parseFloat(hips) : null,
          biceps: biceps ? parseFloat(biceps) : null,
          thighs: thighs ? parseFloat(thighs) : null,
          notes,
          date,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setProgress([data.progress, ...progress]);
        // Reset form inputs
        setWeight("");
        setBodyFat("");
        setChest("");
        setWaist("");
        setHips("");
        setBiceps("");
        setThighs("");
        setNotes("");
      } else {
        setError(data.error || "Failed to log progress");
      }
    } catch (err) {
      console.error("Progress submit error:", err);
      setError("Something went wrong");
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

  // Format progress logs for charting (sorted chronologically)
  const chartData = [...progress]
    .reverse()
    .filter((entry) => entry.weight !== null || entry.bodyFat !== null)
    .map((entry) => ({
      date: new Date(entry.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
      weight: entry.weight || undefined,
      bodyFat: entry.bodyFat || undefined,
    }));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
      <div>
        <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem", fontWeight: 800 }}>Progress Tracker</h1>
        <p className="text-muted">Analyze your physical body transformations, log weight and measurements over time.</p>
      </div>

      {/* Chart Section */}
      {progress.length > 0 && chartData.length > 0 && (
        <div className="card card-glass" style={{ padding: "2rem" }}>
          <h3 style={{ marginBottom: "1.5rem", fontWeight: 700 }}>Weight & Body Fat Trends</h3>
          <div style={{ width: "100%", height: 320 }}>
            <ResponsiveContainer>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="date" stroke="var(--text-muted)" fontSize={12} />
                <YAxis yAxisId="left" stroke="var(--primary)" fontSize={12} label={{ value: 'Weight (kg)', angle: -90, position: 'insideLeft', fill: 'var(--text-muted)' }} />
                <YAxis yAxisId="right" orientation="right" stroke="var(--secondary)" fontSize={12} label={{ value: 'Body Fat (%)', angle: 90, position: 'insideRight', fill: 'var(--text-muted)' }} />
                <Tooltip contentStyle={{ backgroundColor: "#18181b", borderColor: "var(--border-color)", color: "var(--text-primary)" }} />
                <Line yAxisId="left" type="monotone" dataKey="weight" stroke="var(--primary)" strokeWidth={2.5} activeDot={{ r: 8 }} name="Weight (kg)" connectNulls />
                <Line yAxisId="right" type="monotone" dataKey="bodyFat" stroke="var(--secondary)" strokeWidth={2.5} name="Body Fat (%)" connectNulls />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      <div className="grid-two-col">
        {/* Left Column: Form */}
        <div className="card card-glass" style={{ height: "fit-content" }}>
          <h3 style={{ marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 700 }}>
            <Plus size={20} style={{ color: "var(--primary)" }} /> Update Biometrics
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
            <div style={{ display: "flex", gap: "1rem" }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label" htmlFor="weight">Weight (kg)</label>
                <input
                  id="weight"
                  type="number"
                  step="0.1"
                  min="0"
                  className="form-input"
                  placeholder="e.g. 74.5"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label" htmlFor="bodyfat">Body Fat (%)</label>
                <input
                  id="bodyfat"
                  type="number"
                  step="0.1"
                  min="0"
                  className="form-input"
                  placeholder="e.g. 14.2"
                  value={bodyFat}
                  onChange={(e) => setBodyFat(e.target.value)}
                />
              </div>
            </div>

            <div style={{ display: "flex", gap: "1rem" }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label" htmlFor="chest">Chest (in)</label>
                <input
                  id="chest"
                  type="number"
                  step="0.1"
                  min="0"
                  className="form-input"
                  placeholder="e.g. 40"
                  value={chest}
                  onChange={(e) => setChest(e.target.value)}
                />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label" htmlFor="waist">Waist (in)</label>
                <input
                  id="waist"
                  type="number"
                  step="0.1"
                  min="0"
                  className="form-input"
                  placeholder="e.g. 32"
                  value={waist}
                  onChange={(e) => setWaist(e.target.value)}
                />
              </div>
            </div>

            <div style={{ display: "flex", gap: "1rem" }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label" htmlFor="biceps">Biceps (in)</label>
                <input
                  id="biceps"
                  type="number"
                  step="0.1"
                  min="0"
                  className="form-input"
                  placeholder="e.g. 15"
                  value={biceps}
                  onChange={(e) => setBiceps(e.target.value)}
                />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label" htmlFor="thighs">Thighs (in)</label>
                <input
                  id="thighs"
                  type="number"
                  step="0.1"
                  min="0"
                  className="form-input"
                  placeholder="e.g. 22"
                  value={thighs}
                  onChange={(e) => setThighs(e.target.value)}
                />
              </div>
            </div>

            <div style={{ display: "flex", gap: "1rem" }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label" htmlFor="hips">Hips (in)</label>
                <input
                  id="hips"
                  type="number"
                  step="0.1"
                  min="0"
                  className="form-input"
                  placeholder="e.g. 38"
                  value={hips}
                  onChange={(e) => setHips(e.target.value)}
                />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label" htmlFor="date">Log Date</label>
                <input
                  id="date"
                  type="date"
                  className="form-input"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: "2rem" }}>
              <label className="form-label" htmlFor="notes">Notes</label>
              <input
                id="notes"
                type="text"
                className="form-input"
                placeholder="e.g. Morning weighing, fasted state"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: "100%" }} disabled={submitting}>
              {submitting ? "Saving Entry..." : "Save Biometrics"}
            </button>
          </form>
        </div>

        {/* Right Column: History List */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <h3 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Biometric Logs History</h3>

          {loading ? (
            <div className="text-center" style={{ padding: "4rem" }}>
              <Loader2 size={32} className="animate-spin" style={{ color: "var(--primary)" }} />
            </div>
          ) : progress.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", maxHeight: "600px", overflowY: "auto", paddingRight: "0.25rem" }}>
              {progress.map((entry) => (
                <div key={entry.id} style={{
                  display: "flex",
                  flexDirection: "column",
                  padding: "1.25rem 1.5rem",
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "var(--radius-md)",
                  gap: "0.75rem"
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.03)", paddingBottom: "0.5rem" }}>
                    <span style={{ fontSize: "0.85rem", fontWeight: 600, display: "flex", alignItems: "center", gap: "0.25rem" }}>
                      <Calendar size={12} style={{ color: "var(--primary)" }} /> {formatDate(entry.date)}
                    </span>
                    {entry.notes && (
                      <span className="text-muted" style={{ fontSize: "0.75rem", fontStyle: "italic" }}>
                        {entry.notes}
                      </span>
                    )}
                  </div>

                  <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "1rem",
                    fontSize: "0.85rem"
                  }}>
                    {entry.weight !== null && (
                      <div>
                        <span className="text-muted" style={{ display: "block", fontSize: "0.7rem", textTransform: "uppercase" }}>Weight</span>
                        <strong style={{ color: "var(--primary)" }}>{entry.weight} kg</strong>
                      </div>
                    )}
                    {entry.bodyFat !== null && (
                      <div>
                        <span className="text-muted" style={{ display: "block", fontSize: "0.7rem", textTransform: "uppercase" }}>Body Fat</span>
                        <strong style={{ color: "var(--secondary)" }}>{entry.bodyFat}%</strong>
                      </div>
                    )}
                    {entry.chest !== null && (
                      <div>
                        <span className="text-muted" style={{ display: "block", fontSize: "0.7rem", textTransform: "uppercase" }}>Chest</span>
                        <strong>{entry.chest} in</strong>
                      </div>
                    )}
                    {entry.waist !== null && (
                      <div>
                        <span className="text-muted" style={{ display: "block", fontSize: "0.7rem", textTransform: "uppercase" }}>Waist</span>
                        <strong>{entry.waist} in</strong>
                      </div>
                    )}
                    {entry.biceps !== null && (
                      <div>
                        <span className="text-muted" style={{ display: "block", fontSize: "0.7rem", textTransform: "uppercase" }}>Biceps</span>
                        <strong>{entry.biceps} in</strong>
                      </div>
                    )}
                    {entry.thighs !== null && (
                      <div>
                        <span className="text-muted" style={{ display: "block", fontSize: "0.7rem", textTransform: "uppercase" }}>Thighs</span>
                        <strong>{entry.thighs} in</strong>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card card-glass text-center text-muted" style={{ padding: "4rem 2rem" }}>
              <AlertCircle size={32} style={{ marginBottom: "0.75rem", opacity: 0.5 }} />
              <p style={{ fontSize: "1rem" }}>No biometric history recorded yet. Enter your metrics on the left.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
