
import React, { useMemo, useState } from "react";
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
  // HELPER FUNCTIONS
  // =====================================

  const getStatus = (status) => {
    if (status === "Pending") return "Pending Review";
    return status || "Pending Review";
  };

  const formatDate = (date) => {
    if (!date) return "Not provided";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return date;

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

  const pendingCount = bookings.filter((booking) =>
    ["Pending", "Pending Review"].includes(
      getStatus(booking.status)
    )
  ).length;

  const confirmedCount = bookings.filter(
    (booking) => getStatus(booking.status) === "Confirmed"
  ).length;

  const rejectedCount = bookings.filter(
    (booking) => getStatus(booking.status) === "Rejected"
  ).length;

  // =====================================
  // SEARCH AND FILTER
  // =====================================

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const status = getStatus(booking.status);

      const matchesFilter =
        selectedFilter === "All" ||
        (selectedFilter === "Pending" &&
          ["Pending", "Pending Review"].includes(status)) ||
        status === selectedFilter;

      const searchValue = searchTerm.toLowerCase();

      const matchesSearch =
        (booking.fullName || booking.userName || "")
          .toLowerCase()
          .includes(searchValue) ||
        (booking.eventType || "")
          .toLowerCase()
          .includes(searchValue) ||
        (booking.eventLocation || "")
          .toLowerCase()
          .includes(searchValue);

      return matchesFilter && matchesSearch;
    });
  }, [bookings, selectedFilter, searchTerm]);

  // =====================================
  // UPDATE BOOKING STATUS
  // =====================================

  const handleStatusUpdate = (booking, newStatus) => {
    if (!onUpdateBookingStatus) {
      alert(
        "Booking status update is not connected in App.jsx yet."
      );
      return;
    }

    onUpdateBookingStatus(booking.id, newStatus);

    if (selectedBooking?.id === booking.id) {
      setSelectedBooking(null);
    }
  };

  // =====================================
  // SIDEBAR MENU
  // =====================================

  const menuItems = [
    {
      label: "Dashboard",
      route: "celebrity-dashboard",
      icon: "⌂",
    },
    {
      label: "My Profile",
      route: "celebrity-my-profile",
      icon: "♙",
    },
    {
      label: "Booking Requests",
      route: "celebrity-booking-requests",
      icon: "▣",
      active: true,
    },
    {
      label: "My Bookings",
      route: "celebrity-my-bookings",
      icon: "▤",
    },
    {
      label: "Availability",
      route: "celebrity-availability",
      icon: "▦",
    },
    {
      label: "Earnings & Payments",
      route: "celebrity-earnings-payments",
      icon: "₹",
    },
    {
      label: "Reviews & Ratings",
      route: "celebrity-reviews-ratings",
      icon: "☆",
    },
    {
      label: "Notifications",
      route: "celebrity-notifications",
      icon: "♧",
    },
    {
      label: "Settings",
      route: "celebrity-settings",
      icon: "⚙",
    },
  ];

  // =====================================
  // MAIN JSX
  // =====================================

  return (
    <div className="booking-requests-page">

      {/* SIDEBAR */}
      <aside className="celebrity-sidebar">

        <div className="celebrity-brand">
          <h2>
            CelebBridge<span>.</span>
          </h2>
          <p>Celebrity Portal</p>
        </div>

        <div className="celebrity-sidebar-profile">
          <div className="celebrity-avatar">C</div>

          <div>
            <h3>Celebrity Account</h3>
            <p>Celebrity</p>
          </div>
        </div>

        <div className="celebrity-menu-heading">
          MAIN MENU
        </div>

        <nav className="celebrity-navigation">

          {menuItems.map((item) => (
            <button
              key={item.route}
              type="button"
              className={`celebrity-nav-item ${
                item.active ? "active" : ""
              }`}
              disabled={!item.route}
              onClick={() => {
                if (item.route && onNavigate) {
                  onNavigate(item.route);
                }
              }}
              title={item.label}
              aria-current={
                item.active ? "page" : undefined
              }
            >
              <span className="celebrity-nav-icon">
                {item.icon}
              </span>

              <span>{item.label}</span>

              {item.active && pendingCount > 0 && (
                <span className="celebrity-nav-count">
                  {pendingCount}
                </span>
              )}
            </button>
          ))}

        </nav>

        <div className="celebrity-sidebar-bottom">

          <div className="celebrity-help-card">
            <div className="help-icon">✦</div>
            <h4>Need Assistance?</h4>
            <p>
              Our support team is here to help you.
            </p>
          </div>

          <button
            type="button"
            className="celebrity-logout-btn"
            onClick={onLogout}
          >
            <span>↪</span>
            Logout
          </button>

        </div>

      </aside>

      {/* MAIN CONTENT */}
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
            <div className="request-stat-icon purple">▣</div>

            <div>
              <p>Total Requests</p>
              <h2>{bookings.length}</h2>
              <span>All received requests</span>
            </div>
          </div>

          <div className="request-stat-card">
            <div className="request-stat-icon orange">◷</div>

            <div>
              <p>Pending Requests</p>
              <h2>{pendingCount}</h2>
              <span>Awaiting your response</span>
            </div>
          </div>

          <div className="request-stat-card">
            <div className="request-stat-icon green">✓</div>

            <div>
              <p>Confirmed</p>
              <h2>{confirmedCount}</h2>
              <span>Accepted requests</span>
            </div>
          </div>

          <div className="request-stat-card">
            <div className="request-stat-icon pink">✕</div>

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
                placeholder="Search by user, event or location..."
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(event.target.value)
                }
              />
            </div>

          </div>

          {/* FILTERS */}
          <div className="request-filter-tabs">

            {["All", "Pending", "Confirmed", "Rejected"].map(
              (filter) => (
                <button
                  type="button"
                  key={filter}
                  className={
                    selectedFilter === filter ? "selected" : ""
                  }
                  onClick={() => setSelectedFilter(filter)}
                >
                  {filter}

                  {filter === "Pending" && (
                    <span>{pendingCount}</span>
                  )}
                </button>
              )
            )}

          </div>

          {/* REQUEST LIST */}
          <div className="booking-request-cards">

            {filteredBookings.length > 0 ? (

              filteredBookings.map((booking, index) => {
                const status = getStatus(booking.status);

                const isPending = [
                  "Pending",
                  "Pending Review",
                ].includes(status);

                return (
                  <article
                    className="booking-request-card"
                    key={booking.id || index}
                  >

                    {/* CARD HEADER */}
                    <div className="request-card-top">

                      <div className="request-user-info">

                        <div className="request-user-avatar">
                          {(
                            booking.fullName ||
                            booking.userName ||
                            "U"
                          )
                            .charAt(0)
                            .toUpperCase()}
                        </div>

                        <div>
                          <h3>
                            {booking.fullName ||
                              booking.userName ||
                              "User Booking"}
                          </h3>

                          <p>
                            {booking.eventType || "Event Booking"}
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
                  There are no requests matching your search or selected filter.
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
