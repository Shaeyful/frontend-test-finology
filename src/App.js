import React, { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [company, setCompany] = useState("");

  // Fetch users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error("Failed to fetch users");
        const data = await res.json();
        setUsers(data);
        setFilteredUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // Apply filters whenever search/city/company changes
  useEffect(() => {
    let filtered = [...users];
    if (search) {
      filtered = filtered.filter((u) =>
        u.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (city) {
      filtered = filtered.filter((u) => u.address.city === city);
    }
    if (company) {
      filtered = filtered.filter((u) => u.company.name === company);
    }
    setFilteredUsers(filtered);
  }, [search, city, company, users]);

  // Clear filters
  const clearFilters = () => {
    setSearch("");
    setCity("");
    setCompany("");
  };

  if (loading) return <p>Loading users...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  const cities = [...new Set(users.map((u) => u.address.city))];
  const companies = [...new Set(users.map((u) => u.company.name))];

  return (
    <div style={{ fontFamily: "sans-serif", padding: "20px" }}>
      <h2>User Directory</h2>

      {/* Filters */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ marginRight: "10px", padding: "5px" }}
        />

        <select value={city} onChange={(e) => setCity(e.target.value)}>
          <option value="">All Cities</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          style={{ marginLeft: "10px" }}
        >
          <option value="">All Companies</option>
          {companies.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <button onClick={clearFilters} style={{ marginLeft: "10px" }}>
          Clear Filters
        </button>
      </div>

      {/* User List */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "15px",
        }}
      >
        {filteredUsers.map((u) => (
          <div
            key={u.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "15px",
              background: "#fafafa",
            }}
          >
            <h3>{u.name}</h3>
            <p>Email: {u.email}</p>
            <p>City: {u.address.city}</p>
            <p>Company: {u.company.name}</p>
            <p>Phone: {u.phone}</p>
            <p>
              Website:{" "}
              <a href={`http://${u.website}`} target="_blank" rel="noreferrer">
                {u.website}
              </a>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
