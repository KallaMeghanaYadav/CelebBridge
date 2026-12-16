
import React, { useState } from "react";
import "./BookCelebrity.css";

function BookCelebrity({ celebrity, onBack, onSubmitBooking }) {

  const [formData, setFormData] = useState({
    eventType: "",
    eventDate: "",
    eventTime: "",
    eventLocation: "",
    budget: "",
    contactNumber: "",
    requirements: ""
  });

  // =====================================
  // HANDLE FORM CHANGES
  // =====================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    // Allow only 10 digits in contact number
    if (name === "contactNumber") {
      const numbersOnly = value.replace(/\D/g, "").slice(0, 10);

      setFormData((previous) => ({
        ...previous,
        contactNumber: numbersOnly
      }));

      return;
    }

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // =====================================
  // SUBMIT BOOKING REQUEST
  // =====================================

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!celebrity) {
      alert("Please select a celebrity before booking.");
      return;
    }

    // Validate contact number
    if (!/^[0-9]{10}$/.test(formData.contactNumber)) {
      alert("Please enter a valid 10-digit contact number.");
      return;
    }

    // Validate event date year
    const selectedYear = formData.eventDate.split("-")[0];

    if (!/^\d{4}$/.test(selectedYear)) {
      alert("Please enter a valid event date with a four-digit year.");
      return;
    }

    if (!onSubmitBooking || typeof onSubmitBooking !== "function") {
      alert("Booking submission is not connected. Please try again.");
      console.error("onSubmitBooking function is missing.");
      return;
    }

    const bookingDetails = {
      celebrity: celebrity,
      celebrityName: celebrity.name || "Selected Celebrity",

      eventType: formData.eventType,
      eventDate: formData.eventDate,
      eventTime: formData.eventTime,
      eventLocation: formData.eventLocation,
      budget: formData.budget,
      contactNumber: formData.contactNumber,
      requirements: formData.requirements
    };

    console.log("Submitting booking request:", bookingDetails);

    onSubmitBooking(bookingDetails);
  };

  // =====================================
  // CHECK SELECTED CELEBRITY
  // =====================================

  if (!celebrity) {
    return (
      <div className="booking-page">
        <div className="booking-message">

          <h2>No celebrity selected</h2>

          <p>
            Please select a celebrity before booking.
          </p>

          <button type="button" onClick={onBack}>
            Back to Explore
          </button>

        </div>
      </div>
    );
  }

  // =====================================
  // MAIN JSX
  // =====================================

  return (
    <div className="booking-page">

      {/* HEADER */}
      <header className="booking-header">

        <button
          type="button"
          className="booking-back-btn"
          onClick={onBack}
        >
          ← Back to Explore
        </button>

        <p>CELEBBRIDGE ✦</p>

      </header>

      {/* BOOKING TITLE */}
      <div className="booking-title">

        <span>MAKE YOUR EVENT SPECIAL</span>

        <h1>Book Your Celebrity</h1>

        <p>
          Fill in your event details to request a celebrity booking.
        </p>

      </div>

      <div className="booking-layout">

        {/* SELECTED CELEBRITY CARD */}
        <div className="selected-celebrity-card">

          <div className="booking-celebrity-image">

            {celebrity.image && (
              <img
                src={celebrity.image}
                alt={celebrity.name || "Selected celebrity"}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            )}

            <span>
              {celebrity.initial ||
                celebrity.name?.charAt(0) ||
                "C"}
            </span>

          </div>

          <div className="booking-celebrity-info">

            <span>YOUR SELECTED CELEBRITY</span>

            <h2>{celebrity.name}</h2>

            <p>
              {celebrity.category || "Celebrity"} | Telugu Entertainment
            </p>

          </div>

        </div>

        {/* BOOKING FORM */}
        <div className="booking-form-card">

          <h2>Event Details</h2>

          <p className="booking-form-subtitle">
            Provide the information below.
          </p>

          <form onSubmit={handleSubmit}>

            <div className="booking-form-grid">

              {/* EVENT TYPE */}
              <div className="booking-field">

                <label>Event Type *</label>

                <select
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  required
                >

                  <option value="">Select event type</option>
                  <option value="Wedding">Wedding</option>
                  <option value="Birthday">Birthday Party</option>
                  <option value="Corporate">Corporate Event</option>
                  <option value="College">College Fest</option>
                  <option value="Concert">Concert</option>
                  <option value="Private">Private Party</option>
                  <option value="Shop Inauguration">Shop Inauguration</option>
                  <option value="Other">Other</option>

                </select>

              </div>

              {/* EVENT DATE */}
              <div className="booking-field">

                <label>Event Date *</label>

                <input
                  type="date"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleChange}
                  min={new Date().toLocaleDateString("en-CA")}
                  max="9999-12-31"
                  required
                />

              </div>

              {/* EVENT TIME */}
              <div className="booking-field">

                <label>Event Time *</label>

                <input
                  type="time"
                  name="eventTime"
                  value={formData.eventTime}
                  onChange={handleChange}
                  required
                />

              </div>

              {/* EVENT LOCATION */}
              <div className="booking-field">

                <label>Event Location *</label>

                <input
                  type="text"
                  name="eventLocation"
                  placeholder="Enter city or venue"
                  value={formData.eventLocation}
                  onChange={handleChange}
                  required
                />

              </div>

              {/* ESTIMATED BUDGET */}
              <div className="booking-field">

                <label>Estimated Budget *</label>

                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  required
                >

                  <option value="">Select your budget</option>
                  <option value="₹20,000 - ₹50,000">
                    ₹20,000 - ₹50,000
                  </option>
                  <option value="₹50,000 - ₹1 Lakh">
                    ₹50,000 - ₹1 Lakh
                  </option>
                  <option value="₹1 - ₹5 Lakhs">
                    ₹1 - ₹5 Lakhs
                  </option>
                  <option value="₹5 - ₹10 Lakhs">
                    ₹5 - ₹10 Lakhs
                  </option>
                  <option value="₹10 - ₹25 Lakhs">
                    ₹10 - ₹25 Lakhs
                  </option>
                  <option value="Above ₹25 Lakhs">
                    Above ₹25 Lakhs
                  </option>

                </select>

              </div>

              {/* CONTACT NUMBER */}
              <div className="booking-field">

                <label>Contact Number *</label>

                <input
                  type="tel"
                  name="contactNumber"
                  placeholder="Enter your 10-digit phone number"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  pattern="[0-9]{10}"
                  maxLength={10}
                  inputMode="numeric"
                  title="Enter exactly 10 digits"
                  required
                />

              </div>

              {/* ADDITIONAL REQUIREMENTS */}
              <div className="booking-field full-width">

                <label>Additional Requirements</label>

                <textarea
                  name="requirements"
                  placeholder="Tell us more about your event..."
                  value={formData.requirements}
                  onChange={handleChange}
                  rows="4"
                />

              </div>

            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="submit-booking-btn"
            >
              Submit Booking Request →
            </button>

            <p className="booking-note">
              * Required fields. Submitting this demo form does not
              guarantee celebrity availability or confirm a booking.
            </p>

          </form>

        </div>

      </div>

    </div>
  );
}

export default BookCelebrity;
