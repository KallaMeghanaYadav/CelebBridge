
import React, { useState } from "react";
import "./CelebrityNotifications.css";

function CelebrityNotifications({
  notifications = [],
  onBack,
  onNavigate,
  onMarkRead,
  onMarkAllRead,
  onDelete,
  onClearAll,
  onLogout,
}) {
  const [activeFilter, setActiveFilter] = useState("All");

  // =================================
  // NOTIFICATION COUNTS
  // =================================

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const readCount = notifications.length - unreadCount;

  // =================================
  // FILTER NOTIFICATIONS
  // =================================

  const filteredNotifications = notifications.filter((notification) => {
    if (activeFilter === "All") return true;

    if (activeFilter === "Unread") {
      return !notification.read;
    }

    return (
      notification.category?.toLowerCase() ===
      activeFilter.toLowerCase()
    );
  });

  // =================================
  // FORMAT DATE
  // =================================

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // =================================
  // NOTIFICATION ICON
  // =================================

  const getNotificationIcon = (notification) => {
    const type = notification.type?.toLowerCase();

    if (type === "approved") return "✓";
    if (type === "confirmed") return "✓";
    if (type === "rejected") return "✕";
    if (type === "cancelled") return "⊘";
    if (type === "booking") return "📅";
    if (type === "payment") return "₹";
    if (type === "review") return "⭐";

    return "🔔";
  };

  // =================================
  // NAVIGATION
  // =================================

  const handleNavigation = (nextPage) => {
    if (onNavigate) {
      onNavigate(nextPage);
    } else if (onBack) {
      onBack();
    }
  };

  // =================================
  // MARK NOTIFICATION AS READ
  // =================================

  const handleMarkRead = (notificationId) => {
    if (notificationId !== undefined) {
      onMarkRead?.(notificationId);
    }
  };

  // =================================
  // MARK ALL AS READ
  // =================================

  const handleMarkAllRead = () => {
    if (unreadCount > 0) {
      onMarkAllRead?.();
    }
  };

  // =================================
  // DELETE NOTIFICATION
  // =================================

  const handleDelete = (notificationId) => {
    if (notificationId !== undefined) {
      onDelete?.(notificationId);
    }
  };

  // =================================
  // CLEAR ALL NOTIFICATIONS
  // =================================

  const handleClearAll = () => {
    if (notifications.length > 0) {
      onClearAll?.();
    }
  };

  // =================================
  // EMPTY STATE MESSAGE
  // =================================

  const getEmptyMessage = () => {
    if (activeFilter === "Unread") {
      return "You are all caught up. There are no unread notifications.";
    }

    if (activeFilter === "Bookings") {
      return "Your booking updates will appear here.";
    }

    if (activeFilter === "Payments") {
      return "Your payment updates will appear here.";
    }

    return "New notifications will appear here when you receive updates.";
  };

  return (
    <div className="celebrity-notifications-page">

      {/* =================================
          SIDEBAR
      ================================= */}

      <aside className="cn-sidebar">

        <div className="cn-logo">
          CelebBridge<span>.</span>
        </div>

        <div className="cn-sidebar-label">
          CELEBRITY PANEL
        </div>

        <nav className="cn-navigation">

          <button
            className="cn-nav-item"
            onClick={() => handleNavigation("celebrity-dashboard")}
          >
            <span>⌂</span>
            Dashboard
          </button>

          <button
            className="cn-nav-item"
            onClick={() => handleNavigation("celebrity-my-profile")}
          >
            <span>♙</span>
            My Profile
          </button>

          <button
            className="cn-nav-item"
            onClick={() => handleNavigation("celebrity-booking-requests")}
          >
            <span>▣</span>
            Booking Requests
          </button>

          <button
            className="cn-nav-item"
            onClick={() => handleNavigation("celebrity-my-bookings")}
          >
            <span>▤</span>
            My Bookings
          </button>

          <button
            className="cn-nav-item"
            onClick={() => handleNavigation("celebrity-availability")}
          >
            <span>◷</span>
            Availability
          </button>

          <button
            className="cn-nav-item"
            onClick={() => handleNavigation("celebrity-earnings-payments")}
          >
            <span>₹</span>
            Earnings & Payments
          </button>

          <button
            className="cn-nav-item"
            onClick={() => handleNavigation("celebrity-reviews-ratings")}
          >
            <span>☆</span>
            Reviews & Ratings
          </button>

          <button className="cn-nav-item active">
            <span>♧</span>
            Notifications

            {unreadCount > 0 && (
              <span className="cn-sidebar-badge">
                {unreadCount}
              </span>
            )}
          </button>

        </nav>

        {/* SIDEBAR BOTTOM */}

        <div className="cn-sidebar-bottom">

          <button
            className="cn-nav-item"
            onClick={() => handleNavigation("celebrity-settings")}
          >
            <span>⚙</span>
            Settings
          </button>

          <button
            className="cn-logout-btn"
            onClick={onLogout || onBack}
          >
            <span>↪</span>
            Logout
          </button>

        </div>

      </aside>

      {/* =================================
          MAIN CONTENT
      ================================= */}

      <main className="cn-main">

        {/* TOPBAR */}

        <header className="cn-topbar">

          <div>
            <p className="cn-topbar-label">
              CELEBRITY PORTAL
            </p>

            <h2>Notifications</h2>
          </div>

          <div className="cn-topbar-right">

            <div className="cn-bell">
              🔔

              {unreadCount > 0 && (
                <span>{unreadCount}</span>
              )}
            </div>

            <div className="cn-profile-avatar">
              C
            </div>

          </div>

        </header>

        <section className="cn-content">

          {/* WELCOME SECTION */}

          <div className="cn-welcome-section">

            <div>
              <p className="cn-eyebrow">
                STAY UPDATED
              </p>

              <h1>Your Notifications</h1>

              <p>
                Keep track of your booking requests and important updates.
              </p>
            </div>

            <div className="cn-unread-summary">

              <span className="cn-summary-icon">
                🔔
              </span>

              <div>
                <strong>{unreadCount}</strong>
                <span>Unread notifications</span>
              </div>

            </div>

          </div>

          {/* =================================
              SUMMARY CARDS
          ================================= */}

          <div className="cn-summary-grid">

            <div className="cn-summary-card">

              <div className="cn-summary-card-icon">
                ▤
              </div>

              <div>
                <span>Total Notifications</span>
                <h2>{notifications.length}</h2>
              </div>

            </div>

            <div className="cn-summary-card">

              <div className="cn-summary-card-icon unread">
                ●
              </div>

              <div>
                <span>Unread</span>
                <h2>{unreadCount}</h2>
              </div>

            </div>

            <div className="cn-summary-card">

              <div className="cn-summary-card-icon read">
                ✓
              </div>

              <div>
                <span>Read</span>
                <h2>{readCount}</h2>
              </div>

            </div>

          </div>

          {/* =================================
              NOTIFICATION PANEL
          ================================= */}

          <div className="cn-notification-panel">

            {/* PANEL HEADER */}

            <div className="cn-panel-heading">

              <div>
                <h2>Recent Activity</h2>

                <p>
                  Manage all your notifications here.
                </p>
              </div>

              <div className="cn-panel-actions">

                <button
                  className="cn-text-action"
                  onClick={handleMarkAllRead}
                  disabled={unreadCount === 0}
                >
                  ✓ Mark all as read
                </button>

                <button
                  className="cn-clear-btn"
                  onClick={handleClearAll}
                  disabled={notifications.length === 0}
                >
                  Clear All
                </button>

              </div>

            </div>

            {/* =================================
                FILTER BUTTONS
            ================================= */}

            <div className="cn-filter-row">

              {["All", "Unread", "Bookings", "Payments"].map(
                (filter) => (

                  <button
                    key={filter}
                    className={`cn-filter-btn ${
                      activeFilter === filter ? "selected" : ""
                    }`}
                    onClick={() => setActiveFilter(filter)}
                  >
                    {filter}
                  </button>

                )
              )}

            </div>

            {/* =================================
                NOTIFICATION LIST
            ================================= */}

            <div className="cn-notification-list">

              {filteredNotifications.length > 0 ? (

                filteredNotifications.map((notification, index) => (

                  <article
                    className={`cn-notification-card ${
                      !notification.read ? "unread-card" : ""
                    }`}
                    key={notification.id ?? index}
                    onClick={() => {
                      if (!notification.read) {
                        handleMarkRead(notification.id);
                      }
                    }}
                  >

                    {/* NOTIFICATION ICON */}

                    <div className="cn-notification-icon">
                      {getNotificationIcon(notification)}
                    </div>

                    {/* NOTIFICATION DETAILS */}

                    <div className="cn-notification-details">

                      <div className="cn-notification-title-row">

                        <h3>
                          {notification.title || "Notification"}
                        </h3>

                        {!notification.read && (
                          <span className="cn-new-badge">
                            NEW
                          </span>
                        )}

                      </div>

                      <p>
                        {notification.message || "You have a new update."}
                      </p>

                      <div className="cn-notification-meta">

                        <span>
                          {notification.category || "General"}
                        </span>

                        <span>•</span>

                        <span>
                          {formatDate(notification.date)}
                        </span>

                      </div>

                    </div>

                    {/* NOTIFICATION ACTIONS */}

                    <div className="cn-notification-actions">

                      {!notification.read && (
                        <button
                          className="cn-mark-read-btn"
                          onClick={(event) => {
                            event.stopPropagation();
                            handleMarkRead(notification.id);
                          }}
                        >
                          Mark Read
                        </button>
                      )}

                      <button
                        className="cn-delete-btn"
                        onClick={(event) => {
                          event.stopPropagation();
                          handleDelete(notification.id);
                        }}
                        title="Delete notification"
                      >
                        ✕
                      </button>

                    </div>

                  </article>

                ))

              ) : (

                /* EMPTY STATE */

                <div className="cn-empty-state">

                  <div className="cn-empty-icon">
                    🔔
                  </div>

                  <h3>No notifications found</h3>

                  <p>
                    {getEmptyMessage()}
                  </p>

                </div>

              )}

            </div>

          </div>

          {/* FOOTER */}

          <footer className="cn-footer">
            © 2026 CelebBridge. All rights reserved.
          </footer>

        </section>

      </main>

    </div>
  );
}

export default CelebrityNotifications;
