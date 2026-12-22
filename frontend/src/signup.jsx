
import React, { useState } from "react";
import "./signup.css";

function SignUp({ onBack, onLogin }) {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setIsError(false);

    if (form.password !== form.confirmPassword) {
      setMessage("Passwords do not match!");
      setIsError(true);
      return;
    }

    if (form.password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      setIsError(true);
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          phone: form.phone.trim(),
          password: form.password,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Registration failed. Please try again."
        );
      }

      setIsError(false);
      setMessage(
        result.message || "Your account has been created successfully!"
      );

      setForm({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
      });
    } catch (error) {
      console.error("Signup error:", error);
      setIsError(true);
      setMessage(
        error.message || "Unable to connect to the server. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="signup-page">

      {/* Navbar */}
      <nav className="signup-navbar">
        <h2>
          Celeb<span>Bridge.</span>
        </h2>

        <button type="button" onClick={onBack}>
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

            <input
              type="text"
              value="Shop Owner / User"
              readOnly
              className="signup-role-field"
            />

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
              maxLength="10"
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
              disabled={isLoading}
            >
              {isLoading ? "Creating Account..." : "Create Account →"}
            </button>

            {/* Registration Message */}
            {message && (
              <p
                className="signup-message"
                style={{
                  color: isError ? "#ff6b81" : "#a8e6a3",
                }}
              >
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
