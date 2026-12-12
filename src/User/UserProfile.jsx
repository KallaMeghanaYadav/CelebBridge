
import React, { useState, useEffect } from "react";
import "./UserProfile.css";

function UserProfile({
  user,
  onBack,
  onSave,
  onLogout
}) {
  const defaultProfile = {
    fullName: "",
    email: "",
    phone: "",
    gender: "",
    dateOfBirth: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    profileImage: ""
  };

  const [profile, setProfile] = useState({
    ...defaultProfile,
    ...user
  });

  const [isEditing, setIsEditing] = useState(false);
  const [savedMessage, setSavedMessage] = useState("");

  useEffect(() => {
    setProfile({
      ...defaultProfile,
      ...user
    });
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size should be less than 5 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setProfile((prev) => ({
        ...prev,
        profileImage: reader.result
      }));
    };

    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (onSave) {
      onSave(profile);
    }

    setIsEditing(false);
    setSavedMessage("Profile updated successfully!");

    setTimeout(() => {
      setSavedMessage("");
    }, 3000);
  };

  const handleCancel = () => {
    setProfile({
      ...defaultProfile,
      ...user
    });

    setIsEditing(false);
  };

  const initials = profile.fullName
    ? profile.fullName
        .split(" ")
        .filter(Boolean)
        .map((word) => word[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "U";

  return (
    <div className="user-profile-page">

      {/* HEADER */}
      <header className="profile-header">

        <div className="profile-logo">
          CELEBBRIDGE ✦
        </div>

        <button
          className="profile-back-btn"
          onClick={onBack}
          type="button"
        >
          ← Back to Dashboard
        </button>

      </header>

      {/* PAGE TITLE */}
      <section className="profile-page-title">

        <span>MY ACCOUNT</span>

        <h1>My Profile</h1>

        <p>
          Manage your personal information and account details.
        </p>

      </section>

      {/* SUCCESS MESSAGE */}
      {savedMessage && (
        <div className="profile-success-message">
          ✓ {savedMessage}
        </div>
      )}

      <div className="profile-layout">

        {/* LEFT PROFILE CARD */}
        <aside className="profile-sidebar">

          <div className="profile-avatar-container">

            {profile.profileImage ? (
              <img
                src={profile.profileImage}
                alt="Profile"
                className="profile-avatar"
              />
            ) : (
              <div className="profile-avatar profile-avatar-placeholder">
                {initials}
              </div>
            )}

            {isEditing && (
              <label className="profile-upload-btn">
                <span>📷</span>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  hidden
                />
              </label>
            )}

          </div>

          <h2>{profile.fullName || "Your Name"}</h2>

          <p>{profile.email || "your@email.com"}</p>

          <span className="profile-member-badge">
            ✦ CelebBridge Member
          </span>

          <div className="profile-sidebar-divider" />

          <div className="profile-sidebar-info">
            <span>Account Status</span>
            <strong>Active</strong>
          </div>

          <div className="profile-sidebar-info">
            <span>Member Since</span>
            <strong>
              {user?.createdAt
                ? new Date(user.createdAt).toLocaleDateString("en-IN")
                : "Recently"}
            </strong>
          </div>

          <button
            className="profile-logout-btn"
            onClick={onLogout}
            type="button"
          >
            Log Out
          </button>

        </aside>

        {/* RIGHT PROFILE FORM */}
        <main className="profile-main">

          <form onSubmit={handleSave}>

            {/* PERSONAL INFORMATION */}
            <section className="profile-section">

              <div className="profile-section-heading">

                <div>
                  <h2>Personal Information</h2>
                  <p>Update your basic personal details.</p>
                </div>

                {!isEditing && (
                  <button
                    type="button"
                    className="profile-edit-btn"
                    onClick={() => setIsEditing(true)}
                  >
                    ✎ Edit Profile
                  </button>
                )}

              </div>

              <div className="profile-form-grid">

                <div className="profile-form-group">
                  <label>Full Name</label>

                  <input
                    type="text"
                    name="fullName"
                    value={profile.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    disabled={!isEditing}
                    required
                  />
                </div>

                <div className="profile-form-group">
                  <label>Email Address</label>

                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    disabled={!isEditing}
                    required
                  />
                </div>

                <div className="profile-form-group">
                  <label>Phone Number</label>

                  <input
                    type="tel"
                    name="phone"
                    value={profile.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    disabled={!isEditing}
                  />
                </div>

                <div className="profile-form-group">
                  <label>Gender</label>

                  <select
                    name="gender"
                    value={profile.gender}
                    onChange={handleChange}
                    disabled={!isEditing}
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

                <div className="profile-form-group">
                  <label>Date of Birth</label>

                  <input
                    type="date"
                    name="dateOfBirth"
                    value={profile.dateOfBirth}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>

              </div>

            </section>

            {/* ADDRESS INFORMATION */}
            <section className="profile-section">

              <div className="profile-section-heading">
                <div>
                  <h2>Address Information</h2>
                  <p>Manage your residential address.</p>
                </div>
              </div>

              <div className="profile-form-grid">

                <div className="profile-form-group full-width">
                  <label>Street Address</label>

                  <input
                    type="text"
                    name="address"
                    value={profile.address}
                    onChange={handleChange}
                    placeholder="Enter your street address"
                    disabled={!isEditing}
                  />
                </div>

                <div className="profile-form-group">
                  <label>City</label>

                  <input
                    type="text"
                    name="city"
                    value={profile.city}
                    onChange={handleChange}
                    placeholder="Enter city"
                    disabled={!isEditing}
                  />
                </div>

                <div className="profile-form-group">
                  <label>State</label>

                  <input
                    type="text"
                    name="state"
                    value={profile.state}
                    onChange={handleChange}
                    placeholder="Enter state"
                    disabled={!isEditing}
                  />
                </div>

                <div className="profile-form-group">
                  <label>Postal Code</label>

                  <input
                    type="text"
                    name="postalCode"
                    value={profile.postalCode}
                    onChange={handleChange}
                    placeholder="Enter postal code"
                    disabled={!isEditing}
                  />
                </div>

              </div>

            </section>

            {/* BUTTONS */}
            {isEditing && (
              <div className="profile-form-actions">

                <button
                  type="button"
                  className="profile-discard-btn"
                  onClick={handleCancel}
                >
                  Discard Changes
                </button>

                <button
                  type="submit"
                  className="profile-save-btn"
                >
                  Save Changes
                </button>

              </div>
            )}

          </form>

        </main>

      </div>

    </div>
  );
}

export default UserProfile;

