
import React, { useState } from "react";
import "./Notification.css";

function Notifications({
  notifications = [],
  onBack,
  onMarkRead,
  onMarkAllRead,
  onDelete,
  onClearAll
}) {
  const [activeFilter, setActiveFilter] = useState("All");

  // =================================
  // NOTIFICATION COUNTS
  // =================================

  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  const readCount = notifications.length - unreadCount;

  // =================================
  // FILTERS
  // =================================

  const filters = [
    "All",
    "Bookings",
    "Payments",
    "Account"
  ];

  const filteredNotifications = notifications.filter((item) => {
    if (activeFilter === "All") return true;
    return item.category === activeFilter;
  });

  // =================================
  // NOTIFICATION ICON
  // =================================

  const getIcon = (type) => {
    switch (type) {
      case "booking":
        return "📅";

      case "confirmed":
      case "approved":
        return "✓";

      case "rejected":
      case "cancelled":
        return "✕";

      case "payment":
        return "₹";

      case "account":
        return "👤";

      default:
        return "🔔";
    }
  };

  // =================================
  // NOTIFICATION STYLE
  // =================================

  const getTypeClass = (type) => {
    switch (type) {
      case "confirmed":
      case "approved":
        return "notification-confirmed";

      case "rejected":
        return "notification-rejected";

      case "cancelled":
        return "notification-cancelled";

      case "payment":
        return "notification-payment";

      case "account":
        return "notification-account";

      default:
        return "notification-booking";
    }
  };

  // =================================
  // FORMAT DATE
  // =================================

  const formatDate = (date) => {
    if (!date) return "Recently";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Recently";
    }

    return parsedDate.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  // =================================
  // MARK INDIVIDUAL NOTIFICATION READ
  // =================================

  const handleMarkRead = (id) => {
    onMarkRead?.(id);
  };

  // =================================
  // MARK ALL READ
  // =================================

  const handleMarkAllRead = () => {
    onMarkAllRead?.();
  };

  // =================================
  // CLEAR ALL
  // =================================

  const handleClearAll = () => {
    if (
      window.confirm(
        "Are you sure you want to clear all notifications?"
      )
    ) {
      onClearAll?.();
    }
  };

  // =================================
  // UI
  // =================================

  return (
    <div className="notifications-page">

      {/* HEADER */}

      <header className="notifications-header">

        <div className="notifications-logo">
          CELEBBRIDGE ✦
        </div>

        <button
          className="notifications-back-btn"
          onClick={onBack}
          type="button"
        >
          ← Back to Dashboard
        </button>

      </header>

      {/* PAGE TITLE */}

      <section className="notifications-title">

        <span>STAY UPDATED</span>

        <h1>Notifications</h1>

        <p>
          Stay informed about your bookings, payments
          and account activities.
        </p>

      </section>

      {/* SUMMARY CARDS */}

      <section className="notification-summary">

        <div className="notification-summary-card">

          <div className="notification-summary-icon">
            🔔
          </div>

          <div>
            <h2>{notifications.length}</h2>
            <p>Total Notifications</p>
          </div>

        </div>

        <div className="notification-summary-card">

          <div className="notification-summary-icon">
            ●
          </div>

          <div>
            <h2>{unreadCount}</h2>
            <p>Unread</p>
          </div>

        </div>

        <div className="notification-summary-card">

          <div className="notification-summary-icon">
            ✓
          </div>

          <div>
            <h2>{readCount}</h2>
            <p>Read</p>
          </div>

        </div>

      </section>

      {/* NOTIFICATION CONTENT */}

      <section className="notifications-content">

        <div className="notifications-toolbar">

          <div>

            <h2>Recent Notifications</h2>

            <p>
              You have {unreadCount} unread notification(s).
            </p>

          </div>

          <div className="notification-toolbar-actions">

            <button
              className="mark-all-btn"
              onClick={handleMarkAllRead}
              disabled={unreadCount === 0}
              type="button"
            >
              ✓ Mark All as Read
            </button>

            <button
              className="clear-all-btn"
              onClick={handleClearAll}
              disabled={notifications.length === 0}
              type="button"
            >
              Clear All
            </button>

          </div>

        </div>

        {/* FILTER TABS */}

        <div className="notification-filters">

          {filters.map((filter) => (

            <button
              key={filter}
              type="button"
              className={
                activeFilter === filter
                  ? "notification-filter active"
                  : "notification-filter"
              }
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>

          ))}

        </div>

        {/* NOTIFICATION LIST */}

        <div className="notification-list">

          {filteredNotifications.length === 0 ? (

            <div className="notification-empty">

              <div className="notification-empty-icon">
                🔔
              </div>

              <h2>No Notifications Found</h2>

              <p>
                {notifications.length === 0
                  ? "You are all caught up! New updates will appear here."
                  : `There are no notifications in the ${activeFilter} category.`
                }
              </p>

            </div>

          ) : (

            filteredNotifications.map((item) => (

              <div
                className={`notification-card ${
                  !item.read ? "unread" : ""
                }`}
                key={item.id}
              >

                {/* ICON */}

                <div
                  className={`notification-icon ${getTypeClass(item.type)}`}
                >
                  {getIcon(item.type)}
                </div>

                {/* MESSAGE */}

                <div className="notification-message">

                  <div className="notification-message-heading">

                    <h3>{item.title}</h3>

                    {!item.read && (
                      <span className="notification-unread-dot" />
                    )}

                  </div>

                  <p>{item.message}</p>

                  <span className="notification-date">
                    {formatDate(item.date)}
                  </span>

                </div>

                {/* ACTIONS */}

                <div className="notification-actions">

                  {!item.read && (

                    <button
                      type="button"
                      className="notification-read-btn"
                      onClick={() => handleMarkRead(item.id)}
                      title="Mark as read"
                    >
                      Mark Read
                    </button>

                  )}

                  <button
                    type="button"
                    className="notification-delete-btn"
                    onClick={() => onDelete?.(item.id)}
                    title="Delete notification"
                  >
                    🗑
                  </button>

                </div>

              </div>

            ))

          )}

        </div>

      </section>

    </div>
  );
}

export default Notifications;
