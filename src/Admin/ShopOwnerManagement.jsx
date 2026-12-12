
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

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const emptyForm = {
    name: '',
    shop: '',
    email: '',
    phone: '',
    location: '',
    status: 'Active'
  };

  const [form, setForm] = useState(emptyForm);

  const filteredOwners = owners.filter(owner => {
    const matchesSearch =
      owner.name.toLowerCase().includes(search.toLowerCase()) ||
      owner.email.toLowerCase().includes(search.toLowerCase()) ||
      owner.shop.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === 'All' || owner.status === filter;

    return matchesSearch && matchesFilter;
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setOwners(prev =>
        prev.map(owner =>
          owner.id === editId ? { ...form, id: editId } : owner
        )
      );
    } else {
      setOwners(prev => [
        ...prev,
        { ...form, id: Date.now() }
      ]);
    }

    setForm(emptyForm);
    setEditId(null);
    setShowForm(false);
  };

  const handleEdit = (owner) => {
    setForm({ ...owner });
    setEditId(owner.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this shop owner?')) {
      setOwners(prev => prev.filter(owner => owner.id !== id));
    }
  };

  const toggleStatus = (id) => {
    setOwners(prev =>
      prev.map(owner =>
        owner.id === id
          ? {
              ...owner,
              status: owner.status === 'Active' ? 'Inactive' : 'Active'
            }
          : owner
      )
    );
  };

  const activeCount = owners.filter(o => o.status === 'Active').length;
  const inactiveCount = owners.length - activeCount;

  return (
    <div className="shop-management">
      <div className="shop-header">
        <div>
          <h1>Shop Owner Management</h1>
          <p>Manage and monitor registered shop owners.</p>
        </div>

        <button className="shop-back-btn" onClick={onBack}>
          ← Back
        </button>
      </div>

      <div className="shop-stats">
        <div className="shop-stat-card">
          <h3>Total Shop Owners</h3>
          <h2>{owners.length}</h2>
        </div>

        <div className="shop-stat-card">
          <h3>Active Owners</h3>
          <h2>{activeCount}</h2>
        </div>

        <div className="shop-stat-card">
          <h3>Inactive Owners</h3>
          <h2>{inactiveCount}</h2>
        </div>
      </div>

      <div className="shop-toolbar">
        <input
          type="text"
          placeholder="Search by name, email or shop..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <button
          className="shop-add-btn"
          onClick={() => {
            setForm(emptyForm);
            setEditId(null);
            setShowForm(true);
          }}
        >
          + Add Shop Owner
        </button>
      </div>

      {showForm && (
        <div className="shop-modal">
          <form className="shop-form" onSubmit={handleSubmit}>
            <h2>{editId ? 'Edit Shop Owner' : 'Add Shop Owner'}</h2>

            <input
              name="name"
              placeholder="Owner Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              name="shop"
              placeholder="Shop Name"
              value={form.shop}
              onChange={handleChange}
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              required
            />

            <input
              name="location"
              placeholder="Location"
              value={form.location}
              onChange={handleChange}
              required
            />

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            <div className="shop-form-actions">
              <button type="submit">
                {editId ? 'Update Owner' : 'Add Owner'}
              </button>

              <button
                type="button"
                className="shop-cancel-btn"
                onClick={() => {
                  setShowForm(false);
                  setForm(emptyForm);
                  setEditId(null);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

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
              filteredOwners.map(owner => (
                <tr key={owner.id}>
                  <td>{owner.name}</td>
                  <td>{owner.shop}</td>
                  <td>{owner.email}</td>
                  <td>{owner.phone}</td>
                  <td>{owner.location}</td>

                  <td>
                    <span className={`shop-status ${owner.status.toLowerCase()}`}>
                      {owner.status}
                    </span>
                  </td>

                  <td className="shop-actions">
                    <button onClick={() => handleEdit(owner)}>
                      Edit
                    </button>

                    <button onClick={() => toggleStatus(owner.id)}>
                      {owner.status === 'Active' ? 'Deactivate' : 'Activate'}
                    </button>

                    <button
                      className="shop-delete-btn"
                      onClick={() => handleDelete(owner.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="shop-empty">
                  No shop owners found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ShopOwnerManagement;
