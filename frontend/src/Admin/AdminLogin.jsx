import React, { useState } from "react";
import "./AdminLogin.css";

function AdminLogin({ onBack, onLogin }) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!email || !password) {
      setMessage("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const result = await onLogin({ email, password });

      if (!result || !result.success) {
        setMessage(
          result?.message || "Admin login failed. Please try again."
        );
      }
    } catch (error) {
      console.error("Admin login error:", error);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-container">
      <div className="admin-stars"></div>
      <div className="admin-glow admin-glow-one"></div>
      <div className="admin-glow admin-glow-two"></div>

      <div className="admin-login-card">
        <div className="admin-logo">
          CelebBridge<span>.</span>
        </div>

        <div className="admin-icon">
          <span>✦</span>
        </div>

        <p className="admin-tagline">✦ ADMINISTRATION PORTAL ✦</p>

        <h1>Welcome Back, Admin</h1>

        <p className="admin-description">
          Sign in to manage your CelebBridge platform.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="admin-email">Admin Email Address</label>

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

          <label htmlFor="admin-password">Password</label>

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
                setMessage(
                  "Please contact the system administrator to reset your password."
                );
              }}
            >
              Forgot Password?
            </a>
          </div>

          <button
            type="submit"
            className="admin-login-button"
            disabled={loading}
          >
            {loading
              ? "Logging in..."
              : "Login to Admin Panel →"}
          </button>

          {message && (
            <p className="admin-login-message">{message}</p>
          )}
        </form>

        <div className="admin-security">
          <span>🔒</span>
          <p>Authorized Admin Access Only</p>
        </div>

        <button
          type="button"
          className="admin-back-button"
          onClick={onBack}
        >
          ← Back to User / Celebrity Login
        </button>
      </div>

      <footer className="admin-login-footer">
        © 2026 CelebBridge. All Rights Reserved.
      </footer>
    </div>
  );
}

export default AdminLogin;