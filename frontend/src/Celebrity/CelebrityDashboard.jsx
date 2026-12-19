
import React, { useState } from "react";
import "./CelebrityDashboard.css";

function CelebrityDashboard({
  bookings = [],
  notifications = [],
  onNavigate,
  onMarkNotificationRead,
  onMarkAllNotificationsRead,
}) {
  const [showNotifications, setShowNotifications] = useState(false);

  const pendingBookings = bookings.filter(
    booking =>
      booking.status === "Pending Review" ||
      booking.status === "Pending"
  );

  const confirmedBookings = bookings.filter(
    booking => booking.status === "Confirmed"
  );

  const completedBookings = bookings.filter(
    booking => booking.status === "Completed"
  );

  const unreadCount = notifications.filter(
    item => !item.read
  ).length;

  const formatDate = date => {
    if (!date) return "Date not provided";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getBudget = budget => {
    if (!budget) return "Not specified";

    return String(budget).startsWith("₹")
      ? budget
      : `₹${budget}`;
  };

  const handleNavigate = page => {
    if (onNavigate) onNavigate(page);
  };

  const handleOpenProfile = () =>
    handleNavigate("celebrity-my-profile");

  const handleOpenBookingRequests = () =>
    handleNavigate("celebrity-booking-requests");

  const handleOpenEarningsPayments = () =>
    handleNavigate("celebrity-earnings-payments");

  const handleOpenReviews = () =>
    handleNavigate("celebrity-reviews-ratings");

  const handleOpenNotification = notification => {
    if (!notification.read && onMarkNotificationRead) {
      onMarkNotificationRead(notification.id);
    }

    setShowNotifications(false);

    if (
      notification.type === "review"
    ) {
      handleNavigate("celebrity-reviews-ratings");
    } else {
      handleNavigate("celebrity-booking-requests");
    }
  };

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

  return (
    <div className="celebrity-dashboard">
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

            {/* NOTIFICATION BELL */}
            <div className="celebrity-notification-wrapper">

              <button
                type="button"
                className="celebrity-notification-bell"
                onClick={() =>
                  setShowNotifications(prev => !prev)
                }
                aria-label="Open notifications"
                aria-expanded={showNotifications}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="23"
                  height="23"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
                  <path d="M10 21h4" />
                </svg>

                {unreadCount > 0 && (
                  <span className="celebrity-notification-count">
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </span>
                )}
              </button>

              {/* NOTIFICATION DROPDOWN */}
              {showNotifications && (
                <div className="celebrity-notification-dropdown">

                  <div className="celebrity-notification-header">
                    <div>
                      <h3>Notifications</h3>
                      <p>
                        {unreadCount} unread notifications
                      </p>
                    </div>

                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={onMarkAllNotificationsRead}
                      >
                        Mark all read
                      </button>
                    )}
                  </div>

                  <div className="celebrity-notification-list">

                    {notifications.length > 0 ? (
                      notifications.slice(0, 6).map(item => (
                        <button
                          type="button"
                          key={item.id}
                          className={`celebrity-notification-item ${
                            !item.read ? "unread" : ""
                          }`}
                          onClick={() =>
                            handleOpenNotification(item)
                          }
                        >
                          <span className="celebrity-notification-icon">
                            {item.type === "review" ? "★" : "▣"}
                          </span>

                          <span className="celebrity-notification-details">
                            <strong>{item.title}</strong>
                            <span>{item.message}</span>
                            <small>
                              {item.date
                                ? new Date(item.date).toLocaleString(
                                    "en-IN",
                                    {
                                      day: "numeric",
                                      month: "short",
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    }
                                  )
                                : "Recently"}
                            </small>
                          </span>

                          {!item.read && (
                            <span className="celebrity-unread-dot"></span>
                          )}
                        </button>
                      ))
                    ) : (
                      <div className="celebrity-no-notifications">
                        <span>♧</span>
                        <h4>No Notifications Yet</h4>
                        <p>
                          New booking requests and updates will
                          appear here.
                        </p>
                      </div>
                    )}

                  </div>

                  <button
                    type="button"
                    className="celebrity-view-notifications"
                    onClick={() => {
                      setShowNotifications(false);
                      handleNavigate("celebrity-notifications");
                    }}
                  >
                    View All Notifications →
                  </button>

                </div>
              )}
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
                <div className="empty-state-icon">▣</div>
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
              <div className="summary-icon pending-icon">◷</div>
              <div>
                <h4>Pending Requests</h4>
                <p>Requests awaiting review</p>
              </div>
              <strong>{pendingBookings.length}</strong>
            </div>

            <div className="celebrity-summary-item">
              <div className="summary-icon confirmed-icon">✓</div>
              <div>
                <h4>Confirmed Events</h4>
                <p>Approved booking requests</p>
              </div>
              <strong>{confirmedBookings.length}</strong>
            </div>

            <div className="celebrity-summary-item">
              <div className="summary-icon completed-icon">★</div>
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

            <button
              type="button"
              className="celebrity-earnings-quick-btn"
              onClick={handleOpenEarningsPayments}
            >
              💰 View Earnings & Payments →
            </button>

            <button
              type="button"
              className="celebrity-earnings-quick-btn"
              onClick={handleOpenReviews}
            >
              ⭐ View Reviews & Ratings →
            </button>

          </div>
        </section>

        <footer className="celebrity-dashboard-footer">
          © 2026 CelebBridge. All rights reserved.
        </footer>

      </main>
    </div>
  );
}

export default CelebrityDashboard;
