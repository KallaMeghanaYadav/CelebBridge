
import React, { useState } from "react";
import "./UserManagement.css";

function UserManagement({ onBack }) {

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "John Smith",
      email: "john@gmail.com",
      phone: "9876543210",
      role: "Shop Owner",
      status: "Active"
    },
    {
      id: 2,
      name: "Sophia Lee",
      email: "sophia@gmail.com",
      phone: "9876543211",
      role: "Celebrity",
      status: "Active"
    },
    {
      id: 3,
      name: "Ryan Carter",
      email: "ryan@gmail.com",
      phone: "9876543212",
      role: "Celebrity Manager",
      status: "Pending"
    },
    {
      id: 4,
      name: "Emma Wilson",
      email: "emma@gmail.com",
      phone: "9876543213",
      role: "Shop Owner",
      status: "Inactive"
    },
    {
      id: 5,
      name: "Alex Morgan",
      email: "alex@gmail.com",
      phone: "9876543214",
      role: "Celebrity",
      status: "Active"
    },
    {
      id: 6,
      name: "Olivia Brown",
      email: "olivia@gmail.com",
      phone: "9876543215",
      role: "Celebrity Manager",
      status: "Active"
    }
  ]);

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [selectedUser, setSelectedUser] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [message, setMessage] = useState("");

  // SEARCH AND FILTER
  const filteredUsers = users.filter((user) => {

    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());

    const matchesRole =
      roleFilter === "All" || user.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  // CHANGE USER STATUS
  const toggleStatus = (id) => {

    setUsers(users.map((user) => {

      if (user.id === id) {
        return {
          ...user,
          status: user.status === "Active" ? "Inactive" : "Active"
        };
      }

      return user;
    }));

    setMessage("User status updated successfully!");
  };

  // DELETE USER
  const deleteUser = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (confirmDelete) {
      setUsers(users.filter((user) => user.id !== id));
      setSelectedUser(null);
      setMessage("User deleted successfully!");
    }
  };

  // SAVE EDITED USER
  const saveEdit = (e) => {

    e.preventDefault();

    setUsers(users.map((user) =>
      user.id === editingUser.id ? editingUser : user
    ));

    setEditingUser(null);
    setMessage("User details updated successfully!");
  };

  // USER STATISTICS
  const activeUsers = users.filter(
    (user) => user.status === "Active"
  ).length;

  const pendingUsers = users.filter(
    (user) => user.status === "Pending"
  ).length;

  return (
    <div className="user-management">

      {/* HEADER - CENTERED */}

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
            <p>View and manage user accounts.</p>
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
            <option value="Shop Owner">Shop Owner</option>
            <option value="Celebrity">Celebrity</option>
            <option value="Celebrity Manager">Celebrity Manager</option>
          </select>

        </div>

        {/* MESSAGE */}

        {message && (
          <p className="user-message">
            {message}
          </p>
        )}

        {/* TABLE */}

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

                  <td>#{user.id}</td>

                  <td>
                    <strong>{user.name}</strong>
                    <small>{user.email}</small>
                  </td>

                  <td>{user.phone}</td>

                  <td>{user.role}</td>

                  <td>
                    <span className={`user-status ${user.status.toLowerCase()}`}>
                      {user.status}
                    </span>
                  </td>

                  <td>
                    <div className="user-actions">

                      <button
                        className="view-user"
                        title="View"
                        onClick={() => setSelectedUser(user)}
                      >
                        👁
                      </button>

                      <button
                        className="edit-user"
                        title="Edit"
                        onClick={() => setEditingUser({ ...user })}
                      >
                        ✏️
                      </button>

                      <button
                        className="toggle-user"
                        title="Change Status"
                        onClick={() => toggleStatus(user.id)}
                      >
                        {user.status === "Active" ? "⏸" : "▶"}
                      </button>

                      <button
                        className="delete-user"
                        title="Delete"
                        onClick={() => deleteUser(user.id)}
                      >
                        🗑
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

      </section>

      {/* VIEW USER MODAL */}

      {selectedUser && (

        <div className="user-modal-overlay">

          <div className="user-modal">

            <button
              className="modal-close"
              onClick={() => setSelectedUser(null)}
            >
              ×
            </button>

            <h2>User Details</h2>

            <p><strong>Name:</strong> {selectedUser.name}</p>
            <p><strong>Email:</strong> {selectedUser.email}</p>
            <p><strong>Phone:</strong> {selectedUser.phone}</p>
            <p><strong>Role:</strong> {selectedUser.role}</p>
            <p><strong>Status:</strong> {selectedUser.status}</p>

            <button
              className="modal-done"
              onClick={() => setSelectedUser(null)}
            >
              Close
            </button>

          </div>

        </div>

      )}

      {/* EDIT USER MODAL */}

      {editingUser && (

        <div className="user-modal-overlay">

          <form className="user-modal" onSubmit={saveEdit}>

            <button
              type="button"
              className="modal-close"
              onClick={() => setEditingUser(null)}
            >
              ×
            </button>

            <h2>Edit User</h2>

            <label>Full Name</label>

            <input
              value={editingUser.name}
              onChange={(e) =>
                setEditingUser({
                  ...editingUser,
                  name: e.target.value
                })
              }
              required
            />

            <label>Email Address</label>

            <input
              type="email"
              value={editingUser.email}
              onChange={(e) =>
                setEditingUser({
                  ...editingUser,
                  email: e.target.value
                })
              }
              required
            />

            <label>Phone Number</label>

            <input
              value={editingUser.phone}
              onChange={(e) =>
                setEditingUser({
                  ...editingUser,
                  phone: e.target.value
                })
              }
              required
            />

            <button type="submit" className="modal-done">
              Save Changes
            </button>

          </form>

        </div>

      )}

    </div>
  );
}

export default UserManagement;
