
import React, { useState } from "react";
import "./UserSettings.css";

const defaultSettings = {
  language: "English",
  currency: "INR (₹)",
  bookingNotifications: true,
  emailNotifications: true,
  promotionalNotifications: false,
  profileVisibility: true,
  activityVisibility: false,
  compactDisplay: false
};

function UserSettings({ onBack, onLogout }) {
  const [settings, setSettings] = useState(defaultSettings);
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setSettings((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value
    }));

    setMessage("");
  };

  const handleSave = (event) => {
    event.preventDefault();

    // Demo: settings are saved in this component's state.
    setMessage("Your settings have been saved successfully!");
  };

  const handleReset = () => {
    setSettings(defaultSettings);
    setMessage("Settings have been restored to their default values.");
  };

  return (
    <div className="user-settings-page">

      {/* HEADER */}
      <header className="settings-header">

        <button
          type="button"
          className="settings-back-btn"
          onClick={onBack}
        >
          ← Back to Dashboard
        </button>

        <p className="settings-logo">CELEBBRIDGE ✦</p>

        <button
          type="button"
          className="settings-logout-btn"
          onClick={onLogout}
        >
          Logout
        </button>

      </header>

      {/* PAGE TITLE */}
      <section className="settings-page-title">
        <span>PERSONALIZE YOUR EXPERIENCE</span>
        <h1>Account Settings</h1>
        <p>
          Manage your preferences, notifications and privacy.
        </p>
      </section>

      <main className="settings-main">

        <form onSubmit={handleSave}>

          {/* ACCOUNT PREFERENCES */}
          <section className="settings-section">

            <div className="settings-section-heading">
              <span className="settings-icon">👤</span>

              <div>
                <h2>Account Preferences</h2>
                <p>Choose your preferred language and currency.</p>
              </div>
            </div>

            <div className="settings-field-grid">

              <div className="settings-field">
                <label htmlFor="settings-language">
                  Language
                </label>

                <select
                  id="settings-language"
                  name="language"
                  value={settings.language}
                  onChange={handleChange}
                >
                  <option value="English">English</option>
                  <option value="Telugu">Telugu</option>
                  <option value="Hindi">Hindi</option>
                </select>
              </div>

              <div className="settings-field">
                <label htmlFor="settings-currency">
                  Currency
                </label>

                <select
                  id="settings-currency"
                  name="currency"
                  value={settings.currency}
                  onChange={handleChange}
                >
                  <option value="INR (₹)">INR (₹)</option>
                  <option value="USD ($)">USD ($)</option>
                  <option value="EUR (€)">EUR (€)</option>
                </select>
              </div>

            </div>

          </section>

          {/* NOTIFICATION SETTINGS */}
          <section className="settings-section">

            <div className="settings-section-heading">
              <span className="settings-icon">🔔</span>

              <div>
                <h2>Notification Preferences</h2>
                <p>Choose which notifications you want to receive.</p>
              </div>
            </div>

            <div className="settings-options">

              <label className="settings-option">
                <div>
                  <strong>Booking Notifications</strong>
                  <p>Receive updates about your booking requests.</p>
                </div>

                <input
                  type="checkbox"
                  name="bookingNotifications"
                  checked={settings.bookingNotifications}
                  onChange={handleChange}
                />
                <span className="settings-toggle"></span>
              </label>

              <label className="settings-option">
                <div>
                  <strong>Email Notifications</strong>
                  <p>Receive important updates through email.</p>
                </div>

                <input
                  type="checkbox"
                  name="emailNotifications"
                  checked={settings.emailNotifications}
                  onChange={handleChange}
                />
                <span className="settings-toggle"></span>
              </label>

              <label className="settings-option">
                <div>
                  <strong>Promotional Notifications</strong>
                  <p>Receive announcements and special offers.</p>
                </div>

                <input
                  type="checkbox"
                  name="promotionalNotifications"
                  checked={settings.promotionalNotifications}
                  onChange={handleChange}
                />
                <span className="settings-toggle"></span>
              </label>

            </div>

          </section>

          {/* PRIVACY SETTINGS */}
          <section className="settings-section">

            <div className="settings-section-heading">
              <span className="settings-icon">🔒</span>

              <div>
                <h2>Privacy Settings</h2>
                <p>Control how your profile information is displayed.</p>
              </div>
            </div>

            <div className="settings-options">

              <label className="settings-option">
                <div>
                  <strong>Profile Visibility</strong>
                  <p>Allow your profile to be visible to others.</p>
                </div>

                <input
                  type="checkbox"
                  name="profileVisibility"
                  checked={settings.profileVisibility}
                  onChange={handleChange}
                />
                <span className="settings-toggle"></span>
              </label>

              <label className="settings-option">
                <div>
                  <strong>Activity Visibility</strong>
                  <p>Allow your activity status to be displayed.</p>
                </div>

                <input
                  type="checkbox"
                  name="activityVisibility"
                  checked={settings.activityVisibility}
                  onChange={handleChange}
                />
                <span className="settings-toggle"></span>
              </label>

            </div>

          </section>

          {/* DISPLAY SETTINGS */}
          <section className="settings-section">

            <div className="settings-section-heading">
              <span className="settings-icon">🎨</span>

              <div>
                <h2>Display Preferences</h2>
                <p>Customize how information appears on your dashboard.</p>
              </div>
            </div>

            <div className="settings-options">

              <label className="settings-option">
                <div>
                  <strong>Compact Display</strong>
                  <p>Use a more compact layout for dashboard content.</p>
                </div>

                <input
                  type="checkbox"
                  name="compactDisplay"
                  checked={settings.compactDisplay}
                  onChange={handleChange}
                />
                <span className="settings-toggle"></span>
              </label>

            </div>

          </section>

          {/* SUCCESS MESSAGE */}
          {message && (
            <div className="settings-message" role="status">
              ✓ {message}
            </div>
          )}

          {/* ACTION BUTTONS */}
          <div className="settings-actions">

            <button
              type="button"
              className="settings-reset-btn"
              onClick={handleReset}
            >
              Reset to Default
            </button>

            <button
              type="submit"
              className="settings-save-btn"
            >
              Save Changes →
            </button>

          </div>

        </form>

      </main>

    </div>
  );
}

export default UserSettings;
