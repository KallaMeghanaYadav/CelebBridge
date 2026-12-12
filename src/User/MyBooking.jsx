
import React from "react";
import "./MyBookings.css";

function MyBookings({ bookings = [], onBack, onCancelBooking }) {

  const formatDate = (date) => {
    if (!date) return "Not provided";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "long",
        year: "numeric"
      }
    );
  };

  const getStatusClass = (status) => {
    if (status === "Confirmed") return "confirmed";
    if (status === "Cancelled") return "cancelled";
    return "pending";
  };

  return (
    <div className="my-bookings-page">

      {/* HEADER */}
      <header className="my-bookings-header">
        <div className="my-bookings-logo">
          CELEBBRIDGE ✦
        </div>

        <button
          className="my-bookings-back-btn"
          onClick={onBack}
        >
          ← Back to Dashboard
        </button>
      </header>

      {/* PAGE TITLE */}
      <section className="my-bookings-title">
        <span>YOUR BOOKINGS</span>
        <h1>My Bookings</h1>
        <p>
          Manage and track all your celebrity booking requests
          in one place.
        </p>
      </section>

      {/* BOOKING SUMMARY */}
      <section className="booking-summary">

        <div className="summary-card">
          <h2>{bookings.length}</h2>
          <p>Total Bookings</p>
        </div>

        <div className="summary-card">
          <h2>
            {bookings.filter(
              (b) => b.status === "Pending Review"
            ).length}
          </h2>
          <p>Pending</p>
        </div>

        <div className="summary-card">
          <h2>
            {bookings.filter(
              (b) => b.status === "Confirmed"
            ).length}
          </h2>
          <p>Confirmed</p>
        </div>

        <div className="summary-card">
          <h2>
            {bookings.filter(
              (b) => b.status === "Cancelled"
            ).length}
          </h2>
          <p>Cancelled</p>
        </div>

      </section>

      {/* BOOKINGS LIST */}
      <section className="booking-list-section">

        <div className="booking-list-heading">
          <h2>All Bookings</h2>
          <span>{bookings.length} booking(s)</span>
        </div>

        {bookings.length === 0 ? (

          <div className="empty-bookings">

            <div className="empty-booking-icon">
              ✦
            </div>

            <h2>No Bookings Yet</h2>

            <p>
              You haven't booked any celebrities yet.
              Start exploring and make your first booking!
            </p>

            <button onClick={onBack}>
              Explore Celebrities
            </button>

          </div>

        ) : (

          <div className="booking-cards">

            {bookings.map((booking) => {

              const celebrityName =
                booking.celebrity?.name || "Selected Celebrity";

              return (

                <div
                  className="my-booking-card"
                  key={booking.id}
                >

                  {/* CARD TOP */}
                  <div className="booking-card-top">

                    <div>
                      <span className="booking-id">
                        Booking ID: {booking.id}
                      </span>

                      <h3>{celebrityName}</h3>

                      <p className="booking-category">
                        {booking.celebrity?.category || "Celebrity"}
                      </p>
                    </div>

                    <span
                      className={`booking-status ${getStatusClass(
                        booking.status
                      )}`}
                    >
                      {booking.status || "Pending Review"}
                    </span>

                  </div>

                  {/* DETAILS */}
                  <div className="booking-card-details">

                    <div className="booking-info">
                      <span>Event Type</span>
                      <strong>{booking.eventType || "Not provided"}</strong>
                    </div>

                    <div className="booking-info">
                      <span>Event Date</span>
                      <strong>{formatDate(booking.eventDate)}</strong>
                    </div>

                    <div className="booking-info">
                      <span>Event Time</span>
                      <strong>{booking.eventTime || "Not provided"}</strong>
                    </div>

                    <div className="booking-info">
                      <span>Location</span>
                      <strong>{booking.eventLocation || "Not provided"}</strong>
                    </div>

                    <div className="booking-info">
                      <span>Estimated Budget</span>
                      <strong>{booking.budget || "Not provided"}</strong>
                    </div>

                  </div>

                  {/* FOOTER */}
                  <div className="booking-card-footer">

                    <span>
                      Submitted:{" "}
                      {booking.submittedAt
                        ? new Date(booking.submittedAt).toLocaleDateString("en-IN")
                        : "Not available"}
                    </span>

                    {booking.status !== "Cancelled" &&
                      booking.status !== "Confirmed" && (

                        <button
                          className="cancel-booking-btn"
                          onClick={() => {
                            const confirmCancel = window.confirm(
                              "Are you sure you want to cancel this booking?"
                            );

                            if (confirmCancel && onCancelBooking) {
                              onCancelBooking(booking.id);
                            }
                          }}
                        >
                          Cancel Booking
                        </button>

                    )}

                    {booking.status === "Cancelled" && (
                      <span className="cancelled-message">
                        Booking Cancelled
                      </span>
                    )}

                    {booking.status === "Confirmed" && (
                      <span className="confirmed-message">
                        Booking Confirmed ✓
                      </span>
                    )}

                  </div>

                </div>

              );
            })}

          </div>

        )}

      </section>

    </div>
  );
}

export default MyBookings;
