
import { useCallback, useEffect, useState } from "react";
import { getDashboardData } from "../services/dashboardApi";
import QuickAdd from "./QuickAdd";

export default function DashboardOverview() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async () => {
    try {
      setError("");
      const result = await getDashboardData();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  if (loading) return <p>Loading dashboard...</p>;

  if (error) {
    return (
      <section>
        <p role="alert">{error}</p>
        <button onClick={loadDashboard}>Retry</button>
      </section>
    );
  }

  const stats = [
    { label: "Total Companies", value: data.totalCompanies },
    { label: "Total Tasks", value: data.totalTasks },
    { label: "Completed Tasks", value: data.completedTasks },
    { label: "Pending Tasks", value: data.pendingTasks },
    { label: "In Progress", value: data.inProgressTasks }
  ];

  const activity = [
    ...data.tasks.map(item => ({
      id: `task-${item.id}`,
      title: item.title,
      type: "Task",
      status: item.status,
      date: item.created_at
    })),
    ...data.companies.map(item => ({
      id: `company-${item.id}`,
      title: item.name,
      type: "Company",
      status: item.status,
      date: item.created_at
    }))
  ]
    .sort((a, b) => {
      const dateA = new Date(a.date).getTime() || 0;
      const dateB = new Date(b.date).getTime() || 0;
      return dateB - dateA;
    })
    .slice(0, 8);

  return (
    <main className="dashboard-overview">
      <header className="dashboard-header">
        <div>
          <h1>Business Command Center</h1>
          <p>Business operations at a glance</p>
        </div>

        <button onClick={loadDashboard}>
          Refresh Dashboard
        </button>
      </header>

      <section className="stats-grid">
        {stats.map(stat => (
          <article className="stat-card" key={stat.label}>
            <p>{stat.label}</p>
            <h2>{stat.value}</h2>
          </article>
        ))}
      </section>

      <QuickAdd onAdded={loadDashboard} />

      <section className="recent-activity">
        <h2>Recent Activity</h2>

        {activity.length === 0 ? (
          <p>No recent activity available.</p>
        ) : (
          activity.map(item => (
            <article key={item.id} className="activity-card">
              <div>
                <h3>{item.title}</h3>
                <p>{item.type}</p>
              </div>

              <span>{item.status}</span>
            </article>
          ))
        )}
      </section>
    </main>
  );
}
import "./Dashboard.css";
