
import React from "react";
import "./CelebrityDashboard.css";

function CelebrityDashboard({ bookings = [], onNavigate, onLogout }) {

  // =================================
  // BOOKING DATA
  // =================================

  const pendingBookings = bookings.filter(
    (booking) =>
      booking.status === "Pending Review" ||
      booking.status === "Pending"
  );

  const confirmedBookings = bookings.filter(
    (booking) => booking.status === "Confirmed"
  );

  const completedBookings = bookings.filter(
    (booking) => booking.status === "Completed"
  );

  // =================================
  // HELPER FUNCTIONS
  // =================================

  const formatDate = (date) => {
    if (!date) return "Date not provided";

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

  // =================================
  // NAVIGATION MENU
  // =================================

  const menuItems = [
    {
      label: "Dashboard",
      icon: "⌂",
      page: "celebrity-dashboard",
      active: true,
    },
    {
      label: "My Profile",
      icon: "♙",
      page: "celebrity-my-profile",
    },
    {
      label: "Booking Requests",
      icon: "▣",
      page: "celebrity-booking-requests",
      count: pendingBookings.length,
    },
    {
      label: "My Bookings",
      icon: "▤",
      page: "celebrity-my-bookings",
    },
    {
      label: "Availability",
      icon: "▦",
      page: "celebrity-availability",
    },
    {
      label: "Earnings & Payments",
      icon: "₹",
      page: "celebrity-earnings-payments",
    },
    {
      label: "Reviews & Ratings",
      icon: "☆",
      page: "celebrity-reviews-ratings",
    },
    {
      label: "Notifications",
      icon: "♧",
      page: "celebrity-notifications",
    },
    {
      label: "Settings",
      icon: "⚙",
      page: "celebrity-settings",},
  ];

  // =================================
  // DASHBOARD STATISTICS
  // =================================

  const stats = [
    {
      title: "Total Bookings",
      value: bookings.length,
      icon: "▣",
      color: "purple",
      description: "All booking requests",
    },
    {
      title: "Pending Requests",
      value: pendingBookings.length,
      icon: "◷",
      color: "orange",
      description: "Waiting for review",
    },
    {
      title: "Confirmed Bookings",
      value: confirmedBookings.length,
      icon: "✓",
      color: "green",
      description: "Successfully confirmed",
    },
    {
      title: "Completed Bookings",
      value: completedBookings.length,
      icon: "★",
      color: "pink",
      description: "Successfully completed",
    },
  ];

  // =================================
  // NAVIGATION FUNCTIONS
  // =================================

  const handleNavigate = (page) => {
    if (onNavigate) {
      onNavigate(page);
    }
  };

  const handleOpenProfile = () => {
    handleNavigate("celebrity-my-profile");
  };

  const handleOpenBookingRequests = () => {
    handleNavigate("celebrity-booking-requests");
  };

  const handleOpenMyBookings = () => {
    handleNavigate("celebrity-my-bookings");
  };

  const handleOpenEarningsPayments = () => {
    handleNavigate("celebrity-earnings-payments");
  };

  const handleOpenReviews = () => {
    handleNavigate("celebrity-reviews-ratings");
  };

  // =================================
  // DASHBOARD UI
  // =================================

  return (
    <div className="celebrity-dashboard">

      {/* SIDEBAR */}
      <aside className="celebrity-sidebar">

        <div className="celebrity-brand">
          <h2>
            CelebBridge<span>.</span>
          </h2>
          <p>Celebrity Portal</p>
        </div>

        {/* SIDEBAR PROFILE */}
        <div className="celebrity-sidebar-profile">

          <div className="celebrity-avatar">
            C
          </div>

          <div>
            <h3>Celebrity Account</h3>
            <p>Celebrity</p>
          </div>

        </div>

        <div className="celebrity-menu-heading">
          MAIN MENU
        </div>

        {/* NAVIGATION */}
        <nav className="celebrity-navigation">

          {menuItems.map((item) => (
            <button
              key={item.label}
              type="button"
              className={`celebrity-nav-item ${
                item.active ? "active" : ""
              }`}
              disabled={!item.page}
              title={
                item.page
                  ? item.label
                  : "This page will be available soon"
              }
              aria-current={item.active ? "page" : undefined}
              onClick={() => {
                if (item.page) {
                  handleNavigate(item.page);
                }
              }}
            >

              <span className="celebrity-nav-icon">
                {item.icon}
              </span>

              <span>{item.label}</span>

              {item.count > 0 && (
                <span className="celebrity-nav-count">
                  {item.count}
                </span>
              )}

              {!item.page && (
                <span className="celebrity-coming-soon">
                  Soon
                </span>
              )}

            </button>
          ))}

        </nav>

        {/* SIDEBAR BOTTOM */}
        <div className="celebrity-sidebar-bottom">

          <div className="celebrity-help-card">
            <div className="help-icon">✦</div>
            <h4>Need Assistance?</h4>
            <p>Our support team is here to help you.</p>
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
      <main className="celebrity-main-content">

        {/* TOP HEADER */}
        <header className="celebrity-topbar">

          <div>
            <p className="celebrity-breadcrumb">
              Celebrity Portal / Dashboard
            </p>

            <h2>Dashboard</h2>
          </div>

          <div className="celebrity-topbar-right">

            <div className="celebrity-status">
              <span></span>
              Account Overview
            </div>

            <div className="celebrity-top-avatar">
              C
            </div>

          </div>

        </header>

        {/* WELCOME SECTION */}
        <section className="celebrity-welcome">

          <div>

            <p className="celebrity-welcome-label">
              WELCOME TO YOUR PORTAL
            </p>

            <h1>
              Welcome Back, <span>Celebrity!</span>
            </h1>

            <p>
              Manage your profile, track booking requests, and
              stay connected with your audience.
            </p>

            <button
              type="button"
              className="celebrity-primary-btn"
              onClick={handleOpenProfile}
            >
              Manage My Profile <span>→</span>
            </button>

          </div>

          <div className="celebrity-welcome-decoration">
            <div className="welcome-circle circle-one"></div>
            <div className="welcome-circle circle-two"></div>
            <div className="welcome-star">✦</div>
            <div className="welcome-crown">♛</div>
          </div>

        </section>

        {/* STATISTICS */}
        <section className="celebrity-stats-section">

          <div className="celebrity-section-heading">
            <div>
              <h2>Overview</h2>
              <p>
                Here is a summary of your account activity.
              </p>
            </div>
          </div>

          <div className="celebrity-stats-grid">

            {stats.map((stat, index) => (
              <div
                className="celebrity-stat-card"
                key={index}
              >

                <div
                  className={`celebrity-stat-icon ${stat.color}`}
                >
                  {stat.icon}
                </div>

                <div className="celebrity-stat-info">
                  <p>{stat.title}</p>
                  <h2>{stat.value}</h2>
                  <span>{stat.description}</span>
                </div>

              </div>
            ))}

          </div>

        </section>

        {/* LOWER CONTENT */}
        <section className="celebrity-dashboard-bottom">

          {/* RECENT BOOKING REQUESTS */}
          <div className="celebrity-panel recent-bookings-panel">

            <div className="celebrity-panel-heading">

              <div>
                <h2>Recent Booking Requests</h2>
                <p>
                  Latest requests received through CelebBridge.
                </p>
              </div>

              <button
                type="button"
                className="celebrity-view-all"
                onClick={handleOpenBookingRequests}
              >
                View All →
              </button>

            </div>

            {bookings.length > 0 ? (

              <div className="celebrity-booking-list">

                {bookings.slice(0, 5).map((booking, index) => (

                  <div
                    className="celebrity-booking-item"
                    key={booking.id || index}
                  >

                    <div className="booking-user-avatar">
                      {(
                        booking.fullName ||
                        booking.userName ||
                        "U"
                      ).charAt(0).toUpperCase()}
                    </div>

                    <div className="booking-user-details">

                      <h4>
                        {booking.fullName ||
                          booking.userName ||
                          "User Booking"}
                      </h4>

                      <p>
                        {booking.eventType || "Event"} ·{" "}
                        {formatDate(booking.eventDate)}
                      </p>

                    </div>

                    <div className="booking-request-right">

                      <strong>
                        {getBudget(booking.budget)}
                      </strong>

                      <span
                        className={`booking-status ${
                          booking.status === "Confirmed"
                            ? "confirmed"
                            : booking.status === "Rejected" ||
                              booking.status === "Cancelled"
                            ? "rejected"
                            : "pending"
                        }`}
                      >
                        {booking.status || "Pending"}
                      </span>

                    </div>

                  </div>

                ))}

              </div>

            ) : (

              <div className="celebrity-empty-state">

                <div className="empty-state-icon">
                  ▣
                </div>

                <h3>No Booking Requests Yet</h3>

                <p>
                  Your incoming booking requests will appear here.
                </p>

              </div>

            )}

          </div>

          {/* QUICK SUMMARY */}
          <div className="celebrity-panel activity-panel">

            <div className="celebrity-panel-heading">

              <div>
                <h2>Quick Summary</h2>
                <p>Your booking activity at a glance.</p>
              </div>

            </div>

            <div className="celebrity-summary-item">

              <div className="summary-icon pending-icon">
                ◷
              </div>

              <div>
                <h4>Pending Requests</h4>
                <p>Requests awaiting review</p>
              </div>

              <strong>{pendingBookings.length}</strong>

            </div>

            <div className="celebrity-summary-item">

              <div className="summary-icon confirmed-icon">
                ✓
              </div>

              <div>
                <h4>Confirmed Events</h4>
                <p>Approved booking requests</p>
              </div>

              <strong>{confirmedBookings.length}</strong>

            </div>

            <div className="celebrity-summary-item">

              <div className="summary-icon completed-icon">
                ★
              </div>

              <div>
                <h4>Completed Events</h4>
                <p>Successfully completed bookings</p>
              </div>

              <strong>{completedBookings.length}</strong>

            </div>

            <div className="celebrity-summary-note">
              <span>✦</span>
              Keep your profile updated to help users
              discover and book you.
            </div>

            {/* EARNINGS & PAYMENTS QUICK LINK */}
            <button
              type="button"
              className="celebrity-earnings-quick-btn"
              onClick={handleOpenEarningsPayments}
            >
              💰 View Earnings & Payments →
            </button>

            {/* REVIEWS & RATINGS QUICK LINK */}
            <button
              type="button"
              className="celebrity-earnings-quick-btn"
              onClick={handleOpenReviews}
            >
              ⭐ View Reviews & Ratings →
            </button>

          </div>

        </section>

        {/* FOOTER */}
        <footer className="celebrity-dashboard-footer">
          © 2026 CelebBridge. All rights reserved.
        </footer>

      </main>

    </div>
  );
}

export default CelebrityDashboard;
