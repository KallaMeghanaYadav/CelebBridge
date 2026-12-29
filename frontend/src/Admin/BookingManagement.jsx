import React, { useMemo, useState } from "react";
import "./BookingManagement.css";

function BookingManagement({
  bookings = [],
  onBack,
  onUpdateStatus,
}) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // Booking Status Options
  const statuses = [
    "All",
    "Pending Review",
    "Confirmed",
    "Rejected",
    "Cancelled",
  ];

  // Search and Filter Bookings
  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const searchText = search.toLowerCase().trim();

      const matchesSearch = [
        booking.id,
        booking.celebrityName,
        booking.fullName,
        booking.name,
        booking.eventType,
      ].some((value) =>
        String(value || "").toLowerCase().includes(searchText)
      );

      const bookingStatus = booking.status || "Pending Review";

      const matchesStatus =
        filter === "All" || bookingStatus === filter;

      return matchesSearch && matchesStatus;
    });
  }, [bookings, search, filter]);

  // Count Bookings by Status
  const countStatus = (status) =>
    bookings.filter((booking) => {
      const currentStatus = booking.status || "Pending Review";
      return currentStatus === status;
    }).length;

  // Get Status CSS Class
  const getStatusClass = (status) => {
    switch (status) {
      case "Confirmed":
        return "confirmed";

      case "Rejected":
        return "rejected";

      case "Cancelled":
        return "cancelled";

      default:
        return "pending";
    }
  };

  // Update Booking Status
  const updateStatus = (booking, status) => {
    if (!onUpdateStatus) return;

    if (
      status === "Cancelled" &&
      !window.confirm(
        "Are you sure you want to cancel this booking?"
      )
    ) {
      return;
    }

    onUpdateStatus(booking.id, status);
  };

  // Statistics
  const stats = [
    {
      title: "Total Bookings",
      value: bookings.length,
      icon: "📅",
      className: "total-stat",
      description: "All booking requests",
    },
    {
      title: "Pending Review",
      value: countStatus("Pending Review"),
      icon: "⏳",
      className: "pending-stat",
      description: "Waiting for approval",
    },
    {
      title: "Confirmed",
      value: countStatus("Confirmed"),
      icon: "✓",
      className: "confirmed-stat",
      description: "Successfully approved",
    },
    {
      title: "Rejected",
      value: countStatus("Rejected"),
      icon: "✕",
      className: "rejected-stat",
      description: "Requests declined",
    },
  ];

  return (
    <div className="booking-management">

      {/* HEADER */}
      <header className="booking-header">

        <div className="booking-header-title">

          <p className="booking-breadcrumb">
            Admin Panel / Booking Management
          </p>

          <h1>Booking Management</h1>

          <p className="booking-subtitle">
            Monitor, review and manage all celebrity booking requests.
          </p>

        </div>

        <button
          className="booking-back"
          onClick={onBack}
          type="button"
        >
          ← Dashboard
        </button>

      </header>

      {/* STATISTICS */}
      <section className="booking-stats">

        {stats.map((stat) => (
          <div
            className={`booking-stat-card ${stat.className}`}
            key={stat.title}
          >

            <div className="stat-top">

              <div className="stat-icon">
                {stat.icon}
              </div>

              <span className="stat-indicator">
                ●
              </span>

            </div>

            <div className="stat-details">

              <p>{stat.title}</p>

              <h2>{stat.value}</h2>

              <span>{stat.description}</span>

            </div>

          </div>
        ))}

      </section>

      {/* BOOKING TABLE SECTION */}
      <section className="booking-content">

        <div className="booking-content-header">

          <div>
            <h2>All Booking Requests</h2>

            <p>
              View booking details and manage request statuses.
            </p>
          </div>

          <div className="booking-total-badge">
            <span className="booking-live-dot"></span>
            {filteredBookings.length} Records
          </div>

        </div>

        {/* SEARCH AND FILTER */}
        <div className="booking-toolbar">

          <div className="booking-search">

            <span className="search-icon">⌕</span>

            <input
              type="text"
              placeholder="Search booking ID, user, celebrity or event..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search bookings"
            />

            {search && (
              <button
                className="clear-search"
                onClick={() => setSearch("")}
                type="button"
                aria-label="Clear search"
              >
                ×
              </button>
            )}

          </div>

          <div className="booking-filter">

            <span>Filter by status</span>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              aria-label="Filter bookings by status"
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

          </div>

        </div>

        {/* BOOKING TABLE */}
        <div className="booking-table-wrapper">

          <table className="booking-table">

            <thead>
              <tr>
                <th>BOOKING ID</th>
                <th>USER</th>
                <th>CELEBRITY</th>
                <th>EVENT TYPE</th>
                <th>BOOKING DATE</th>
                <th>EVENT DATE</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>

              {filteredBookings.length > 0 ? (

                filteredBookings.map((booking) => {

                  const status =
                    booking.status || "Pending Review";

                  return (
                    <tr key={booking.id}>

                      {/* BOOKING ID */}
                      <td>
                        <span className="booking-id">
                          #{booking.id}
                        </span>
                      </td>

                      {/* USER DETAILS */}
                      <td>
                        <div className="booking-user">

                          <div className="user-avatar">
                            {(booking.fullName || booking.name || "U")
                              .charAt(0)
                              .toUpperCase()}
                          </div>

                          <span>
                            {booking.fullName ||
                              booking.name ||
                              "N/A"}
                          </span>

                        </div>
                      </td>

                      {/* CELEBRITY */}
                      <td>
                        <span className="celebrity-name">
                          {booking.celebrityName || "N/A"}
                        </span>
                      </td>

                      {/* EVENT TYPE */}
                      <td>
                        <span className="event-type">
                          {booking.eventType || "N/A"}
                        </span>
                      </td>

                      {/* BOOKING DATE - WHEN THE REQUEST WAS SUBMITTED */}
                      <td>
                        <span className="event-date">
                          {(booking.submittedAt || booking.created_at) &&
                          !Number.isNaN(
                            new Date(
                              booking.submittedAt || booking.created_at
                            ).getTime()
                          )
                            ? new Date(
                                booking.submittedAt || booking.created_at
                              ).toLocaleDateString("en-IN", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              })
                            : "N/A"}
                        </span>
                      </td>

                      {/* EVENT DATE */}
                      <td>
                        <span className="event-date">
                          {booking.eventDate
                            ? new Date(
                                booking.eventDate
                              ).toLocaleDateString("en-IN")
                            : "N/A"}
                        </span>
                      </td>

                      {/* BOOKING STATUS */}
                      <td>
                        <span
                          className={`booking-status ${getStatusClass(
                            status
                          )}`}
                        >
                          <span className="status-dot"></span>
                          {status}
                        </span>
                      </td>

                      {/* ACTIONS */}
                      <td>
                        <div className="booking-actions">

                          {status === "Pending Review" && (
                            <>

                              <button
                                className="approve-btn"
                                onClick={() =>
                                  updateStatus(booking, "Confirmed")
                                }
                                type="button"
                              >
                                ✓ Approve
                              </button>

                              <button
                                className="reject-btn"
                                onClick={() =>
                                  updateStatus(booking, "Rejected")
                                }
                                type="button"
                              >
                                ✕ Reject
                              </button>

                            </>
                          )}

                          {status === "Confirmed" && (

                            <button
                              className="reject-btn cancel-btn"
                              onClick={() =>
                                updateStatus(booking, "Cancelled")
                              }
                              type="button"
                            >
                              Cancel
                            </button>

                          )}

                          {["Rejected", "Cancelled"].includes(status) && (
                            <span className="no-action">
                              No actions
                            </span>
                          )}

                        </div>
                      </td>

                    </tr>
                  );

                })

              ) : (

                <tr>
                  <td colSpan="8">

                    <div className="booking-empty">

                      <div className="empty-icon">📭</div>

                      <h3>No bookings found</h3>

                      <p>
                        {search || filter !== "All"
                          ? "Try changing your search or filter."
                          : "Booking requests will appear here when users submit them."}
                      </p>

                      {(search || filter !== "All") && (

                        <button
                          className="reset-filter-btn"
                          onClick={() => {
                            setSearch("");
                            setFilter("All");
                          }}
                          type="button"
                        >
                          Clear Filters
                        </button>

                      )}

                    </div>

                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* TABLE FOOTER */}
        <div className="booking-table-footer">

          <span>
            Showing <strong>{filteredBookings.length}</strong> of{" "}
            <strong>{bookings.length}</strong> bookings
          </span>

          <span className="booking-footer-note">
            CelebBridge Admin Panel
          </span>

        </div>

      </section>

    </div>
  );
}

export default BookingManagement;