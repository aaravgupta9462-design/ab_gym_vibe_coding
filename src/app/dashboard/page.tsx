import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import Link from "next/link";
import { PlusCircle, Target, TrendingUp, Dumbbell, Calendar } from "lucide-react";

export const revalidate = 0; // Ensure fresh dashboard metrics on load

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  if (!userId) {
    return null;
  }

  // Fetch metrics and recent logs in parallel
  const [membership, goalsCount, logsCount, lastProgress, recentLogs] = await Promise.all([
    db.membership.findFirst({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: { plan: true },
    }),
    db.fitnessGoal.count({
      where: { userId, status: "IN_PROGRESS" },
    }),
    db.workoutLog.count({
      where: { userId },
    }),
    db.progressEntry.findFirst({
      where: { userId, NOT: { weight: null } },
      orderBy: { date: "desc" },
    }),
    db.workoutLog.findMany({
      where: { userId },
      take: 5,
      orderBy: { date: "desc" },
      include: { exercise: true },
    }),
  ]);

  const hasActiveMembership = membership && membership.status === "ACTIVE";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
      {/* Welcome Banner */}
      <div className="card card-gradient animate-fade-in" style={{ padding: "2.5rem" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem", fontWeight: 800 }}>Welcome Back, {session?.user?.name || "Athlete"}!</h1>
        <p className="text-muted" style={{ maxWidth: "600px" }}>
          Ready to crush your goals today? Track your workouts, log metrics, and stay consistent across any of our hubs.
        </p>
      </div>

      {/* Summary Grid */}
      <div className="grid-responsive" style={{ gap: "1.5rem" }}>
        {/* Card 1: Membership */}
        <div className="card card-glass" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <span className="text-muted" style={{ fontSize: "0.85rem", fontWeight: 600, textTransform: "uppercase" }}>Membership Status</span>
          {hasActiveMembership ? (
            <div>
              <h2 style={{ fontSize: "1.6rem", color: "var(--primary)", fontWeight: 700 }}>{membership.plan.tier} Tier</h2>
              <p className="text-muted" style={{ fontSize: "0.85rem", marginTop: "0.25rem" }}>Card: {membership.cardNumber}</p>
            </div>
          ) : (
            <div>
              <h2 style={{ fontSize: "1.6rem", color: "var(--error)", fontWeight: 700 }}>No Active Plan</h2>
              <Link href="/#pricing" style={{ fontSize: "0.85rem", color: "var(--secondary)", display: "inline-flex", alignItems: "center", gap: "0.25rem", marginTop: "0.5rem" }}>
                Browse Plans →
              </Link>
            </div>
          )}
        </div>

        {/* Card 2: Active Goals */}
        <div className="card card-glass" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <span className="text-muted" style={{ fontSize: "0.85rem", fontWeight: 600, textTransform: "uppercase" }}>Active Goals</span>
          <div>
            <h2 style={{ fontSize: "1.6rem", fontWeight: 700 }}>{goalsCount} Goal{goalsCount === 1 ? "" : "s"}</h2>
            <Link href="/dashboard/goals" style={{ fontSize: "0.85rem", color: "var(--primary)", display: "inline-flex", alignItems: "center", gap: "0.25rem", marginTop: "0.5rem" }}>
              Manage Goals →
            </Link>
          </div>
        </div>

        {/* Card 3: Workouts Logged */}
        <div className="card card-glass" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <span className="text-muted" style={{ fontSize: "0.85rem", fontWeight: 600, textTransform: "uppercase" }}>Total Logged Sets</span>
          <div>
            <h2 style={{ fontSize: "1.6rem", fontWeight: 700 }}>{logsCount} Record{logsCount === 1 ? "" : "s"}</h2>
            <Link href="/dashboard/log" style={{ fontSize: "0.85rem", color: "var(--secondary)", display: "inline-flex", alignItems: "center", gap: "0.25rem", marginTop: "0.5rem" }}>
              Open Logger →
            </Link>
          </div>
        </div>

        {/* Card 4: Weight Entry */}
        <div className="card card-glass" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <span className="text-muted" style={{ fontSize: "0.85rem", fontWeight: 600, textTransform: "uppercase" }}>Latest Weight</span>
          <div>
            <h2 style={{ fontSize: "1.6rem", fontWeight: 700 }}>{lastProgress?.weight ? `${lastProgress.weight} kg` : "N/A"}</h2>
            <Link href="/dashboard/progress" style={{ fontSize: "0.85rem", color: "var(--primary)", display: "inline-flex", alignItems: "center", gap: "0.25rem", marginTop: "0.5rem" }}>
              Update Metrics →
            </Link>
          </div>
        </div>
      </div>

      <div className="grid-two-col">
        {/* Left Side: Recent Workout Logs */}
        <div className="card card-glass" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <h3 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Recent Workout Activity</h3>
          
          {recentLogs.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {recentLogs.map((log) => (
                <div key={log.id} style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "1rem",
                  background: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "var(--radius-md)"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <div style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "var(--radius-sm)",
                      backgroundColor: "rgba(6, 182, 212, 0.1)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}>
                      <Dumbbell size={18} style={{ color: "var(--secondary)" }} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: "0.95rem", fontWeight: 600 }}>{log.exercise.name}</h4>
                      <p className="text-muted" style={{ fontSize: "0.8rem", display: "flex", alignItems: "center", gap: "0.25rem" }}>
                        <Calendar size={12} /> {new Date(log.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                      </p>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <span style={{ fontWeight: 600, color: "var(--text-primary)", fontSize: "0.95rem" }}>{log.sets} sets × {log.reps} reps</span>
                    <p className="text-muted" style={{ fontSize: "0.8rem" }}>{log.weight} kg</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-muted" style={{ padding: "3rem 1.5rem" }}>
              <Dumbbell size={32} style={{ marginBottom: "0.75rem", opacity: 0.5 }} />
              <p style={{ fontSize: "0.95rem" }}>No workouts logged yet. Start recording your sessions.</p>
              <Link href="/dashboard/log" className="btn btn-sm btn-outline" style={{ marginTop: "1rem" }}>
                Log First Set
              </Link>
            </div>
          )}
        </div>

        {/* Right Side: Quick Action Links */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <h3 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Quick Actions</h3>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <Link href="/dashboard/log" className="card card-glass hover-scale" style={{ padding: "1.25rem 1.5rem", display: "flex", alignItems: "center", gap: "1rem" }}>
              <PlusCircle size={24} style={{ color: "var(--primary)" }} />
              <div>
                <h4 style={{ fontSize: "1.05rem", fontWeight: 600 }}>Log New Workout</h4>
                <p className="text-muted" style={{ fontSize: "0.8rem" }}>Record exercises, sets, and weights</p>
              </div>
            </Link>

            <Link href="/dashboard/progress" className="card card-glass hover-scale" style={{ padding: "1.25rem 1.5rem", display: "flex", alignItems: "center", gap: "1rem" }}>
              <TrendingUp size={24} style={{ color: "var(--secondary)" }} />
              <div>
                <h4 style={{ fontSize: "1.05rem", fontWeight: 600 }}>Update Biometrics</h4>
                <p className="text-muted" style={{ fontSize: "0.8rem" }}>Record current weight and body metrics</p>
              </div>
            </Link>

            <Link href="/locations" className="card card-glass hover-scale" style={{ padding: "1.25rem 1.5rem", display: "flex", alignItems: "center", gap: "1rem" }}>
              <Target size={24} style={{ color: "var(--primary)" }} />
              <div>
                <h4 style={{ fontSize: "1.05rem", fontWeight: 600 }}>Franchise Centers</h4>
                <p className="text-muted" style={{ fontSize: "0.8rem" }}>Locate centers and view opening timings</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
