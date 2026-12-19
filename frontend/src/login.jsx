
import React, { useState } from 'react';
import './Login.css';

function Login({ onBack, onSignUp, onAdminLogin, onLogin }) {

  const [role, setRole] = useState('user');

  const handleLogin = (e) => {
    e.preventDefault();

    // Navigate according to selected account role
    if (onLogin) {
      onLogin(role);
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

          {/* ROLE SELECTOR */}
          <div className="role-selector">

            <label className="role-label">
              Login As
            </label>

            <div className="role-options">

              <button
                type="button"
                className={`role-option ${role === 'user' ? 'active' : ''}`}
                onClick={() => setRole('user')}
              >
                <span>👤</span>
                <span>User</span>
              </button>

              <button
                type="button"
                className={`role-option ${role === 'celebrity' ? 'active' : ''}`}
                onClick={() => setRole('celebrity')}
              >
                <span>⭐</span>
                <span>Celebrity</span>
              </button>

            </div>

          </div>

          <button type="submit">
            Login as {role === 'user' ? 'User' : 'Celebrity'} →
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
