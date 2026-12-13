
import React, { useState } from 'react';
import './MyProfile.css';

const MyProfile = ({ user = {}, onBack, onSave, onLogout }) => {
  const [formData, setFormData] = useState({
    fullName: user.fullName || '',
    email: user.email || '',
    phone: user.phone || '',
    gender: user.gender || '',
    dateOfBirth: user.dateOfBirth || '',
    address: user.address || '',
    city: user.city || '',
    state: user.state || '',
    postalCode: user.postalCode || '',
    profileImage: user.profileImage || ''
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  const handleImageChange = (event) => {
    const file = event.target.files && event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Image size must be less than 5 MB.');
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setFormData((previousData) => ({
        ...previousData,
        profileImage: reader.result
      }));
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.fullName.trim()) {
      alert('Please enter your full name.');
      return;
    }

    if (!formData.email.trim()) {
      alert('Please enter your email address.');
      return;
    }

    if (onSave) {
      onSave({
        ...user,
        ...formData
      });
    }

    alert('Profile updated successfully!');
  };

  const handleReset = () => {
    setFormData({
      fullName: user.fullName || '',
      email: user.email || '',
      phone: user.phone || '',
      gender: user.gender || '',
      dateOfBirth: user.dateOfBirth || '',
      address: user.address || '',
      city: user.city || '',
      state: user.state || '',
      postalCode: user.postalCode || '',
      profileImage: user.profileImage || ''
    });
  };

  return (
    <div className="mp-page">

      {/* Sidebar */}
      <aside className="mp-sidebar">
        <div className="mp-logo">
          CelebBridge
        </div>

        <nav className="mp-nav">
          <button type="button" onClick={onBack}>
            Dashboard
          </button>

          <button type="button" onClick={onBack}>
            Explore Celebrities
          </button>

          <button type="button" onClick={onBack}>
            My Bookings
          </button>

          <button type="button">
            Favorites
          </button>

          <button type="button">
            Notifications
          </button>

          <button type="button">
            Settings
          </button>
        </nav>

        <div className="mp-user-card">
          <strong>{formData.fullName || 'Your Profile'}</strong>
          <p>{formData.email || 'Manage your account'}</p>

          <button type="button" onClick={onLogout}>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="mp-main">

        <header className="mp-header">
          <div>
            <h1>My Profile</h1>
            <p>Manage your personal information and account details.</p>
          </div>

          <button
            type="button"
            className="mp-reset-btn"
            onClick={onBack}
          >
            Back
          </button>
        </header>

        {/* Welcome Section */}
        <section className="mp-welcome">
          <h2>Welcome, {formData.fullName || 'User'}!</h2>
          <p>
            Keep your profile information updated to make your
            CelebBridge experience better.
          </p>
        </section>

        {/* Profile Content */}
        <div className="mp-content">

          {/* Left Column */}
          <div className="mp-left-column">

            <section className="mp-card mp-profile-image">
              <h3>Profile Photo</h3>

              {formData.profileImage ? (
                <img
                  src={formData.profileImage}
                  alt="Profile"
                />
              ) : (
                <div className="mp-avatar-placeholder">
                  {formData.fullName
                    ? formData.fullName.charAt(0).toUpperCase()
                    : 'U'}
                </div>
              )}

              <label htmlFor="profileImage">
                Upload Profile Photo
              </label>

              <input
                type="file"
                id="profileImage"
                accept="image/*"
                onChange={handleImageChange}
              />

              <p>Maximum image size: 5 MB</p>
            </section>

            <section className="mp-card">
              <h3>Account Information</h3>

              <p>
                <strong>Full Name:</strong>{' '}
                {formData.fullName || 'Not provided'}
              </p>

              <p>
                <strong>Email:</strong>{' '}
                {formData.email || 'Not provided'}
              </p>

              <p>
                <strong>Phone:</strong>{' '}
                {formData.phone || 'Not provided'}
              </p>
            </section>

          </div>

          {/* Right Column */}
          <div className="mp-right-column">

            <section className="mp-card">
              <form className="mp-form" onSubmit={handleSubmit}>

                <h2>Personal Information</h2>

                <div className="mp-form-group">
                  <label htmlFor="fullName">Full Name</label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                  />
                </div>

                <div className="mp-form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="mp-form-grid">

                  <div className="mp-form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="Enter phone number"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mp-form-group">
                    <label htmlFor="gender">Gender</label>
                    <select
                      id="gender"
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                      <option value="Prefer not to say">
                        Prefer not to say
                      </option>
                    </select>
                  </div>

                </div>

                <div className="mp-form-group">
                  <label htmlFor="dateOfBirth">Date of Birth</label>
                  <input
                    type="date"
                    id="dateOfBirth"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                  />
                </div>

                <h2>Address Information</h2>

                <div className="mp-form-group">
                  <label htmlFor="address">Address</label>
                  <textarea
                    id="address"
                    name="address"
                    placeholder="Enter your address"
                    value={formData.address}
                    onChange={handleChange}
                  />
                </div>

                <div className="mp-form-grid">

                  <div className="mp-form-group">
                    <label htmlFor="city">City</label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      placeholder="Enter city"
                      value={formData.city}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mp-form-group">
                    <label htmlFor="state">State</label>
                    <input
                      type="text"
                      id="state"
                      name="state"
                      placeholder="Enter state"
                      value={formData.state}
                      onChange={handleChange}
                    />
                  </div>

                </div>

                <div className="mp-form-group">
                  <label htmlFor="postalCode">Postal Code</label>
                  <input
                    type="text"
                    id="postalCode"
                    name="postalCode"
                    placeholder="Enter postal code"
                    value={formData.postalCode}
                    onChange={handleChange}
                  />
                </div>

                <div className="mp-buttons">
                  <button
                    type="submit"
                    className="mp-save-btn"
                  >
                    Save Changes
                  </button>

                  <button
                    type="button"
                    className="mp-reset-btn"
                    onClick={handleReset}
                  >
                    Reset
                  </button>
                </div>

              </form>
            </section>

          </div>
        </div>
      </main>
    </div>
  );
};

export default MyProfile;
