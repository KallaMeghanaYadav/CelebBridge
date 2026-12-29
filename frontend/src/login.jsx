
import React, { useState } from 'react';
import './Login.css';

function Login({
  onBack,
  onSignUp,
  onAdminLogin,
  onLogin,
  onForgotPassword
}) {

  const [role, setRole] = useState('user');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setMessage('');
    setLoading(true);

    try {
      const result = await onLogin({
        email,
        password,
        role
      });

      if (!result || !result.success) {
        setMessage(
          result?.message || 'Login failed. Please try again.'
        );
      }

    } catch (error) {
      console.error('Login error:', error);
      setMessage('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    if (onForgotPassword) {
      onForgotPassword({ email, role });
    } else {
      setMessage('Password recovery is not connected yet.');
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
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setMessage('');
            }}
            required
          />

          {/* PASSWORD WITH PROFESSIONAL SHOW/HIDE ICON */}
          <div className="password-input-wrapper">

            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setMessage('');
              }}
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              title={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (

                // Eye with slash - Hide password
                <svg
                  viewBox="0 0 24 24"
                  width="21"
                  height="21"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 3l18 18" />
                  <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                  <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5.5 0 9 7 9 7a15.8 15.8 0 0 1-3 3.8" />
                  <path d="M6.2 6.2C3.9 7.7 3 12 3 12s3.5 7 9 7a10.8 10.8 0 0 0 3-.4" />
                </svg>

              ) : (

                // Normal eye - Show password
                <svg
                  viewBox="0 0 24 24"
                  width="21"
                  height="21"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>

              )}
            </button>

          </div>

          {/* FORGOT PASSWORD */}
          <div className="forgot-password-wrapper">
            <button
              type="button"
              className="forgot-password-link"
              onClick={handleForgotPassword}
            >
              Forgot Password?
            </button>
          </div>

          {/* ROLE SELECTOR */}
          <div className="role-selector">

            <label className="role-label">
              Login As
            </label>

            <div className="role-options">

              <button
                type="button"
                className={`role-option ${role === 'user' ? 'active' : ''}`}
                onClick={() => {
                  setRole('user');
                  setMessage('');
                }}
              >
                <span>👤</span>
                <span>User</span>
              </button>

              <button
                type="button"
                className={`role-option ${role === 'celebrity' ? 'active' : ''}`}
                onClick={() => {
                  setRole('celebrity');
                  setMessage('');
                }}
              >
                <span>⭐</span>
                <span>Celebrity</span>
              </button>

            </div>
          </div>

          <button type="submit" disabled={loading}>
            {loading
              ? 'Logging in...'
              : `Login as ${role === 'user' ? 'User' : 'Celebrity'} →`}
          </button>

          {message && (
            <p className="login-message">
              {message}
            </p>
          )}

        </form>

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
