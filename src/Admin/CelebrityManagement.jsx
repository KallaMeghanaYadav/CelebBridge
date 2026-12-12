
import React, { useState } from "react";
import "./CelebrityManagement.css";

const initialCelebrities = [
  {
    id: 1,
    name: "Prabhas",
    category: "Actor",
    location: "Not specified",
    experience: "Telugu Cinema",
    price: "Contact for pricing",
    availability: "Contact for availability",
    status: "Active",
    description: "Popular Telugu film actor."
  },
  {
    id: 2,
    name: "Samantha Ruth Prabhu",
    category: "Actress",
    location: "Not specified",
    experience: "Telugu Cinema",
    price: "Contact for pricing",
    availability: "Contact for availability",
    status: "Active",
    description: "Popular Telugu film actress."
  },
  {
    id: 3,
    name: "Sid Sriram",
    category: "Singer",
    location: "Not specified",
    experience: "Playback Singer",
    price: "Contact for pricing",
    availability: "Contact for availability",
    status: "Active",
    description: "Popular playback singer."
  },
  {
    id: 4,
    name: "Aata Sandeep",
    category: "Dancer",
    location: "Not specified",
    experience: "Professional Dancer",
    price: "Contact for pricing",
    availability: "Contact for availability",
    status: "Active",
    description: "Telugu dancer and performer."
  },
  {
    id: 5,
    name: "Deepthi Sunaina",
    category: "Influencer",
    location: "Not specified",
    experience: "Digital Creator",
    price: "Contact for pricing",
    availability: "Contact for availability",
    status: "Inactive",
    description: "Digital content creator."
  }
];

const emptyForm = {
  name: "",
  category: "",
  location: "",
  experience: "",
  price: "",
  availability: "",
  status: "Active",
  description: ""
};

