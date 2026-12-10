
import React, { useState } from "react";
import "./AdminLogin.css";

function AdminLogin({ onBack, onLogin }) {

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMessage("Please enter your email and password.");
      return;
    }

    // Demo navigation only.
    // Real admin authentication will be added with the backend.
    if (onLogin) {
      onLogin();
    }
  };

  return (
    <div className="admin-login-container">

      {/* Background Effects */}
      <div className="admin-stars"></div>
      <div className="admin-glow admin-glow-one"></div>
      <div className="admin-glow admin-glow-two"></div>

      {/* Login Card */}
      <div className="admin-login-card">

        {/* Logo */}
        <div className="admin-logo">
          CelebBridge<span>.</span>
        </div>

        <div className="admin-icon">
          <span>✦</span>
        </div>

        {/* Heading */}
        <p className="admin-tagline">
          ✦ ADMINISTRATION PORTAL ✦
        </p>

        <h1>Welcome Back, Admin</h1>

        <p className="admin-description">
          Sign in to manage your CelebBridge platform.
        </p>

        {/* Login Form */}
        <form onSubmit={handleSubmit}>

          <label htmlFor="admin-email">
            Admin Email Address
          </label>

          <input
            id="admin-email"
            type="email"
            placeholder="Enter your admin email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setMessage("");
            }}
            required
          />

          <label htmlFor="admin-password">
            Password
          </label>

          <div className="admin-password-box">

            <input
              id="admin-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setMessage("");
              }}
              required
            />

            <button
              type="button"
              className="admin-show-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>

          </div>

          <div className="admin-forgot-password">
            <a
              href="#forgot-password"
              onClick={(e) => {
                e.preventDefault();
                setMessage("Please contact the system administrator to reset your password.");
              }}
            >
              Forgot Password?
            </a>
          </div>

          <button
            type="submit"
            className="admin-login-button"
          >
            Login to Admin Panel →
          </button>

          {message && (
            <p className="admin-login-message">
              {message}
            </p>
          )}

        </form>

        {/* Security Information */}
        <div className="admin-security">
          <span>🔒</span>
          <p>Authorized Admin Access Only</p>
        </div>

        {/* Back Button */}
        <button
          type="button"
          className="admin-back-button"
          onClick={onBack}
        >
          ← Back to Website
        </button>

      </div>

      {/* Footer */}
      <footer className="admin-login-footer">
        © 2026 CelebBridge. All Rights Reserved.
      </footer>

    </div>
  );
}

export default AdminLogin;