
import React, { useState } from "react";
import "./signup.css";

function SignUp({ onBack, onLogin }) {

  const [role, setRole] = useState("Shop Owner");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  // Handle Input Changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setMessage("");
  };

  // Handle Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    setMessage("Your registration details are submitted!");
  };

  return (
    <div className="signup-page">

      {/* Navbar */}
      <nav className="signup-navbar">

        <h2>
          Celeb<span>Bridge.</span>
        </h2>

        <button
          type="button"
          onClick={onBack}
        >
          ← Back to Login
        </button>

      </nav>

      {/* Main Section */}
      <main className="signup-main">

        <div className="signup-heading">

          <p className="signup-tag">
            ✦ YOUR WORLD. YOUR STAGE. ✦
          </p>

          <h1>Join the Galaxy of Stars</h1>

          <p>
            Create your account and connect with your favourite stars.
          </p>

        </div>

        {/* Registration Form */}
        <div className="signup-card">

          <h2>Create Account</h2>

          <p className="signup-subtitle">
            Begin your journey with CelebBridge
          </p>

          <form onSubmit={handleSubmit}>

            <label>Register As</label>

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option>Shop Owner</option>
              <option>Celebrity</option>
              <option>Celebrity Manager</option>
            </select>

            <label>Full Name</label>

            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <label>Email Address</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <label>Phone Number</label>

            <input
              type="tel"
              name="phone"
              placeholder="Enter 10 digit mobile number"
              pattern="[0-9]{10}"
              value={form.phone}
              onChange={handleChange}
              required
            />

            <label>Password</label>

            <div className="password-box">

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Create password"
                minLength="8"
                value={form.password}
                onChange={handleChange}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>

            <label>Confirm Password</label>

            <input
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm your password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />

            {/* Terms and Conditions */}
            <div className="terms-box">

              <input
                type="checkbox"
                id="terms"
                required
              />

              <label htmlFor="terms">
                I agree to the Terms and Conditions
              </label>

            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="signup-button"
            >
              Create Account →
            </button>

            {/* Registration Message */}
            {message && (
              <p className="signup-message">
                {message}
              </p>
            )}

          </form>

          {/* Login Navigation */}
          <p className="login-link">

            Already have an account?{" "}

            <button
              type="button"
              onClick={onLogin}
            >
              Sign In
            </button>

          </p>

        </div>

      </main>

      {/* Footer */}
      <footer className="signup-footer">

        <h3>
          Celeb<span>Bridge.</span>
        </h3>

        <p>
          Bridging fans and stars with dreams. © 2026
        </p>

      </footer>

    </div>
  );
}

export default SignUp;