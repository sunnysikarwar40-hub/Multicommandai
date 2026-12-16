
const API_URL = "http://localhost:5000/api";

export async function getCompanies() {
  const response = await fetch(`${API_URL}/companies`);

  if (!response.ok) {
    throw new Error("Unable to load companies");
  }

  return response.json();
}

export async function createCompany(company) {
  const response = await fetch(`${API_URL}/companies`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(company)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Unable to create company");
  }

  return data;
}

export async function updateCompany(id, company) {
  const response = await fetch(`${API_URL}/companies/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(company)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Unable to update company");
  }

  return data;
}

export async function deleteCompany(id) {
  const response = await fetch(`${API_URL}/companies/${id}`, {
    method: "DELETE"
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Unable to delete company");
  }

  return data;
}
