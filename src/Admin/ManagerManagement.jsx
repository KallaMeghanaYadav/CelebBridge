
import React, { useState } from "react";
import "./ManagerManagement.css";

function ManagerManagement({ onBack }) {

  const [managers, setManagers] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@example.com",
      phone: "9876543210",
      celebrities: "Prabhas, Ram Charan",
      experience: "5 Years",
      status: "Active",
    },
    {
      id: 2,
      name: "Priya Reddy",
      email: "priya@example.com",
      phone: "9876543211",
      celebrities: "Samantha Ruth Prabhu",
      experience: "3 Years",
      status: "Active",
    },
    {
      id: 3,
      name: "Arjun Kumar",
      email: "arjun@example.com",
      phone: "9876543212",
      celebrities: "Allu Arjun",
      experience: "4 Years",
      status: "Inactive",
    },
    {
      id: 4,
      name: "Sneha Rao",
      email: "sneha@example.com",
      phone: "9876543213",
      celebrities: "Sai Pallavi, Sid Sriram",
      experience: "2 Years",
      status: "Active",
    },
  ]);

  const emptyForm = {
    name: "",
    email: "",
    phone: "",
    celebrities: "",
    experience: "",
    status: "Active",
  };

  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Statistics
  const totalManagers = managers.length;

  const activeManagers = managers.filter(
    manager => manager.status === "Active"
  ).length;

  const inactiveManagers = managers.filter(
    manager => manager.status === "Inactive"
  ).length;

  // Search and Filter
  const filteredManagers = managers.filter(manager => {

    const matchesSearch =
      manager.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      manager.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      manager.phone.includes(searchTerm);

    const matchesStatus =
      statusFilter === "All" || manager.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Form Input Handler
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  // Open Add Form
  const handleAdd = () => {
    setEditingId(null);
    setFormData({ ...emptyForm });
    setShowForm(true);
  };

  // Open Edit Form
  const handleEdit = (manager) => {
    setEditingId(manager.id);

    setFormData({
      name: manager.name,
      email: manager.email,
      phone: manager.phone,
      celebrities: manager.celebrities,
      experience: manager.experience,
      status: manager.status,
    });

    setShowForm(true);
  };

  // Save Manager
  const handleSubmit = (event) => {
    event.preventDefault();

    if (editingId !== null) {
      setManagers(prev =>
        prev.map(manager =>
          manager.id === editingId
            ? { ...formData, id: editingId }
            : manager
        )
      );
    } else {
      const newManager = {
        ...formData,
        id: Date.now(),
      };

      setManagers(prev => [...prev, newManager]);
    }

    setFormData({ ...emptyForm });
    setEditingId(null);
    setShowForm(false);
  };

  // Delete Manager
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this manager?"
    );

    if (confirmed) {
      setManagers(prev =>
        prev.filter(manager => manager.id !== id)
      );
    }
  };

  // Close Form
  const handleCloseForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ ...emptyForm });
  };

  return (
    <div className="manager-management-page">

      {/* HEADER */}
      <header className="manager-page-header">

        <div className="manager-header-title">

          <p className="manager-breadcrumb">
            Admin Panel / Manager Management
          </p>

          <h1>Manager Management</h1>

          <p className="manager-subtitle">
            Manage and monitor all registered celebrity managers.
          </p>

        </div>

        <button
          className="manager-back-btn"
          onClick={onBack}
          type="button"
        >
          ← Dashboard
        </button>

      </header>

      {/* STATISTICS */}
      <section className="manager-stats-grid">

        <div className="manager-stat-card">

          <div className="manager-stat-icon">💼</div>

          <div>
            <p>Total Managers</p>
            <h2>{totalManagers}</h2>
          </div>

        </div>

        <div className="manager-stat-card">

          <div className="manager-stat-icon">✅</div>

          <div>
            <p>Active Managers</p>
            <h2>{activeManagers}</h2>
          </div>

        </div>

        <div className="manager-stat-card">

          <div className="manager-stat-icon">⏸️</div>

          <div>
            <p>Inactive Managers</p>
            <h2>{inactiveManagers}</h2>
          </div>

        </div>

      </section>

      {/* MANAGER LIST */}
      <section className="manager-content-card">

        <div className="manager-content-heading">

          <div>
            <h2>Celebrity Managers</h2>
            <p>View and manage all registered managers.</p>
          </div>

          <button
            className="manager-add-btn"
            onClick={handleAdd}
            type="button"
          >
            + Add Manager
          </button>

        </div>

        {/* SEARCH AND FILTER */}
        <div className="manager-toolbar">

          <input
            type="text"
            placeholder="Search by name, email or phone..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

        </div>

        {/* MANAGER TABLE */}
        <div className="manager-table-wrapper">

          <table className="manager-table">

            <thead>
              <tr>
                <th>Manager</th>
                <th>Contact Details</th>
                <th>Assigned Celebrities</th>
                <th>Experience</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredManagers.length > 0 ? (

                filteredManagers.map(manager => (

                  <tr key={manager.id}>

                    <td>
                      <div className="manager-name-cell">

                        <div className="manager-avatar">
                          {manager.name.charAt(0).toUpperCase()}
                        </div>

                        <strong>{manager.name}</strong>

                      </div>
                    </td>

                    <td>
                      <div className="manager-contact">
                        <span>{manager.email}</span>
                        <span>{manager.phone}</span>
                      </div>
                    </td>

                    <td>
                      {manager.celebrities || "Not assigned"}
                    </td>

                    <td>{manager.experience}</td>

                    <td>
                      <span
                        className={`manager-status ${
                          manager.status === "Active"
                            ? "active"
                            : "inactive"
                        }`}
                      >
                        {manager.status}
                      </span>
                    </td>

                    <td>
                      <div className="manager-actions">

                        <button
                          className="manager-edit-btn"
                          onClick={() => handleEdit(manager)}
                          type="button"
                        >
                          Edit
                        </button>

                        <button
                          className="manager-delete-btn"
                          onClick={() => handleDelete(manager.id)}
                          type="button"
                        >
                          Delete
                        </button>

                      </div>
                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td colSpan="6" className="manager-empty">
                    No managers found.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

        <p className="manager-results">
          Showing {filteredManagers.length} of {managers.length} managers
        </p>

      </section>

      {/* ADD / EDIT MANAGER MODAL */}
      {showForm && (

        <div className="manager-modal-overlay">

          <div className="manager-modal">

            <div className="manager-modal-heading">

              <div>

                <h2>
                  {editingId !== null
                    ? "Edit Manager"
                    : "Add New Manager"}
                </h2>

                <p>
                  Enter the manager's information below.
                </p>

              </div>

              <button
                className="manager-modal-close"
                onClick={handleCloseForm}
                type="button"
              >
                ×
              </button>

            </div>

            <form onSubmit={handleSubmit}>

              <div className="manager-form-grid">

                <div className="manager-form-group">

                  <label>Manager Name *</label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter manager name"
                    required
                  />

                </div>

                <div className="manager-form-group">

                  <label>Email Address *</label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    required
                  />

                </div>

                <div className="manager-form-group">

                  <label>Phone Number *</label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    required
                  />

                </div>

                <div className="manager-form-group">

                  <label>Experience *</label>

                  <input
                    type="text"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    placeholder="Example: 3 Years"
                    required
                  />

                </div>

                <div className="manager-form-group manager-full-width">

                  <label>Assigned Celebrities</label>

                  <input
                    type="text"
                    name="celebrities"
                    value={formData.celebrities}
                    onChange={handleChange}
                    placeholder="Enter celebrity names separated by commas"
                  />

                </div>

                <div className="manager-form-group manager-full-width">

                  <label>Account Status</label>

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>

                </div>

              </div>

              {/* FORM BUTTONS */}
              <div className="manager-form-actions">

                <button
                  type="button"
                  className="manager-cancel-btn"
                  onClick={handleCloseForm}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="manager-save-btn"
                >
                  {editingId !== null
                    ? "Update Manager"
                    : "Save Manager"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* FOOTER */}
      <footer className="manager-footer">
        © 2026 CelebBridge. All Rights Reserved.
      </footer>

    </div>
  );
}

export default ManagerManagement;
