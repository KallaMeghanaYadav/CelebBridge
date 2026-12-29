
import React, { useState } from 'react';
import { supabase } from './lib/supabase/client';
import './ForgotPassword.css';

function ForgotPassword({ onBack, initialEmail = '' }) {
  const [email, setEmail] = useState(initialEmail);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo: `${window.location.origin}/reset-password`,
        }
      );

      if (error) {
        setError(error.message);
      } else {
        setMessage(
          'If an account exists with this email, a password reset link will be sent. Please check your inbox.'
        );
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-password-container">
      <div className="forgot-password-box">
        <h1>CelebBridge<span>.</span></h1>
        <h2>Forgot Password?</h2>
        <p>
          Enter your registered email address. We will send you a password reset link.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your registered email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setMessage('');
              setError('');
            }}
            required
          />

          {message && <p className="forgot-success">{message}</p>}
          {error && <p className="forgot-error">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? 'Sending...' : 'Send Reset Link'}
          </button>
        </form>

        <button
          type="button"
          className="forgot-back-button"
          onClick={onBack}
        >
          Back to Login
        </button>
      </div>
    </div>
  );
}

export default ForgotPassword;