function CelebrityManagement({ onBack }) {
  const [celebrities, setCelebrities] = useState(initialCelebrities);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const [message, setMessage] = useState("");

  const categories = [
    "Actor",
    "Actress",
    "Singer",
    "Dancer",
    "Influencer"
  ];

  // =================================
  // SEARCH AND FILTER
  // =================================

  const filteredCelebrities = celebrities.filter((celebrity) => {
    const matchesSearch = celebrity.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      celebrity.category === selectedCategory;

    const matchesStatus =
      selectedStatus === "All" ||
      celebrity.status === selectedStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  // =================================
  // STATISTICS
  // =================================

  const activeCount = celebrities.filter(
    (item) => item.status === "Active"
  ).length;

  const inactiveCount = celebrities.filter(
    (item) => item.status === "Inactive"
  ).length;

  // =================================
  // OPEN ADD FORM
  // =================================

  const handleAddCelebrity = () => {
    setEditingId(null);
    setFormData({ ...emptyForm });
    setShowForm(true);
    setMessage("");
  };

  // =================================
  // OPEN EDIT FORM
  // =================================

  const handleEditCelebrity = (celebrity) => {
    setEditingId(celebrity.id);
    setFormData({
      name: celebrity.name,
      category: celebrity.category,
      location: celebrity.location,
      experience: celebrity.experience,
      price: celebrity.price,
      availability: celebrity.availability,
      status: celebrity.status,
      description: celebrity.description
    });

    setShowForm(true);
    setMessage("");
  };

  // =================================
  // HANDLE INPUT CHANGE
  // =================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // =================================
  // SAVE CELEBRITY
  // =================================

  const handleSubmit = (event) => {
    event.preventDefault();

    if (editingId !== null) {
      setCelebrities((previous) =>
        previous.map((celebrity) =>
          celebrity.id === editingId
            ? {
                ...formData,
                id: editingId
              }
            : celebrity
        )
      );

      setMessage("Celebrity details updated successfully!");
    } else {
      const newCelebrity = {
        ...formData,
        id: Date.now()
      };

      setCelebrities((previous) => [
        newCelebrity,
        ...previous
      ]);

      setMessage("New celebrity added successfully!");
    }

    setShowForm(false);
    setEditingId(null);
    setFormData({ ...emptyForm });
  };

  // =================================
  // DELETE CELEBRITY
  // =================================

  const handleDeleteCelebrity = (id) => {
    const shouldDelete = window.confirm(
      "Are you sure you want to delete this celebrity?"
    );

    if (!shouldDelete) return;

    setCelebrities((previous) =>
      previous.filter((celebrity) => celebrity.id !== id)
    );

    setMessage("Celebrity deleted successfully!");
  };

  // =================================
  // CLOSE FORM
  // =================================

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ ...emptyForm });
  };

  return (
    <div className="celebrity-management-page">

      {/* HEADER */}
      <header className="cm-header">

        <div className="cm-header-left">
          <button
            className="cm-back-btn"
            onClick={onBack}
            type="button"
          >
            ← Back to Dashboard
          </button>

          <div>
            <p className="cm-logo">CELEBBRIDGE ✦</p>
            <span>ADMIN PORTAL</span>
          </div>
        </div>

        <div className="cm-header-label">
          Celebrity Management
        </div>

      </header>

      {/* PAGE TITLE */}
      <section className="cm-page-title">
        <span>MANAGE ENTERTAINMENT PROFILES</span>

        <h1>Celebrity Management</h1>

        <p>
          Add, edit and manage celebrities registered on CelebBridge.
        </p>
      </section>

      {/* STATISTICS */}
      <section className="cm-stats-grid">

        <div className="cm-stat-card purple">
          <span>🎭</span>
          <p>Total Celebrities</p>
          <h2>{celebrities.length}</h2>
        </div>

        <div className="cm-stat-card green">
          <span>✅</span>
          <p>Active Celebrities</p>
          <h2>{activeCount}</h2>
        </div>

        <div className="cm-stat-card pink">
          <span>⏸️</span>
          <p>Inactive Celebrities</p>
          <h2>{inactiveCount}</h2>
        </div>

      </section>

      {/* MESSAGE */}
      {message && (
        <div className="cm-success-message" role="status">
          ✓ {message}
          <button
            type="button"
            onClick={() => setMessage("")}
            aria-label="Dismiss message"
          >
            ×
          </button>
        </div>
      )}

      {/* ADD / EDIT FORM */}
      {showForm && (
        <section className="cm-form-card">

          <div className="cm-form-heading">
            <div>
              <span>CELEBRITY DETAILS</span>

              <h2>
                {editingId !== null
                  ? "Edit Celebrity"
                  : "Add New Celebrity"}
              </h2>
            </div>

            <button
              type="button"
              className="cm-close-btn"
              onClick={handleCancelForm}
              aria-label="Close form"
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="cm-form-grid">

              <div className="cm-field">
                <label htmlFor="cm-name">Celebrity Name *</label>

                <input
                  id="cm-name"
                  type="text"
                  name="name"
                  placeholder="Enter celebrity name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="cm-field">
                <label htmlFor="cm-category">Category *</label>

                <select
                  id="cm-category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select category</option>

                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="cm-field">
                <label htmlFor="cm-location">Location</label>

                <input
                  id="cm-location"
                  type="text"
                  name="location"
                  placeholder="Enter location"
                  value={formData.location}
                  onChange={handleChange}
                />
              </div>

              <div className="cm-field">
                <label htmlFor="cm-experience">Experience</label>

                <input
                  id="cm-experience"
                  type="text"
                  name="experience"
                  placeholder="Enter experience or profession"
                  value={formData.experience}
                  onChange={handleChange}
                />
              </div>

              <div className="cm-field">
                <label htmlFor="cm-price">Booking Price</label>

                <input
                  id="cm-price"
                  type="text"
                  name="price"
                  placeholder="Enter price or contact for pricing"
                  value={formData.price}
                  onChange={handleChange}
                />
              </div>

              <div className="cm-field">
                <label htmlFor="cm-availability">Availability</label>

                <select
                  id="cm-availability"
                  name="availability"
                  value={formData.availability}
                  onChange={handleChange}
                >
                  <option value="">Select availability</option>
                  <option value="Available">Available</option>
                  <option value="Unavailable">Unavailable</option>
                  <option value="Contact for availability">
                    Contact for availability
                  </option>
                </select>
              </div>

              <div className="cm-field">
                <label htmlFor="cm-status">Profile Status *</label>

                <select
                  id="cm-status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  required
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="cm-field cm-full-width">
                <label htmlFor="cm-description">
                  Description
                </label>

                <textarea
                  id="cm-description"
                  name="description"
                  placeholder="Enter celebrity description..."
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                />
              </div>

            </div>

            <div className="cm-form-actions">

              <button
                type="button"
                className="cm-cancel-btn"
                onClick={handleCancelForm}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="cm-save-btn"
              >
                {editingId !== null
                  ? "Update Celebrity"
                  : "Add Celebrity"}
              </button>

            </div>

          </form>

        </section>
      )}

      {/* CELEBRITY LIST */}
      <section className="cm-list-section">

        <div className="cm-list-heading">

          <div>
            <h2>Celebrity Profiles</h2>
            <p>Manage all celebrity records from one place.</p>
          </div>

          <button
            type="button"
            className="cm-add-btn"
            onClick={handleAddCelebrity}
          >
            + Add New Celebrity
          </button>

        </div>

        {/* SEARCH AND FILTERS */}
        <div className="cm-filter-bar">

          <input
            type="text"
            placeholder="🔍 Search celebrity by name..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />

          <select
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
          >
            <option value="All">All Categories</option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(event) => setSelectedStatus(event.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

        </div>

        {/* TABLE */}
        <div className="cm-table-wrapper">

          <table className="cm-table">

            <thead>
              <tr>
                <th>Celebrity</th>
                <th>Category</th>
                <th>Location</th>
                <th>Availability</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredCelebrities.length > 0 ? (

                filteredCelebrities.map((celebrity) => (

                  <tr key={celebrity.id}>

                    <td>
                      <div className="cm-celebrity-name">
                        <div className="cm-avatar">
                          {celebrity.name.charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <strong>{celebrity.name}</strong>
                          <small>{celebrity.experience || "Not specified"}</small>
                        </div>
                      </div>
                    </td>

                    <td>{celebrity.category}</td>

                    <td>{celebrity.location || "Not specified"}</td>

                    <td>
                      {celebrity.availability || "Not specified"}
                    </td>

                    <td>
                      <span
                        className={`cm-status ${
                          celebrity.status.toLowerCase()
                        }`}
                      >
                        {celebrity.status}
                      </span>
                    </td>

                    <td>
                      <div className="cm-action-buttons">

                        <button
                          type="button"
                          className="cm-edit-btn"
                          onClick={() => handleEditCelebrity(celebrity)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="cm-delete-btn"
                          onClick={() =>
                            handleDeleteCelebrity(celebrity.id)
                          }
                        >
                          Delete
                        </button>

                      </div>
                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td colSpan="6" className="cm-empty-state">
                    <span>🌌</span>
                    <h3>No celebrities found</h3>
                    <p>Try another search or add a new celebrity.</p>
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

        <p className="cm-record-count">
          Showing {filteredCelebrities.length} of {celebrities.length} celebrity profiles
        </p>

      </section>

      <footer className="cm-footer">
        © 2026 CelebBridge. Admin Portal.
      </footer>

    </div>
  );
}

export default CelebrityManagement;
