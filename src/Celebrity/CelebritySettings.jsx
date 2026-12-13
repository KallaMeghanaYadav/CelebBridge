
import React, { useState } from "react";
import "./CelebritySettings.css";

function CelebritySettings({ onBack, onNavigate, onLogout }) {
  const [settings, setSettings] = useState({
    profileVisible: true,
    emailNotifications: true,
    bookingNotifications: true,
    paymentNotifications: true,
    reviewNotifications: true,
    showContact: false,
  });

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleToggle = (key) => {
    setSettings((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  const handlePasswordChange = (event) => {
    const { name, value } = event.target;

    setPasswords((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handlePasswordSubmit = (event) => {
    event.preventDefault();

    if (
      !passwords.currentPassword ||
      !passwords.newPassword ||
      !passwords.confirmPassword
    ) {
      setMessage("Please fill in all password fields.");
      setMessageType("error");
      return;
    }

    if (passwords.newPassword.length < 8) {
      setMessage("Your new password must contain at least 8 characters.");
      setMessageType("error");
      return;
    }

    if (passwords.newPassword !== passwords.confirmPassword) {
      setMessage("New password and confirmation password do not match.");
      setMessageType("error");
      return;
    }

    setMessage(
      "Password form validated. Connect a backend to securely update your password."
    );
    setMessageType("success");

    setPasswords({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  const handleNavigation = (page) => {
    if (onNavigate) {
      onNavigate(page);
    } else if (onBack) {
      onBack();
    }
  };

  const renderToggle = (label, description, settingKey) => (
    <div className="cs-setting-row" key={settingKey}>
      <div className="cs-setting-info">
        <h4>{label}</h4>
        <p>{description}</p>
      </div>

      <button
        type="button"
        className={`cs-toggle ${
          settings[settingKey] ? "enabled" : ""
        }`}
        onClick={() => handleToggle(settingKey)}
        aria-label={`Toggle ${label}`}
        aria-pressed={settings[settingKey]}
      >
        <span />
      </button>
    </div>
  );

  return (
    <div className="celebrity-settings-page">

      {/* SIDEBAR */}
      <aside className="cs-sidebar">

        <div className="cs-logo">
          CelebBridge<span>.</span>
        </div>

        <p className="cs-sidebar-label">CELEBRITY PANEL</p>

        <nav className="cs-navigation">

          <button
            className="cs-nav-item"
            onClick={() => handleNavigation("celebrity-dashboard")}
          >
            <span>⌂</span>
            Dashboard
          </button>

          <button
            className="cs-nav-item"
            onClick={() => handleNavigation("celebrity-my-profile")}
          >
            <span>♙</span>
            My Profile
          </button>

          <button
            className="cs-nav-item"
            onClick={() => handleNavigation("celebrity-booking-requests")}
          >
            <span>▣</span>
            Booking Requests
          </button>

          <button
            className="cs-nav-item"
            onClick={() => handleNavigation("celebrity-my-bookings")}
          >
            <span>▤</span>
            My Bookings
          </button>

          <button
            className="cs-nav-item"
            onClick={() => handleNavigation("celebrity-availability")}
          >
            <span>◷</span>
            Availability
          </button>

          <button
            className="cs-nav-item"
            onClick={() => handleNavigation("celebrity-earnings-payments")}
          >
            <span>₹</span>
            Earnings & Payments
          </button>

          <button
            className="cs-nav-item"
            onClick={() => handleNavigation("celebrity-reviews-ratings")}
          >
            <span>☆</span>
            Reviews & Ratings
          </button>

          <button
            className="cs-nav-item"
            onClick={() => handleNavigation("celebrity-notifications")}
          >
            <span>♧</span>
            Notifications
          </button>

          <button className="cs-nav-item active">
            <span>⚙</span>
            Settings
          </button>

        </nav>

        <div className="cs-sidebar-bottom">
          <button
            className="cs-logout-btn"
            onClick={onLogout || onBack}
          >
            <span>↪</span>
            Logout
          </button>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="cs-main">

        <header className="cs-topbar">
          <div>
            <p className="cs-topbar-label">CELEBRITY PORTAL</p>
            <h2>Settings</h2>
          </div>

          <div className="cs-topbar-avatar">C</div>
        </header>

        <section className="cs-content">

          <div className="cs-page-heading">
            <div>
              <p className="cs-eyebrow">PERSONALIZE YOUR EXPERIENCE</p>
              <h1>Account Settings</h1>
              <p>
                Manage your account, privacy, notifications and security.
              </p>
            </div>
          </div>

          {/* ACCOUNT PREFERENCES */}
          <section className="cs-card">

            <div className="cs-card-heading">
              <div className="cs-card-icon">♙</div>
              <div>
                <h2>Account Preferences</h2>
                <p>Control how your celebrity profile appears.</p>
              </div>
            </div>

            {renderToggle(
              "Public Profile",
              "Allow users to discover your celebrity profile.",
              "profileVisible"
            )}

            {renderToggle(
              "Show Contact Information",
              "Allow approved users to view your contact information.",
              "showContact"
            )}

          </section>

          {/* NOTIFICATION PREFERENCES */}
          <section className="cs-card">

            <div className="cs-card-heading">
              <div className="cs-card-icon">♧</div>
              <div>
                <h2>Notification Preferences</h2>
                <p>Choose which updates you want to receive.</p>
              </div>
            </div>

            {renderToggle(
              "Email Notifications",
              "Receive important updates through email.",
              "emailNotifications"
            )}

            {renderToggle(
              "Booking Notifications",
              "Get alerts when users submit booking requests.",
              "bookingNotifications"
            )}

            {renderToggle(
              "Payment Notifications",
              "Receive updates about payments and earnings.",
              "paymentNotifications"
            )}

            {renderToggle(
              "Review Notifications",
              "Get notified when users submit reviews and ratings.",
              "reviewNotifications"
            )}

          </section>

          {/* SECURITY */}
          <section className="cs-card">

            <div className="cs-card-heading">
              <div className="cs-card-icon">🔒</div>
              <div>
                <h2>Security Settings</h2>
                <p>Manage your account password.</p>
              </div>
            </div>

            <form
              className="cs-password-form"
              onSubmit={handlePasswordSubmit}
            >

              <div className="cs-form-group">
                <label htmlFor="cs-current-password">
                  Current Password
                </label>
                <input
                  id="cs-current-password"
                  type="password"
                  name="currentPassword"
                  value={passwords.currentPassword}
                  onChange={handlePasswordChange}
                  placeholder="Enter current password"
                />
              </div>

              <div className="cs-form-group">
                <label htmlFor="cs-new-password">
                  New Password
                </label>
                <input
                  id="cs-new-password"
                  type="password"
                  name="newPassword"
                  value={passwords.newPassword}
                  onChange={handlePasswordChange}
                  placeholder="Enter new password"
                />
              </div>

              <div className="cs-form-group">
                <label htmlFor="cs-confirm-password">
                  Confirm New Password
                </label>
                <input
                  id="cs-confirm-password"
                  type="password"
                  name="confirmPassword"
                  value={passwords.confirmPassword}
                  onChange={handlePasswordChange}
                  placeholder="Confirm new password"
                />
              </div>

              {message && (
                <div className={`cs-message ${messageType}`}>
                  {message}
                </div>
              )}

              <button className="cs-save-password" type="submit">
                Update Password
              </button>

            </form>

          </section>

          {/* ACCOUNT ACTIONS */}
          <section className="cs-card cs-danger-card">

            <div className="cs-card-heading">
              <div className="cs-card-icon danger-icon">↪</div>
              <div>
                <h2>Account Actions</h2>
                <p>Sign out of your celebrity account.</p>
              </div>
            </div>

            <div className="cs-danger-action">
              <div>
                <h4>Logout</h4>
                <p>Return to the CelebBridge login page.</p>
              </div>

              <button
                type="button"
                className="cs-logout-action"
                onClick={onLogout || onBack}
              >
                Logout
              </button>
            </div>

          </section>

          <footer className="cs-footer">
            © 2026 CelebBridge. All rights reserved.
          </footer>

        </section>

      </main>

    </div>
  );
}

export default CelebritySettings;
