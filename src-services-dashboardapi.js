
const API_URL = "http://localhost:5000/api";

async function fetchData(endpoint) {
  const response = await fetch(`${API_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error(`Failed to load ${endpoint}`);
  }

  return response.json();
}

export async function getDashboardData() {
  const [tasks, companies] = await Promise.all([
    fetchData("/tasks"),
    fetchData("/companies")
  ]);

  const completed = tasks.filter(
    task => task.status === "Completed"
  ).length;

  const pending = tasks.filter(
    task => task.status === "Pending"
  ).length;

  const inProgress = tasks.filter(
    task => task.status === "In Progress"
  ).length;

  return {
    totalTasks: tasks.length,
    completedTasks: completed,
    pendingTasks: pending,
    inProgressTasks: inProgress,
    totalCompanies: companies.length,
    tasks,
    companies
  };
}
