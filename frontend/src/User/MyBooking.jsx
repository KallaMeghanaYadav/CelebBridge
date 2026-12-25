
import React from "react";
import "./MyBooking.css";

// =================================
// REVIEW FORM
// =================================

function ReviewForm({ bookingId, onAddReview }) {
  const [open, setOpen] = React.useState(false);
  const [rating, setRating] = React.useState("");
  const [text, setText] = React.useState("");
  const [saving, setSaving] = React.useState(false);

  const submit = async () => {
    if (!rating || !text.trim()) {
      alert("Please enter a rating and review.");
      return;
    }

    try {
      setSaving(true);

      const success = await onAddReview(
        bookingId,
        Number(rating),
        text
      );

      if (success === false) return;

      setOpen(false);
      setRating("");
      setText("");
    } catch (error) {
      alert(error.message || "Unable to submit review.");
    } finally {
      setSaving(false);
    }
  };

  if (!open) {
    return (
      <button
        type="button"
        className="review-btn"
        onClick={() => setOpen(true)}
      >
        Write review
      </button>
    );
  }

  return (
    <div className="review-form">
      <label>
        Rating
        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        >
          <option value="">Choose stars</option>
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>
              {"★".repeat(n)}
            </option>
          ))}
        </select>
      </label>

      <label>
        Your review
        <textarea
          rows="3"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </label>

      <button
        type="button"
        className="review-btn"
        disabled={!rating || !text.trim() || saving}
        onClick={submit}
      >
        {saving ? "Saving..." : "Submit review"}
      </button>
    </div>
  );
}

// =================================
// PAYMENT BUTTON
// =================================

function PaymentButton({ booking, payment, onPay }) {
  const [loading, setLoading] = React.useState(false);

  const paymentStatus = String(
    payment?.status ||
    booking.payment?.status ||
    booking.paymentStatus ||
    booking.payment_status ||
    ""
  ).trim().toLowerCase();

  const handlePayment = async () => {
    if (!onPay) {
      alert("Payment service is not connected.");
      return;
    }

    try {
      setLoading(true);
      await onPay(booking);
    } catch (error) {
      alert(error.message || "Unable to create payment.");
    } finally {
      setLoading(false);
    }
  };

  if (paymentStatus === "paid" || paymentStatus === "completed") {
    return (
      <span className="confirmed-message">
        Payment Completed ✓
      </span>
    );
  }

  if (paymentStatus === "pending") {
    return (
      <span className="confirmed-message">
        Payment Record Pending
      </span>
    );
  }

  return (
    <button
      type="button"
      className="pay-booking-btn"
      disabled={loading}
      onClick={handlePayment}
    >
      {loading
        ? "Processing..."
        : paymentStatus === "failed"
          ? "Retry Payment"
          : "Pay Now"}
    </button>
  );
}

// =================================
// MY BOOKINGS
// =================================

