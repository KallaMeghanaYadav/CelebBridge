import React from 'react';
import './Login.css';

function Login({ onBack }) {
  return (
    <div className="login-container">

      <div className="login-box">

        <h1>
          CelebBridge<span>.</span>
        </h1>

        <p>Welcome back!</p>

        <h2>Login to your account</h2>

        <form onSubmit={(e) => e.preventDefault()}>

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

<<<<<<< HEAD
        <p className="signup-text">
          Don't have an account?{' '}
          <a href="#signup">Sign Up</a>
        </p>

=======
        {/* Sign Up Link */}
        <p className="signup-text">
          Don't have an account?{' '}

          <button
            type="button"
            className="signup-link"
            onClick={onSignUp}
          >
            Sign Up
          </button>
        </p>

        {/* Back to Home */}
>>>>>>> 90d905c (commit)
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