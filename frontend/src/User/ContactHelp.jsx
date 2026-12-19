
import React, { useState } from "react";
import "./ContactHelp.css";

function ContactHelp({ onBack, onLogout }) {
  const initialForm = {
    fullName: "",
    email: "",
    subject: "",
    message: ""
  };

  const [formData, setFormData] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const faqs = [
    {
      question: "How can I book a celebrity?",
      answer:
        "Go to Explore Celebrities, select your preferred celebrity, open their profile and click Book Now. Fill in the event details and submit your booking request."
    },
    {
      question: "Is my booking confirmed immediately?",
      answer:
        "No. Submitting a booking request does not confirm availability. The request must be reviewed and approved by the administrator."
    },
    {
      question: "Where can I check my bookings?",
      answer:
        "Open the My Bookings section from your User Dashboard to view your booking requests and their statuses."
    },
    {
      question: "Can I update my personal information?",
      answer:
        "Yes. Open My Profile from your dashboard and select Edit Profile to update your personal details."
    },
    {
      question: "What should I do if I face a problem?",
      answer:
        "Use the contact form on this page to describe your issue and provide your registered email address."
    }
  ];

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const handleNewMessage = () => {
    setFormData(initialForm);
    setSubmitted(false);
  };

  return (
    <div className="contact-help-page">

      {/* HEADER */}
      <header className="help-header">

        <button
          type="button"
          className="help-back-btn"
          onClick={onBack}
        >
          ← Back to Dashboard
        </button>

        <p className="help-logo">CELEBBRIDGE ✦</p>

        <button
          type="button"
          className="help-logout-btn"
          onClick={onLogout}
        >
          Logout
        </button>

      </header>

      {/* PAGE TITLE */}
      <section className="help-page-title">
        <span>WE ARE HERE TO HELP</span>

        <h1>Contact & Help</h1>

        <p>
          Have a question or need assistance?
          We are happy to help you.
        </p>
      </section>

      {/* MAIN CONTENT */}
      <main className="help-main-content">

        {/* CONTACT FORM */}
        <section className="help-contact-card">

          <div className="help-section-heading">
            <span className="help-heading-icon">✉</span>

            <div>
              <h2>Send Us a Message</h2>
              <p>Share your question or concern with us.</p>
            </div>
          </div>

          {submitted ? (
            <div className="help-success-message">

              <div className="help-success-icon">✓</div>

              <h3>Message Submitted!</h3>

              <p>
                Thank you, {formData.fullName}.
                Your message has been recorded in this demo.
              </p>

              <p className="help-demo-note">
                This form does not send an actual email.
                Backend or email integration is required
                for the support team to receive messages.
              </p>

              <button
                type="button"
                className="help-submit-btn"
                onClick={handleNewMessage}
              >
                Send Another Message
              </button>

            </div>
          ) : (
            <form onSubmit={handleSubmit}>

              <div className="help-form-grid">

                <div className="help-field">
                  <label htmlFor="help-fullName">
                    Full Name *
                  </label>

                  <input
                    id="help-fullName"
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="help-field">
                  <label htmlFor="help-email">
                    Email Address *
                  </label>

                  <input
                    id="help-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="help-field help-full-width">
                  <label htmlFor="help-subject">
                    Subject *
                  </label>

                  <select
                    id="help-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="Booking Enquiry">
                      Booking Enquiry
                    </option>
                    <option value="Booking Status">
                      Booking Status
                    </option>
                    <option value="Profile or Account">
                      Profile or Account
                    </option>
                    <option value="Technical Issue">
                      Technical Issue
                    </option>
                    <option value="Other">
                      Other
                    </option>
                  </select>
                </div>

                <div className="help-field help-full-width">
                  <label htmlFor="help-message">
                    Your Message *
                  </label>

                  <textarea
                    id="help-message"
                    name="message"
                    placeholder="Describe your question or issue..."
                    value={formData.message}
                    onChange={handleChange}
                    rows="6"
                    required
                  />
                </div>

              </div>

              <button
                type="submit"
                className="help-submit-btn"
              >
                Submit Message →
              </button>

              <p className="help-form-note">
                * All fields are required.
              </p>

            </form>
          )}

        </section>

        {/* HELP INFORMATION */}
        <aside className="help-information-card">

          <div className="help-info-icon">🌌</div>

          <h2>How Can We Help?</h2>

          <p>
            CelebBridge makes it easier to explore celebrities
            and request bookings for your special events.
          </p>

          <div className="help-info-item">
            <span>🎤</span>
            <div>
              <h3>Booking Assistance</h3>
              <p>Get help understanding the celebrity booking process.</p>
            </div>
          </div>

          <div className="help-info-item">
            <span>👤</span>
            <div>
              <h3>Account Assistance</h3>
              <p>Find help with your profile and account information.</p>
            </div>
          </div>

          <div className="help-info-item">
            <span>📩</span>
            <div>
              <h3>General Enquiries</h3>
              <p>Send us your questions using the contact form.</p>
            </div>
          </div>

        </aside>

      </main>

      {/* FAQ SECTION */}
      <section className="help-faq-section">

        <div className="help-faq-heading">
          <span>QUICK SUPPORT</span>
          <h2>Frequently Asked Questions</h2>
          <p>Find answers to common questions about CelebBridge.</p>
        </div>

        <div className="help-faq-list">

          {faqs.map((faq, index) => (
            <details
              className="help-faq-item"
              key={index}
            >
              <summary>
                <span>{faq.question}</span>
                <span className="help-faq-arrow">+</span>
              </summary>

              <p>{faq.answer}</p>
            </details>
          ))}

        </div>

      </section>

    </div>
  );
}

export default ContactHelp;
