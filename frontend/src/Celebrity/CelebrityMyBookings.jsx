
import React, { useMemo, useState } from "react";
import "./CelebrityMyBookings.css";

function CelebrityMyBookings({
  bookings = [],
  onBack,
  onUpdateBookingStatus,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [updatingBookingId, setUpdatingBookingId] = useState(null);

  const getStatus = (status) => {
    const value = String(status || "").toLowerCase();

    if (value.includes("pending")) return "Pending";
    if (value.includes("confirm")) return "Confirmed";
    if (value.includes("complet")) return "Completed";
    if (value.includes("cancel")) return "Cancelled";
    if (value.includes("reject")) return "Rejected";

    return status || "Pending";
  };

  const getCustomerName = (booking) =>
    booking.userName ||
    booking.customerName ||
    booking.name ||
    booking.fullName ||
    booking.contactName ||
    "Guest User";

  const getEventName = (booking) =>
    booking.eventType ||
    booking.eventName ||
    booking.event ||
    booking.occasion ||
    "Event Booking";

  const getEventDate = (booking) =>
    booking.eventDate ||
    booking.date ||
    booking.bookingDate ||
    "";

  const getLocation = (booking) =>
    booking.location ||
    booking.venue ||
    booking.eventLocation ||
    booking.address ||
    "Location not provided";

  const getAmount = (booking) =>
    booking.amount ??
    booking.budget ??
    booking.bookingAmount ??
    booking.price ??
    null;

  const formatDate = (dateValue) => {
    if (!dateValue) return "Date not provided";

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) return dateValue;

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatAmount = (amount) => {
    if (amount === null || amount === undefined || amount === "") {
      return "Not specified";
    }

    const numericAmount = Number(amount);

    if (Number.isNaN(numericAmount)) return String(amount);

    return `₹${numericAmount.toLocaleString("en-IN")}`;
  };

  // =====================================
  // MARK BOOKING AS COMPLETED
  // =====================================

  const handleMarkCompleted = async (booking) => {
    if (!booking?.id || updatingBookingId !== null) return;

    if (getStatus(booking.status) !== "Confirmed") {
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to mark this booking as completed?"
    );

    if (!confirmed) return;

    try {
      setUpdatingBookingId(booking.id);

      const success = await onUpdateBookingStatus(
        booking.id,
        "Completed"
      );

      if (!success) {
        console.error(
          "Booking completion was not successful."
        );
        return;
      }

      // Close the details modal only after successful update.
      setSelectedBooking(null);

    } catch (error) {
      console.error(
        "Unable to complete booking:",
        error
      );

      window.alert(
        "Unable to mark this booking as completed. Please try again."
      );
    } finally {
      setUpdatingBookingId(null);
    }
  };

  // =====================================
  // BOOKING STATISTICS
  // =====================================

  const statusCounts = useMemo(() => {
    const counts = {
      All: bookings.length,
      Pending: 0,
      Confirmed: 0,
      Completed: 0,
      Cancelled: 0,
      Rejected: 0,
    };

    bookings.forEach((booking) => {
      const status = getStatus(booking.status);

      if (counts[status] !== undefined) {
        counts[status] += 1;
      }
    });

    return counts;
  }, [bookings]);

  // =====================================
  // SEARCH AND FILTER BOOKINGS
  // =====================================

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const status = getStatus(booking.status);

      const matchesStatus =
        selectedStatus === "All" || status === selectedStatus;

      const searchText = [
        getCustomerName(booking),
        getEventName(booking),
        getLocation(booking),
        booking.id,
        booking.email,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchText.includes(
        searchTerm.toLowerCase().trim()
      );

      return matchesStatus && matchesSearch;
    });
  }, [bookings, selectedStatus, searchTerm]);

  const filters = [
    "All",
    "Pending",
    "Confirmed",
    "Completed",
    "Cancelled",
    "Rejected",
  ];

  return (
    <div className="celebrity-bookings-page">
      {/* MAIN CONTENT */}
      <main className="celebrity-bookings-main">
        <header className="cb-topbar">
          <div>
            <p className="cb-topbar-label">
              CELEBRITY WORKSPACE
            </p>
            <h2>My Bookings</h2>
          </div>

          <button
            type="button"
            className="cb-dashboard-button"
            onClick={onBack}
          >
            ← Dashboard
          </button>
        </header>

        <section className="cb-bookings-welcome">
          <div>
            <p className="cb-eyebrow">BOOKING OVERVIEW</p>
            <h1>Manage Your Bookings</h1>
            <p>
              Keep track of all your event bookings in one place.
            </p>
          </div>

          <div className="cb-bookings-total">
            <span>Total Bookings</span>
            <strong>{bookings.length}</strong>
          </div>
        </section>

        {/* SUMMARY CARDS */}
        <section className="cb-booking-stats">
          <div className="cb-stat-card">
            <div className="cb-stat-icon">▣</div>
            <p>Total Bookings</p>
            <h2>{statusCounts.All}</h2>
            <span>All booking records</span>
          </div>

          <div className="cb-stat-card pending">
            <div className="cb-stat-icon">◷</div>
            <p>Pending</p>
            <h2>{statusCounts.Pending}</h2>
            <span>Awaiting response</span>
          </div>

          <div className="cb-stat-card confirmed">
            <div className="cb-stat-icon">✓</div>
            <p>Confirmed</p>
            <h2>{statusCounts.Confirmed}</h2>
            <span>Approved bookings</span>
          </div>

          <div className="cb-stat-card completed">
            <div className="cb-stat-icon">★</div>
            <p>Completed</p>
            <h2>{statusCounts.Completed}</h2>
            <span>Finished events</span>
          </div>

          <div className="cb-stat-card cancelled">
            <div className="cb-stat-icon">×</div>
            <p>Cancelled</p>
            <h2>{statusCounts.Cancelled}</h2>
            <span>Cancelled bookings</span>
          </div>
        </section>

        {/* BOOKINGS SECTION */}
        <section className="cb-bookings-section">
          <div className="cb-section-heading">
            <div>
              <h2>All Bookings</h2>
              <p>View and track your booking activity.</p>
            </div>

            <span className="cb-results-count">
              {filteredBookings.length} result(s)
            </span>
          </div>

          {/* SEARCH */}
          <div className="cb-booking-toolbar">
            <div className="cb-search-box">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search by customer, event or booking ID..."
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(event.target.value)
                }
              />
            </div>
          </div>

          {/* FILTERS */}
          <div className="cb-booking-filters">
            {filters.map((status) => (
              <button
                type="button"
                key={status}
                className={
                  selectedStatus === status ? "selected" : ""
                }
                onClick={() => setSelectedStatus(status)}
              >
                {status}
                <span>{statusCounts[status]}</span>
              </button>
            ))}
          </div>

          {/* BOOKING LIST */}
          <div className="cb-booking-list">
            {filteredBookings.length > 0 ? (
              filteredBookings.map((booking, index) => {
                const status = getStatus(booking.status);
                const isUpdating =
                  updatingBookingId === booking.id;

                return (
                  <article
                    className="cb-booking-card"
                    key={booking.id || index}
                  >
                    <div className="cb-booking-card-top">
                      <div className="cb-customer-avatar">
                        {getCustomerName(booking)
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <div className="cb-customer-info">
                        <h3>{getCustomerName(booking)}</h3>
                        <p>
                          Booking ID:{" "}
                          {booking.id || `CB-${index + 1}`}
                        </p>
                      </div>

                      <span
                        className={`cb-status-badge ${status
                          .toLowerCase()
                          .replace(/\s+/g, "-")}`}
                      >
                        {status}
                      </span>
                    </div>

                    <div className="cb-booking-details">
                      <div>
                        <span>EVENT TYPE</span>
                        <strong>{getEventName(booking)}</strong>
                      </div>

                      <div>
                        <span>EVENT DATE</span>
                        <strong>
                          {formatDate(getEventDate(booking))}
                        </strong>
                      </div>

                      <div>
                        <span>LOCATION</span>
                        <strong>{getLocation(booking)}</strong>
                      </div>

                      <div>
                        <span>BOOKING AMOUNT</span>
                        <strong>
                          {formatAmount(getAmount(booking))}
                        </strong>
                      </div>
                    </div>

                    <div className="cb-booking-card-footer">
                      <span>
                        Submitted:{" "}
                        {formatDate(
                          booking.submittedAt || booking.createdAt
                        )}
                      </span>

                      <div className="cb-booking-actions">
                        {status === "Confirmed" && (
                          <button
                            type="button"
                            className="cb-complete-booking-button"
                            disabled={
                              isUpdating ||
                              updatingBookingId !== null
                            }
                            onClick={() =>
                              handleMarkCompleted(booking)
                            }
                          >
                            {isUpdating
                              ? "Updating..."
                              : "✓ Mark as Completed"}
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() =>
                            setSelectedBooking(booking)
                          }
                        >
                          View Details →
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })
            ) : (
              <div className="cb-empty-state">
                <div className="cb-empty-icon">▣</div>
                <h3>No bookings found</h3>
                <p>
                  {bookings.length === 0
                    ? "You don't have any bookings yet."
                    : "Try changing your search or selected status filter."}
                </p>

                {(searchTerm || selectedStatus !== "All") && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm("");
                      setSelectedStatus("All");
                    }}
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* BOOKING DETAILS MODAL */}
      {selectedBooking && (
        <div
          className="cb-modal-overlay"
          onClick={() => setSelectedBooking(null)}
        >
          <div
            className="cb-booking-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cb-modal-header">
              <div>
                <p>BOOKING INFORMATION</p>
                <h2>Booking Details</h2>
              </div>

              <button
                type="button"
                className="cb-modal-close"
                onClick={() => setSelectedBooking(null)}
              >
                ×
              </button>
            </div>

            <div className="cb-modal-status-row">
              <span>Current Status</span>
              <span
                className={`cb-status-badge ${getStatus(
                  selectedBooking.status
                )
                  .toLowerCase()
                  .replace(/\s+/g, "-")}`}
              >
                {getStatus(selectedBooking.status)}
              </span>
            </div>

            <div className="cb-modal-details">
              <div>
                <span>Booking ID</span>
                <strong>
                  {selectedBooking.id || "Not available"}
                </strong>
              </div>

              <div>
                <span>Customer Name</span>
                <strong>
                  {getCustomerName(selectedBooking)}
                </strong>
              </div>

              <div>
                <span>Email</span>
                <strong>
                  {selectedBooking.email || "Not provided"}
                </strong>
              </div>

              <div>
                <span>Phone</span>
                <strong>
                  {selectedBooking.phone ||
                    selectedBooking.contactNumber ||
                    selectedBooking.mobile ||
                    "Not provided"}
                </strong>
              </div>

              <div>
                <span>Event Type</span>
                <strong>
                  {getEventName(selectedBooking)}
                </strong>
              </div>

              <div>
                <span>Event Date</span>
                <strong>
                  {formatDate(getEventDate(selectedBooking))}
                </strong>
              </div>

              <div>
                <span>Location</span>
                <strong>
                  {getLocation(selectedBooking)}
                </strong>
              </div>

              <div>
                <span>Booking Amount</span>
                <strong>
                  {formatAmount(getAmount(selectedBooking))}
                </strong>
              </div>

              <div className="cb-modal-message">
                <span>Additional Message</span>
                <p>
                  {selectedBooking.message ||
                    selectedBooking.description ||
                    selectedBooking.requirements ||
                    "No additional message provided."}
                </p>
              </div>
            </div>

            {/* COMPLETE BOOKING FROM DETAILS MODAL */}
            {getStatus(selectedBooking.status) === "Confirmed" && (
              <button
                type="button"
                className="cb-complete-booking-button"
                disabled={updatingBookingId !== null}
                onClick={() =>
                  handleMarkCompleted(selectedBooking)
                }
              >
                {updatingBookingId === selectedBooking.id
                  ? "Updating..."
                  : "✓ Mark as Completed"}
              </button>
            )}

            <button
              type="button"
              className="cb-modal-done"
              onClick={() => setSelectedBooking(null)}
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CelebrityMyBookings;
