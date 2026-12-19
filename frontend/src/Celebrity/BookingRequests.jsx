
import React, { useMemo, useState, useEffect } from "react";
import "./BookingRequests.css";

function BookingRequests({
  bookings = [],
  onNavigate,
  onLogout,
  onUpdateBookingStatus,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [selectedBooking, setSelectedBooking] = useState(null);

  // =====================================
  // DEBUG: CHECK BOOKINGS FROM APP.JSX
  // =====================================

  useEffect(() => {
    console.log(
      "CELEBRITY SIDE RECEIVED BOOKINGS:",
      bookings
    );

    console.log(
      "TOTAL BOOKINGS RECEIVED:",
      bookings.length
    );
  }, [bookings]);

  // =====================================
  // SAFE BOOKING DATA
  // =====================================

  const safeBookings = Array.isArray(bookings)
    ? bookings.filter(
        (booking) =>
          booking && typeof booking === "object"
      )
    : [];

  // =====================================
  // HELPER FUNCTIONS
  // =====================================

  const getStatus = (status) => {
    if (
      !status ||
      status === "Pending"
    ) {
      return "Pending Review";
    }

    return status;
  };

  const getCelebrityName = (booking) => {
    return (
      booking.celebrity?.name ||
      booking.celebrityName ||
      "Celebrity not specified"
    );
  };

  const getUserName = (booking) => {
    return (
      booking.fullName ||
      booking.userName ||
      "User Booking"
    );
  };

  const formatDate = (date) => {
    if (!date) return "Not provided";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getBudget = (budget) => {
    if (!budget) return "Not specified";

    return String(budget).startsWith("₹")
      ? budget
      : `₹${budget}`;
  };

  // =====================================
  // BOOKING STATISTICS
  // =====================================

  const pendingCount = safeBookings.filter(
    (booking) =>
      getStatus(booking.status) === "Pending Review"
  ).length;

  const confirmedCount = safeBookings.filter(
    (booking) =>
      getStatus(booking.status) === "Confirmed"
  ).length;

  const rejectedCount = safeBookings.filter(
    (booking) =>
      getStatus(booking.status) === "Rejected"
  ).length;

  // =====================================
  // SEARCH AND FILTER
  // =====================================

  const filteredBookings = useMemo(() => {
    return safeBookings.filter((booking) => {
      const status = getStatus(booking.status);

      const matchesFilter =
        selectedFilter === "All" ||
        (selectedFilter === "Pending" &&
          status === "Pending Review") ||
        status === selectedFilter;

      const searchValue = searchTerm
        .trim()
        .toLowerCase();

      const searchableFields = [
        getUserName(booking),
        getCelebrityName(booking),
        booking.eventType || "",
        booking.eventLocation || "",
        booking.id || "",
      ];

      const matchesSearch =
        searchableFields.some((field) =>
          String(field).toLowerCase().includes(searchValue)
        );

      return matchesFilter && matchesSearch;
    });
  }, [safeBookings, selectedFilter, searchTerm]);

  // =====================================
  // UPDATE BOOKING STATUS
  // =====================================

  const handleStatusUpdate = (booking, newStatus) => {
    if (!booking.id) {
      alert("Booking ID is missing. Cannot update this booking.");
      return;
    }

    if (typeof onUpdateBookingStatus !== "function") {
      alert(
        "Booking status update is not connected in App.jsx yet."
      );
      console.error("onUpdateBookingStatus callback is missing.");
      return;
    }

    console.log(
      `Updating booking ${booking.id} to ${newStatus}`
    );

    onUpdateBookingStatus(booking.id, newStatus);

    setSelectedBooking(null);
  };

  // =====================================
  // MAIN JSX
  // =====================================

  return (
    <div className="booking-requests-page">

      <main className="booking-requests-main">

        {/* HEADER */}

        <header className="booking-requests-header">
          <div>
            <p className="booking-breadcrumb">
              Celebrity Portal / Booking Requests
            </p>

            <h1>Booking Requests</h1>

            <p className="booking-header-description">
              Review and manage booking requests received from users.
            </p>
          </div>

          <div className="booking-header-avatar">C</div>
        </header>

        {/* STATISTICS */}

        <section className="request-stats-grid">

          <div className="request-stat-card">
            <div className="request-stat-icon purple">
              ▣
            </div>

            <div>
              <p>Total Requests</p>
              <h2>{safeBookings.length}</h2>
              <span>All received requests</span>
            </div>
          </div>

          <div className="request-stat-card">
            <div className="request-stat-icon orange">
              ◷
            </div>

            <div>
              <p>Pending Requests</p>
              <h2>{pendingCount}</h2>
              <span>Awaiting your response</span>
            </div>
          </div>

          <div className="request-stat-card">
            <div className="request-stat-icon green">
              ✓
            </div>

            <div>
              <p>Confirmed</p>
              <h2>{confirmedCount}</h2>
              <span>Accepted requests</span>
            </div>
          </div>

          <div className="request-stat-card">
            <div className="request-stat-icon pink">
              ✕
            </div>

            <div>
              <p>Rejected</p>
              <h2>{rejectedCount}</h2>
              <span>Declined requests</span>
            </div>
          </div>

        </section>

        {/* REQUESTS PANEL */}

        <section className="booking-requests-panel">

          <div className="requests-panel-heading">
            <div>
              <h2>Incoming Requests</h2>

              <p>
                View the details and respond to your booking requests.
              </p>
            </div>
          </div>

          {/* SEARCH */}

          <div className="requests-toolbar">
            <div className="request-search">
              <span>⌕</span>

              <input
                type="text"
                placeholder="Search by user, celebrity, event, location or booking ID..."
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(event.target.value)
                }
              />
            </div>
          </div>

          {/* FILTERS */}

          <div className="request-filter-tabs">
            {[
              "All",
              "Pending",
              "Confirmed",
              "Rejected",
              "Cancelled",
            ].map((filter) => (
              <button
                type="button"
                key={filter}
                className={
                  selectedFilter === filter
                    ? "selected"
                    : ""
                }
                onClick={() => setSelectedFilter(filter)}
              >
                {filter}

                {filter === "Pending" && (
                  <span>{pendingCount}</span>
                )}
              </button>
            ))}
          </div>

          {/* REQUEST LIST */}

          <div className="booking-request-cards">

            {filteredBookings.length > 0 ? (

              filteredBookings.map((booking, index) => {
                const status = getStatus(booking.status);

                const isPending =
                  status === "Pending Review";

                return (
                  <article
                    className="booking-request-card"
                    key={booking.id || index}
                  >

                    {/* CARD HEADER */}

                    <div className="request-card-top">

                      <div className="request-user-info">
                        <div className="request-user-avatar">
                          {getUserName(booking)
                            .charAt(0)
                            .toUpperCase()}
                        </div>

                        <div>
                          <h3>{getUserName(booking)}</h3>

                          <p>
                            {booking.eventType || "Event Booking"}
                          </p>

                          <p>
                            Celebrity: {getCelebrityName(booking)}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`request-status ${
                          status === "Confirmed"
                            ? "status-confirmed"
                            : status === "Rejected"
                            ? "status-rejected"
                            : status === "Cancelled"
                            ? "status-cancelled"
                            : "status-pending"
                        }`}
                      >
                        {status}
                      </span>

                    </div>

                    {/* BOOKING DETAILS */}

                    <div className="request-card-details">

                      <div className="request-detail">
                        <span>BOOKING ID</span>
                        <strong>
                          {booking.id || "Not available"}
                        </strong>
                      </div>

                      <div className="request-detail">
                        <span>EVENT DATE</span>
                        <strong>
                          {formatDate(booking.eventDate)}
                        </strong>
                      </div>

                      <div className="request-detail">
                        <span>EVENT TIME</span>
                        <strong>
                          {booking.eventTime || "Not provided"}
                        </strong>
                      </div>

                      <div className="request-detail">
                        <span>LOCATION</span>
                        <strong>
                          {booking.eventLocation || "Not provided"}
                        </strong>
                      </div>

                      <div className="request-detail">
                        <span>OFFERED BUDGET</span>
                        <strong className="request-budget">
                          {getBudget(booking.budget)}
                        </strong>
                      </div>

                    </div>

                    {/* ACTION BUTTONS */}

                    <div className="request-card-bottom">

                      <button
                        type="button"
                        className="request-view-btn"
                        onClick={() =>
                          setSelectedBooking(
                            selectedBooking?.id === booking.id
                              ? null
                              : booking
                          )
                        }
                      >
                        {selectedBooking?.id === booking.id
                          ? "Hide Details"
                          : "View Details"}
                      </button>

                      {isPending && (
                        <div className="request-action-buttons">

                          <button
                            type="button"
                            className="request-reject-btn"
                            onClick={() =>
                              handleStatusUpdate(
                                booking,
                                "Rejected"
                              )
                            }
                          >
                            Reject
                          </button>

                          <button
                            type="button"
                            className="request-accept-btn"
                            onClick={() =>
                              handleStatusUpdate(
                                booking,
                                "Confirmed"
                              )
                            }
                          >
                            Accept Request
                          </button>

                        </div>
                      )}

                    </div>

                    {/* EXPANDED DETAILS */}

                    {selectedBooking?.id === booking.id && (
                      <div className="request-expanded-details">

                        <h4>Additional Booking Details</h4>

                        <div>
                          <span>Contact Number</span>

                          <strong>
                            {booking.contactNumber || "Not provided"}
                          </strong>
                        </div>

                        <div>
                          <span>Requirements</span>

                          <p>
                            {booking.requirements ||
                              "No additional requirements provided."}
                          </p>
                        </div>

                        <div>
                          <span>Submitted On</span>

                          <strong>
                            {formatDate(booking.submittedAt)}
                          </strong>
                        </div>

                      </div>
                    )}

                  </article>
                );
              })

            ) : (

              <div className="requests-empty-state">
                <div>▣</div>

                <h3>No Booking Requests Found</h3>

                <p>
                  {safeBookings.length === 0
                    ? "No bookings have been received yet. New user booking requests will appear here."
                    : "No bookings match your search or selected filter."}
                </p>
              </div>

            )}

          </div>

        </section>

        {/* FOOTER */}

        <footer className="booking-requests-footer">
          © 2026 CelebBridge. All rights reserved.
        </footer>

      </main>
    </div>
  );
}

export default BookingRequests;
