
import React from "react";
import "./BookingConfirmation.css";

function BookingConfirmation({ booking, onExplore, onDashboard }) {

  if (!booking) {
    return (
      <div className="confirmation-page">
        <div className="confirmation-card">
          <h2>No booking details found</h2>
          <p>Please submit a booking request first.</p>
          <button onClick={onExplore}>
            Explore Celebrities
          </button>
        </div>
      </div>
    );
  }

  const celebrityName =
    booking.celebrity?.name || "Selected Celebrity";

  const category =
    booking.celebrity?.category || "Celebrity";

  const formattedDate = booking.eventDate
    ? new Date(`${booking.eventDate}T00:00:00`).toLocaleDateString(
        "en-IN",
        {
          day: "2-digit",
          month: "long",
          year: "numeric"
        }
      )
    : "Not provided";

  return (
    <div className="confirmation-page">

      {/* HEADER */}
      <header className="confirmation-header">
        <p>CELEBBRIDGE ✦</p>
      </header>

      {/* CONFIRMATION CARD */}
      <div className="confirmation-card">

        <div className="confirmation-success-icon">
          ✓
        </div>

        <span className="confirmation-eyebrow">
          BOOKING REQUEST RECEIVED
        </span>

        <h1>Booking Request Submitted!</h1>

        <p className="confirmation-description">
          Your booking request for <strong>{celebrityName}</strong>
          has been submitted successfully.
        </p>

        <div className="confirmation-status">
          <span>Status</span>
          <strong>Pending Review</strong>
        </div>

        {/* BOOKING DETAILS */}
        <div className="confirmation-details">

          <h2>Booking Summary</h2>

          <div className="confirmation-detail-row">
            <span>Celebrity</span>
            <strong>{celebrityName}</strong>
          </div>

          <div className="confirmation-detail-row">
            <span>Category</span>
            <strong>{category}</strong>
          </div>

          <div className="confirmation-detail-row">
            <span>Event Type</span>
            <strong>{booking.eventType}</strong>
          </div>

          <div className="confirmation-detail-row">
            <span>Event Date</span>
            <strong>{formattedDate}</strong>
          </div>

          <div className="confirmation-detail-row">
            <span>Event Time</span>
            <strong>{booking.eventTime}</strong>
          </div>

          <div className="confirmation-detail-row">
            <span>Location</span>
            <strong>{booking.eventLocation}</strong>
          </div>

          <div className="confirmation-detail-row">
            <span>Estimated Budget</span>
            <strong>{booking.budget}</strong>
          </div>

        </div>

        <p className="confirmation-note">
          This is a demo booking request, not a confirmed booking.
          The administrator must review the request. Backend
          integration is required to permanently save and process it.
        </p>

        {/* ACTION BUTTONS */}
        <div className="confirmation-actions">

          <button
            className="confirmation-primary-btn"
            onClick={onExplore}
          >
            Explore More Celebrities
          </button>

          <button
            className="confirmation-secondary-btn"
            onClick={onDashboard}
          >
            Go to Dashboard
          </button>

        </div>

      </div>

    </div>
  );
}

export default BookingConfirmation;