function MyBookings({
  bookings = [],
  payments = [],
  onBack,
  onCancelBooking,
  reviewedIds = [],
  onAddReview,
  onPay
}) {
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

  const getBookingStatus = (booking) =>
    String(booking.status || "Pending Review")
      .trim()
      .toLowerCase();

  const getStatusClass = (status) => {
    const normalized = String(status || "").trim().toLowerCase();

    if (normalized === "confirmed" || normalized === "completed") {
      return "confirmed";
    }

    if (normalized === "cancelled") {
      return "cancelled";
    }

    return "pending";
  };

  const getPayment = (booking) =>
    payments.find(
      (item) => item.booking_id === booking.id
    ) || booking.payment || null;

  return (
    <div className="my-bookings-page">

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

      <section className="my-bookings-title">
        <span>YOUR BOOKINGS</span>
        <h1>My Bookings</h1>
        <p>
          Manage and track all your celebrity booking requests
          in one place.
        </p>
      </section>

      <section className="booking-summary">

        <div className="summary-card">
          <h2>{bookings.length}</h2>
          <p>Total Bookings</p>
        </div>

        <div className="summary-card">
          <h2>
            {bookings.filter(
              (b) => getBookingStatus(b) === "pending review"
            ).length}
          </h2>
          <p>Pending</p>
        </div>

        <div className="summary-card">
          <h2>
            {bookings.filter(
              (b) => getBookingStatus(b) === "confirmed"
            ).length}
          </h2>
          <p>Confirmed</p>
        </div>

        <div className="summary-card">
          <h2>
            {bookings.filter(
              (b) => getBookingStatus(b) === "cancelled"
            ).length}
          </h2>
          <p>Cancelled</p>
        </div>

      </section>

      <section className="booking-list-section">

        <div className="booking-list-heading">
          <h2>All Bookings</h2>
          <span>{bookings.length} booking(s)</span>
        </div>

        {bookings.length === 0 ? (

          <div className="empty-bookings">
            <div className="empty-booking-icon">✦</div>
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
                booking.celebrity?.name ||
                booking.celebrity_name ||
                "Selected Celebrity";

              const status = getBookingStatus(booking);
              const payment = getPayment(booking);

              const amount =
                payment?.amount ??
                booking.total_amount ??
                booking.amount ??
                booking.budget;

              return (
                <div
                  className="my-booking-card"
                  key={booking.id}
                >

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

                  <div className="booking-card-details">

                    <div className="booking-info">
                      <span>Event Type</span>
                      <strong>
                        {booking.eventType || booking.event_type || "Not provided"}
                      </strong>
                    </div>

                    <div className="booking-info">
                      <span>Event Date</span>
                      <strong>
                        {formatDate(booking.eventDate || booking.event_date)}
                      </strong>
                    </div>

                    <div className="booking-info">
                      <span>Event Time</span>
                      <strong>
                        {booking.eventTime || booking.event_time || "Not provided"}
                      </strong>
                    </div>

                    <div className="booking-info">
                      <span>Location</span>
                      <strong>
                        {booking.eventLocation || booking.event_location || "Not provided"}
                      </strong>
                    </div>

                    <div className="booking-info">
                      <span>Estimated Budget</span>
                      <strong>
                        {booking.budget || "Not provided"}
                      </strong>
                    </div>

                  </div>

                  {status === "confirmed" && (
                    <div className="booking-payment-details">

                      <div className="booking-info">
                        <span>Payment Amount</span>
                        <strong>
                          {amount != null
                            ? `₹${Number(amount).toLocaleString("en-IN")}`
                            : "Awaiting amount"}
                        </strong>
                      </div>

                      <div className="booking-info">
                        <span>Payment Status</span>
                        <strong>
                          {payment?.status || "Not initiated"}
                        </strong>
                      </div>

                    </div>
                  )}

                  <div className="booking-card-footer">

                    <span>
                      Submitted:{" "}
                      {booking.submittedAt || booking.created_at
                        ? new Date(
                            booking.submittedAt || booking.created_at
                          ).toLocaleDateString("en-IN")
                        : "Not available"}
                    </span>

                    {status === "pending review" && (
                      <button
                        className="cancel-booking-btn"
                        onClick={() => {
                          if (
                            window.confirm(
                              "Are you sure you want to cancel this booking?"
                            ) && onCancelBooking
                          ) {
                            onCancelBooking(booking.id);
                          }
                        }}
                      >
                        Cancel Booking
                      </button>
                    )}

                    {status === "cancelled" && (
                      <span className="cancelled-message">
                        Booking Cancelled
                      </span>
                    )}

                    {status === "confirmed" && (
                      <>
                        <span className="confirmed-message">
                          Booking Confirmed ✓
                        </span>

                        <PaymentButton
                          booking={booking}
                          payment={payment}
                          onPay={onPay}
                        />
                      </>
                    )}

                    {status === "completed" && (
                      reviewedIds.includes(booking.celebrity_id) ? (
                        <span className="confirmed-message">
                          Review submitted ✓
                        </span>
                      ) : (
                        <ReviewForm
                          bookingId={booking.id}
                          onAddReview={onAddReview}
                        />
                      )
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
