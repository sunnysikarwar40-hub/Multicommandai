
import React, { useEffect, useState } from "react";
import "./DashboardOverview.css";

const readData = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
};

export default function DashboardOverview() {
  const [tasks, setTasks] = useState(() => readData("bcc_tasks"));
  const [notes, setNotes] = useState(() => readData("bcc_notes"));

  useEffect(() => {
    const refreshDashboard = () => {
      setTasks(readData("bcc_tasks"));
      setNotes(readData("bcc_notes"));
    };

    window.addEventListener("bcc-data-updated", refreshDashboard);
    window.addEventListener("storage", refreshDashboard);

    return () => {
      window.removeEventListener("bcc-data-updated", refreshDashboard);
      window.removeEventListener("storage", refreshDashboard);
    };
  }, []);

  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;

  const completionRate = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const companies = [
    "Pure Reach Connect",
    "MarketPlusAI",
    "MetaX",
  ];

  return (
    <section className="dashboard-overview">
      <div className="overview-heading">
        <div>
          <h2>Business Overview</h2>
          <p>Your current workspace activity at a glance.</p>
        </div>
        <span className="overview-live">Live Overview</span>
      </div>

      <div className="overview-grid">
        <div className="overview-card">
          <span>Total Tasks</span>
          <strong>{tasks.length}</strong>
          <small>All assigned tasks</small>
        </div>

        <div className="overview-card">
          <span>Pending Tasks</span>
          <strong>{pending}</strong>
          <small>Tasks awaiting completion</small>
        </div>

        <div className="overview-card">
          <span>Completed Tasks</span>
          <strong>{completed}</strong>
          <small>Successfully completed</small>
        </div>

        <div className="overview-card">
          <span>Total Notes</span>
          <strong>{notes.length}</strong>
          <small>Saved business notes</small>
        </div>
      </div>

      <div className="overview-details">
        <div className="overview-panel">
          <h3>Task Completion</h3>

          <div className="completion-info">
            <strong>{completionRate}%</strong>
            <span>{completed} of {tasks.length} completed</span>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${completionRate}%` }}
            />
          </div>

          <p>Completion rate across all tasks.</p>
        </div>

        <div className="overview-panel">
          <h3>Company Activity</h3>

          {companies.map((company) => {
            const companyTasks = tasks.filter(
              (task) => task.company === company
            );

            const companyCompleted = companyTasks.filter(
              (task) => task.completed
            ).length;

            return (
              <div className="company-activity" key={company}>
                <div className="company-activity-heading">
                  <span>{company}</span>
                  <strong>{companyTasks.length}</strong>
                </div>

                <div className="company-progress-track">
                  <div
                    className="company-progress-fill"
                    style={{
                      width: companyTasks.length
                        ? `${(companyCompleted / companyTasks.length) * 100}%`
                        : "0%",
                    }}
                  />
                </div>

                <small>
                  {companyCompleted} completed ·{" "}
                  {companyTasks.length - companyCompleted} pending
                </small>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
<div className="stats-grid">
  <div className="stat-card">
    <span className="stat-label">Total Tasks</span>
    <h2>{totalTasks}</h2>
    <p>All tasks created</p>
  </div>

  <div className="stat-card">
    <span className="stat-label">Pending Tasks</span>
    <h2>{pendingTasks}</h2>
    <p>Tasks awaiting completion</p>
  </div>

  <div className="stat-card">
    <span className="stat-label">Completed Tasks</span>
    <h2>{completedTasks}</h2>
    <p>Tasks successfully completed</p>
  </div>

  <div className="stat-card">
    <span className="stat-label">Total Notes</span>
    <h2>{totalNotes}</h2>
    <p>Saved notes</p>
  </div>
</div>
