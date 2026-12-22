
import React, { useState } from 'react';
import './Login.css';

function Login({ onBack, onSignUp, onAdminLogin, onLogin }) {

  const [role, setRole] = useState('user');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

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

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setMessage('');
            }}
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
