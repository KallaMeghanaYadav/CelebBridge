
import React from 'react';
import './Login.css';

function Login({ onBack, onSignUp, onAdminLogin, onLogin }) {

  // Handle User Login
  const handleLogin = (e) => {
    e.preventDefault();

    // Navigate to User Dashboard
    if (onLogin) {
      onLogin();
    }
  };

  return (
    <div className="login-container">

      <div className="login-box">

        <h1>
          CelebBridge<span>.</span>
        </h1>

        <p>Welcome back!</p>

        <h2>Login to your account</h2>

        {/* USER LOGIN FORM */}
        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <input
            type="password"
            placeholder="Enter your password"
            required
          />

          <button type="submit">
            Login
          </button>

        </form>

        {/* SIGN UP SECTION */}
        <p className="signup-text">
          Don't have an account?{' '}
          <a
            href="#signup"
            onClick={(e) => {
              e.preventDefault();
              if (onSignUp) onSignUp();
            }}
          >
            Sign Up
          </a>
        </p>

        {/* ADMIN LOGIN SECTION */}
        <div className="admin-signin-bar">

          <span>🛡️</span>

          <span>Are you CelebBridge Admin?</span>

          <button
            type="button"
            onClick={onAdminLogin}
          >
            Admin Sign In
          </button>

        </div>

        {/* BACK TO HOME */}
        <button
          type="button"
          className="back-button"
          onClick={onBack}
        >
          ← Back to Home
        </button>

      </div>

    </div>
  );
}

export default Login;
