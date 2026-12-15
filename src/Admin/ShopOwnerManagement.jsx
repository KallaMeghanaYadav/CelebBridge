
import { useState } from 'react';
import './ShopOwnerManagement.css';

function ShopOwnerManagement({ onBack }) {
  const [owners, setOwners] = useState([
    {
      id: 1,
      name: 'Rahul Sharma',
      shop: 'Celebrity Merchandise Store',
      email: 'rahul@gmail.com',
      phone: '9876543210',
      location: 'Hyderabad',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Priya Reddy',
      shop: 'Star Fashion Hub',
      email: 'priya@gmail.com',
      phone: '9876501234',
      location: 'Bangalore',
      status: 'Active'
    },
    {
      id: 3,
      name: 'Arjun Kumar',
      shop: 'Movie Memorabilia',
      email: 'arjun@gmail.com',
      phone: '9876512345',
      location: 'Chennai',
      status: 'Inactive'
    }
  ]);

  const emptyForm = {
    name: '',
    shop: '',
    email: '',
    phone: '',
    location: '',
    status: 'Active'
  };

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ ...emptyForm });

  // SEARCH AND FILTER
  const filteredOwners = owners.filter((owner) => {
    const matchesSearch =
      owner.name.toLowerCase().includes(search.toLowerCase()) ||
      owner.email.toLowerCase().includes(search.toLowerCase()) ||
      owner.shop.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === 'All' || owner.status === filter;

    return matchesSearch && matchesFilter;
  });

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // ADD / UPDATE SHOP OWNER
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {
      setOwners((previous) =>
        previous.map((owner) =>
          owner.id === editId
            ? { ...form, id: editId }
            : owner
        )
      );
    } else {
      setOwners((previous) => [
        ...previous,
        { ...form, id: Date.now() }
      ]);
    }

    setForm({ ...emptyForm });
    setEditId(null);
    setShowForm(false);
  };

  // OPEN EDIT FORM
  const handleEdit = (owner) => {
    setForm({ ...owner });
    setEditId(owner.id);
    setShowForm(true);
  };

  // DELETE SHOP OWNER
  const handleDelete = (id) => {
    if (
      window.confirm(
        'Are you sure you want to delete this shop owner?'
      )
    ) {
      setOwners((previous) =>
        previous.filter((owner) => owner.id !== id)
      );
    }
  };

  // ACTIVATE / DEACTIVATE
  const toggleStatus = (id) => {
    setOwners((previous) =>
      previous.map((owner) =>
        owner.id === id
          ? {
              ...owner,
              status:
                owner.status === 'Active' ? 'Inactive' : 'Active'
            }
          : owner
      )
    );
  };

  // OPEN ADD FORM
  const handleAdd = () => {
    setForm({ ...emptyForm });
    setEditId(null);
    setShowForm(true);
  };

  // CLOSE FORM
  const handleCancel = () => {
    setShowForm(false);
    setForm({ ...emptyForm });
    setEditId(null);
  };

  // STATISTICS
  const activeCount = owners.filter(
    (owner) => owner.status === 'Active'
  ).length;

  const inactiveCount = owners.length - activeCount;

  return (
    <div className="shop-management">

      {/* HEADER */}
      <header className="shop-header">

        <div className="shop-header-title">
          <p className="shop-breadcrumb">
            Admin Panel / Shop Owner Management
          </p>

          <h1>Shop Owner Management</h1>

          <p className="shop-header-description">
            Manage and monitor all registered shop owners.
          </p>
        </div>

        <button
          className="shop-back-btn"
          onClick={onBack}
          type="button"
        >
          ← Dashboard
        </button>

      </header>

      {/* STATISTICS */}
      <section className="shop-stats">

        <div className="shop-stat-card purple">
          <span>🏪</span>
          <h3>Total Shop Owners</h3>
          <h2>{owners.length}</h2>
        </div>

        <div className="shop-stat-card green">
          <span>✅</span>
          <h3>Active Owners</h3>
          <h2>{activeCount}</h2>
        </div>

        <div className="shop-stat-card pink">
          <span>⏸️</span>
          <h3>Inactive Owners</h3>
          <h2>{inactiveCount}</h2>
        </div>

      </section>

      {/* TOOLBAR */}
      <section className="shop-toolbar">

        <input
          type="text"
          placeholder="🔍 Search by name, email or shop..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <button
          className="shop-add-btn"
          type="button"
          onClick={handleAdd}
        >
          + Add Shop Owner
        </button>

      </section>

      {/* ADD / EDIT FORM */}
      {showForm && (
        <section className="shop-form-card">

          <div className="shop-form-heading">
            <div>
              <span>SHOP OWNER DETAILS</span>

              <h2>
                {editId !== null
                  ? 'Edit Shop Owner'
                  : 'Add New Shop Owner'}
              </h2>
            </div>

            <button
              type="button"
              className="shop-close-btn"
              onClick={handleCancel}
              aria-label="Close form"
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="shop-form-grid">

              <div className="shop-field">
                <label htmlFor="owner-name">Owner Name *</label>
                <input
                  id="owner-name"
                  name="name"
                  placeholder="Enter owner name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="shop-field">
                <label htmlFor="shop-name">Shop Name *</label>
                <input
                  id="shop-name"
                  name="shop"
                  placeholder="Enter shop name"
                  value={form.shop}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="shop-field">
                <label htmlFor="shop-email">Email Address *</label>
                <input
                  id="shop-email"
                  name="email"
                  type="email"
                  placeholder="Enter email address"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="shop-field">
                <label htmlFor="shop-phone">Phone Number *</label>
                <input
                  id="shop-phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter phone number"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="shop-field">
                <label htmlFor="shop-location">Location *</label>
                <input
                  id="shop-location"
                  name="location"
                  placeholder="Enter location"
                  value={form.location}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="shop-field">
                <label htmlFor="shop-status">Status</label>
                <select
                  id="shop-status"
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

            </div>

            <div className="shop-form-actions">

              <button type="button" className="shop-cancel-btn" onClick={handleCancel}>
                Cancel
              </button>

              <button type="submit" className="shop-save-btn">
                {editId !== null ? 'Update Owner' : 'Add Owner'}
              </button>

            </div>

          </form>

        </section>
      )}

      {/* SHOP OWNER TABLE */}
      <section className="shop-table-section">

        <div className="shop-table-heading">
          <div>
            <h2>Registered Shop Owners</h2>
            <p>Manage all shop owner records from one place.</p>
          </div>
        </div>

        <div className="shop-table-container">

          <table className="shop-table">

            <thead>
              <tr>
                <th>Owner</th>
                <th>Shop Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Location</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredOwners.length > 0 ? (
                filteredOwners.map((owner) => (

                  <tr key={owner.id}>

                    <td>
                      <div className="shop-owner-name">
                        <div className="shop-avatar">
                          {owner.name.charAt(0).toUpperCase()}
                        </div>
                        <strong>{owner.name}</strong>
                      </div>
                    </td>

                    <td>{owner.shop}</td>
                    <td>{owner.email}</td>
                    <td>{owner.phone}</td>
                    <td>{owner.location}</td>

                    <td>
                      <span
                        className={`shop-status ${owner.status.toLowerCase()}`}
                      >
                        {owner.status}
                      </span>
                    </td>

                    <td>
                      <div className="shop-actions">

                        <button
                          type="button"
                          className="shop-edit-btn"
                          onClick={() => handleEdit(owner)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="shop-toggle-btn"
                          onClick={() => toggleStatus(owner.id)}
                        >
                          {owner.status === 'Active'
                            ? 'Deactivate'
                            : 'Activate'}
                        </button>

                        <button
                          type="button"
                          className="shop-delete-btn"
                          onClick={() => handleDelete(owner.id)}
                        >
                          Delete
                        </button>

                      </div>
                    </td>

                  </tr>

                ))
              ) : (
                <tr>
                  <td colSpan="7" className="shop-empty">
                    <span>🌌</span>
                    <h3>No shop owners found</h3>
                    <p>Try another search or add a new shop owner.</p>
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

        <p className="shop-record-count">
          Showing {filteredOwners.length} of {owners.length} shop owners
        </p>

      </section>

      {/* FOOTER */}
      <footer className="shop-footer">
        © 2026 CelebBridge. Admin Portal.
      </footer>

    </div>
  );
}

export default ShopOwnerManagement;
