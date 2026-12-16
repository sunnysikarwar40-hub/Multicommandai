
import { useEffect, useState } from "react";
import {
  getCompanies,
  createCompany,
  updateCompany,
  deleteCompany
} from "../services/companyApi";

export default function CompanyManager() {
  const [companies, setCompanies] = useState([]);
  const [name, setName] = useState("");
  const [industry, setIndustry] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadCompanies() {
    try {
      setError("");
      const data = await getCompanies();
      setCompanies(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCompanies();
  }, []);

  function resetForm() {
    setName("");
    setIndustry("");
    setEmail("");
    setPhone("");
    setAddress("");
    setEditingId(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const company = {
      name,
      industry,
      email,
      phone,
      address,
      status: "Active"
    };

    try {
      if (editingId) {
        await updateCompany(editingId, company);
      } else {
        await createCompany(company);
      }

      resetForm();
      await loadCompanies();
    } catch (err) {
      setError(err.message);
    }
  }

  function handleEdit(company) {
    setEditingId(company.id);
    setName(company.name);
    setIndustry(company.industry);
    setEmail(company.email);
    setPhone(company.phone);
    setAddress(company.address);
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this company?")) return;

    try {
      await deleteCompany(id);
      await loadCompanies();
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <p>Loading companies...</p>;

  return (
    <section className="company-manager">
      <h2>Company Management</h2>

      {error && <p role="alert">{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Company Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />

        <input
          placeholder="Industry"
          value={industry}
          onChange={e => setIndustry(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          placeholder="Phone"
          value={phone}
          onChange={e => setPhone(e.target.value)}
        />

        <input
          placeholder="Address"
          value={address}
          onChange={e => setAddress(e.target.value)}
        />

        <button type="submit">
          {editingId ? "Update Company" : "Add Company"}
        </button>

        {editingId && (
          <button type="button" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>

      <h3>Registered Companies ({companies.length})</h3>

      {companies.length === 0 ? (
        <p>No companies registered yet.</p>
      ) : (
        companies.map(company => (
          <article key={company.id} className="company-card">
            <h3>{company.name}</h3>
            <p>{company.industry}</p>
            <p>{company.email}</p>
            <p>{company.phone}</p>
            <p>{company.address}</p>
            <p>Status: {company.status}</p>

            <button onClick={() => handleEdit(company)}>
              Edit
            </button>

            <button onClick={() => handleDelete(company.id)}>
              Delete
            </button>
          </article>
        ))
      )}
    </section>
  );
}
