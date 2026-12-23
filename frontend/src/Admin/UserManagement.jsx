
import React, { useEffect, useState } from "react";
import "./UserManagement.css";

function UserManagement({ onBack }) {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH USERS FROM SUPABASE
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/admin/users");
        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message ||
            result.error ||
            "Unable to retrieve users."
          );
        }

        const fetchedUsers =
          result.users ||
          result.data?.users ||
          [];

        setUsers(fetchedUsers);
      } catch (err) {
        console.error("Fetch users error:", err);
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // SEARCH AND FILTER
  const filteredUsers = users.filter((user) => {
    const name = (user.name || "").toLowerCase();
    const email = (user.email || "").toLowerCase();

    const matchesSearch =
      name.includes(search.toLowerCase()) ||
      email.includes(search.toLowerCase());

    const matchesRole =
      roleFilter === "All" || user.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  // USER STATISTICS
  const activeUsers = users.filter(
    (user) => user.status === "Active"
  ).length;

  const pendingUsers = users.filter(
    (user) => user.status === "Pending"
  ).length;

  // FORMAT ROLE
  const formatRole = (role) => {
    if (!role) return "—";
    return role.charAt(0).toUpperCase() + role.slice(1);
  };

  return (
    <div className="user-management">

      {/* HEADER */}
      <header className="user-page-header">

        <div className="user-management-heading">
          <p className="user-breadcrumb">
            Admin Panel / User Management
          </p>

          <h1>User Management</h1>

          <p className="user-header-description">
            Manage and monitor all registered CelebBridge users.
          </p>
        </div>

        <button
          className="user-back-button"
          onClick={onBack}
          type="button"
        >
          ← Dashboard
        </button>

      </header>

      {/* STATISTICS */}
      <section className="user-stat-grid">

        <div className="user-stat-card">
          <span>👥</span>
          <p>Total Users</p>
          <h2>{users.length}</h2>
        </div>

        <div className="user-stat-card">
          <span>🟢</span>
          <p>Active Users</p>
          <h2>{activeUsers}</h2>
        </div>

        <div className="user-stat-card">
          <span>⏳</span>
          <p>Pending Users</p>
          <h2>{pendingUsers}</h2>
        </div>

      </section>

      {/* USER TABLE */}
      <section className="user-table-container">

        <div className="user-table-heading">

          <div>
            <h2>Registered Users</h2>
            <p>View all registered accounts.</p>
          </div>

          <span className="user-count">
            {filteredUsers.length} Users
          </span>

        </div>

        {/* SEARCH AND FILTER */}
        <div className="user-filters">

          <input
            type="text"
            placeholder="🔍 Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="All">All Roles</option>
            <option value="user">User</option>
            <option value="celebrity">Celebrity</option>
            <option value="admin">Admin</option>
          </select>

        </div>

        {/* LOADING */}
        {loading && (
          <p className="user-message">
            Loading registered users...
          </p>
        )}

        {/* ERROR */}
        {error && (
          <p className="user-message">
            {error}
          </p>
        )}

        {/* TABLE */}
        {!loading && !error && (
          <div className="user-table-scroll">

            <table className="user-table">

              <thead>
                <tr>
                  <th>ID</th>
                  <th>User Details</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {filteredUsers.map((user) => (

                  <tr key={user.id}>

                    <td>
                      #{user.id?.slice(0, 8) || "—"}
                    </td>

                    <td>
                      <strong>{user.name || "Not provided"}</strong>
                      <small>{user.email || "—"}</small>
                    </td>

                    <td>{user.phone || "—"}</td>

                    <td>{formatRole(user.role)}</td>

                    <td>
                      <span
                        className={`user-status ${(user.status || "unknown").toLowerCase()}`}
                      >
                        {user.status || "Unknown"}
                      </span>
                    </td>

                    <td>
                      <div className="user-actions">
                        <button
                          className="view-user"
                          title="View User"
                          type="button"
                          onClick={() => setSelectedUser(user)}
                        >
                          👁
                        </button>
                      </div>
                    </td>

                  </tr>

                ))}

                {filteredUsers.length === 0 && (
                  <tr>
                    <td colSpan="6" className="no-users">
                      No users found.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>
        )}

      </section>

      {/* VIEW USER MODAL */}
      {selectedUser && (

        <div className="user-modal-overlay">

          <div className="user-modal">

            <button
              className="modal-close"
              type="button"
              onClick={() => setSelectedUser(null)}
            >
              ×
            </button>

            <h2>User Details</h2>

            <p><strong>Name:</strong> {selectedUser.name || "Not provided"}</p>
            <p><strong>Email:</strong> {selectedUser.email || "—"}</p>
            <p><strong>Phone:</strong> {selectedUser.phone || "—"}</p>
            <p><strong>Role:</strong> {formatRole(selectedUser.role)}</p>
            <p><strong>Status:</strong> {selectedUser.status || "Unknown"}</p>
            <p><strong>User ID:</strong> {selectedUser.id}</p>

            <button
              className="modal-done"
              type="button"
              onClick={() => setSelectedUser(null)}
            >
              Close
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default UserManagement;
