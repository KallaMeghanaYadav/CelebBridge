import React, { useState } from "react";
import "./AdminSetting.css";

function AdminSettings({ onBack, onLogout }) {
  const [activeTab, setActiveTab] = useState("profile");

  const [profile, setProfile] = useState({
    name: "Administrator",
    email: "admin@celebbridge.com",
    phone: "+91 9876543210",
    role: "Super Admin"
  });

  const [password, setPassword] = useState({
    current: "",
    newPassword: "",
    confirm: ""
  });

  const [notifications, setNotifications] = useState({
    bookingAlerts: true,
    userRegistration: true,
    celebrityUpdates: true,
    emailNotifications: false
  });

  const [security, setSecurity] = useState({
    twoFactor: false,
    loginAlerts: true
  });

  const [message, setMessage] = useState("");

  const handleProfileChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const handlePasswordChange = (e) => {
    setPassword({
      ...password,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (activeTab === "password") {
      if (!password.current || !password.newPassword || !password.confirm) {
        setMessage("Please fill in all password fields.");
        return;
      }

      if (password.newPassword.length < 8) {
        setMessage("New password must contain at least 8 characters.");
        return;
      }

      if (password.newPassword !== password.confirm) {
        setMessage("New password and confirmation do not match.");
        return;
      }

      setPassword({
        current: "",
        newPassword: "",
        confirm: ""
      });

      setMessage("Password form validated. Connect a backend to update your password.");
      return;
    }

    setMessage("Settings saved successfully!");
  };

  const toggleNotification = (key) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const toggleSecurity = (key) => {
    setSecurity(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div className="admin-settings">

      {/* HEADER */}
      <div className="admin-settings-header">
        <div className="settings-header-content">

          <div className="settings-header-title">
            <h1>Admin Settings</h1>
            <p>Manage your administrator account and preferences.</p>
          </div>

          <button
            className="settings-back-btn"
            onClick={onBack}
          >
            ← Back to Dashboard
          </button>

        </div>
      </div>

      <div className="settings-layout">

        {/* Sidebar */}
        <aside className="settings-sidebar">

          <div className="settings-admin-info">
            <div className="settings-avatar">A</div>
            <h3>{profile.name}</h3>
            <span>{profile.role}</span>
          </div>

          <button
            className={activeTab === "profile" ? "active" : ""}
            onClick={() => {
              setActiveTab("profile");
              setMessage("");
            }}
          >
            👤 Account Profile
          </button>

          <button
            className={activeTab === "password" ? "active" : ""}
            onClick={() => {
              setActiveTab("password");
              setMessage("");
            }}
          >
            🔒 Change Password
          </button>

          <button
            className={activeTab === "notifications" ? "active" : ""}
            onClick={() => {
              setActiveTab("notifications");
              setMessage("");
            }}
          >
            🔔 Notifications
          </button>

          <button
            className={activeTab === "security" ? "active" : ""}
            onClick={() => {
              setActiveTab("security");
              setMessage("");
            }}
          >
            🛡️ Security
          </button>

          <button
            className="settings-logout"
            onClick={onLogout}
          >
            ↪ Logout
          </button>

        </aside>

        {/* Main Content */}
        <main className="settings-main">

          {/* Profile */}
          {activeTab === "profile" && (
            <form onSubmit={handleSave}>

              <div className="settings-section-heading">
                <h2>Account Profile</h2>
                <p>Update your administrator information.</p>
              </div>

              <div className="settings-form-grid">

                <div className="settings-field">
                  <label>Full Name</label>
                  <input
                    name="name"
                    value={profile.name}
                    onChange={handleProfileChange}
                    required
                  />
                </div>

                <div className="settings-field">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleProfileChange}
                    required
                  />
                </div>

                <div className="settings-field">
                  <label>Phone Number</label>
                  <input
                    name="phone"
                    value={profile.phone}
                    onChange={handleProfileChange}
                    required
                  />
                </div>

                <div className="settings-field">
                  <label>Administrator Role</label>
                  <input
                    value={profile.role}
                    disabled
                  />
                </div>

              </div>

              <button className="settings-save-btn" type="submit">
                Save Profile
              </button>

            </form>
          )}

          {/* Password */}
          {activeTab === "password" && (
            <form onSubmit={handleSave}>

              <div className="settings-section-heading">
                <h2>Change Password</h2>
                <p>Update your account password.</p>
              </div>

              <div className="settings-password-fields">

                <div className="settings-field">
                  <label>Current Password</label>
                  <input
                    type="password"
                    name="current"
                    value={password.current}
                    onChange={handlePasswordChange}
                    required
                  />
                </div>

                <div className="settings-field">
                  <label>New Password</label>
                  <input
                    type="password"
                    name="newPassword"
                    value={password.newPassword}
                    onChange={handlePasswordChange}
                    required
                  />
                </div>

                <div className="settings-field">
                  <label>Confirm New Password</label>
                  <input
                    type="password"
                    name="confirm"
                    value={password.confirm}
                    onChange={handlePasswordChange}
                    required
                  />
                </div>

              </div>

              <button className="settings-save-btn" type="submit">
                Update Password
              </button>

            </form>
          )}

          {/* Notifications */}
          {activeTab === "notifications" && (
            <div>

              <div className="settings-section-heading">
                <h2>Notification Preferences</h2>
                <p>Choose which notifications you want to receive.</p>
              </div>

              <div className="settings-options">

                <div className="settings-option">
                  <div>
                    <h4>Booking Alerts</h4>
                    <p>Receive alerts about new booking requests.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifications.bookingAlerts}
                    onChange={() => toggleNotification("bookingAlerts")}
                  />
                </div>

                <div className="settings-option">
                  <div>
                    <h4>User Registration</h4>
                    <p>Get notified when new users register.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifications.userRegistration}
                    onChange={() => toggleNotification("userRegistration")}
                  />
                </div>

                <div className="settings-option">
                  <div>
                    <h4>Celebrity Updates</h4>
                    <p>Receive updates about celebrity profiles.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifications.celebrityUpdates}
                    onChange={() => toggleNotification("celebrityUpdates")}
                  />
                </div>

                <div className="settings-option">
                  <div>
                    <h4>Email Notifications</h4>
                    <p>Receive administrative updates through email.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifications.emailNotifications}
                    onChange={() => toggleNotification("emailNotifications")}
                  />
                </div>

              </div>

              <button
                className="settings-save-btn"
                onClick={() => setMessage("Notification preferences saved!")}
              >
                Save Preferences
              </button>

            </div>
          )}

          {/* Security */}
          {activeTab === "security" && (
            <div>

              <div className="settings-section-heading">
                <h2>Security Settings</h2>
                <p>Manage account protection preferences.</p>
              </div>

              <div className="settings-options">

                <div className="settings-option">
                  <div>
                    <h4>Two-Factor Authentication</h4>
                    <p>Enable an additional verification step for login.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={security.twoFactor}
                    onChange={() => toggleSecurity("twoFactor")}
                  />
                </div>

                <div className="settings-option">
                  <div>
                    <h4>Login Alerts</h4>
                    <p>Receive alerts about account login activity.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={security.loginAlerts}
                    onChange={() => toggleSecurity("loginAlerts")}
                  />
                </div>

              </div>

              <button
                className="settings-save-btn"
                onClick={() => setMessage("Security preferences saved!")}
              >
                Save Security Settings
              </button>

            </div>
          )}

          {/* SUCCESS / ERROR MESSAGE */}
          {message && (
            <div className="settings-message">
              {message}
            </div>
          )}

        </main>
      </div>
    </div>
  );
}

export default AdminSettings;