
import React, { useState, useEffect, useRef } from "react";
import "./UserDashboard.css";

function UserDashboard({
  onNavigate,
  onLogout,
  notifications = [],
  activePage = "user-dashboard",
  children,
  showDashboard = true
}) {

  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const notificationRef = useRef(null);

  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  const handleNavigation = (nextPage) => {
    if (onNavigate) {
      onNavigate(nextPage);
    }
  };

  // =====================================
  // CLOSE NOTIFICATION POPUP ON OUTSIDE CLICK
  // =====================================

  useEffect(() => {

    const handleOutsideClick = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setIsNotificationOpen(false);
      }
    };

    const handleEscapeKey = (event) => {
      if (event.key === "Escape") {
        setIsNotificationOpen(false);
      }
    };

    if (isNotificationOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("touchstart", handleOutsideClick);
      document.addEventListener("keydown", handleEscapeKey);
    }

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      document.removeEventListener("keydown", handleEscapeKey);
    };

  }, [isNotificationOpen]);

  // =====================================
  // TOGGLE NOTIFICATION POPUP
  // =====================================

  const handleNotificationClick = () => {
    setIsNotificationOpen((previous) => !previous);
  };

  // =====================================
  // VIEW ALL NOTIFICATIONS
  // =====================================

  const handleViewAllNotifications = () => {
    setIsNotificationOpen(false);
    handleNavigation("notifications");
  };

  // =====================================
  // NOTIFICATION DETAILS
  // =====================================

  const getNotificationTitle = (item) => {
    if (item.title) {
      return item.title;
    }

    if (item.type) {
      return String(item.type)
        .replace(/[-_]/g, " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase());
    }

    return "Notification";
  };

  const getNotificationMessage = (item) => {
    return (
      item.message ||
      item.description ||
      item.text ||
      "You have a new notification."
    );
  };

  const getNotificationTime = (item) => {
    const timeValue = item.createdAt || item.timestamp || item.date;

    if (!timeValue) {
      return "";
    }

    const parsedDate = new Date(timeValue);

    if (Number.isNaN(parsedDate.getTime())) {
      return "";
    }

    return parsedDate.toLocaleString();
  };

  // =====================================
  // SIDEBAR MENU ITEMS
  // =====================================

  const menuItems = [
    { label: "Dashboard", page: "user-dashboard", icon: "⌂" },
    { label: "Explore Celebrities", page: "explore-celebrities", icon: "✦" },
    { label: "My Bookings", page: "my-bookings", icon: "▣" },

    // NEW: MEMBERSHIP PLANS
    { label: "Membership Plans", page: "membership-plans", icon: "♛" },

    { label: "Notifications", page: "notifications", icon: "♢" },
    { label: "My Profile", page: "user-profile", icon: "◉" },
    { label: "Contact / Help", page: "contact-help", icon: "?" },
    { label: "Settings", page: "user-settings", icon: "⚙" }
  ];

  // =====================================
  // POPULAR CELEBRITIES
  // =====================================

  const celebrities = [
    {
      id: 1,
      name: "Allu Arjun",
      category: "Telugu Actor",
      emoji: "🎬",
      image: "https://placehold.co/400x500?text=Allu+Arjun",
      description: "The stylish star of Telugu cinema."
    },
    {
      id: 2,
      name: "Ram Charan",
      category: "Telugu Actor",
      emoji: "⭐",
      image: "https://placehold.co/400x500?text=Ram+Charan",
      description: "A celebrated star of Telugu cinema."
    },
    {
      id: 3,
      name: "Jr NTR",
      category: "Telugu Actor",
      emoji: "🎥",
      image: "https://placehold.co/400x500?text=Jr+NTR",
      description: "A talented actor known for powerful performances."
    }
  ];

  // =====================================
  // DASHBOARD BOOKINGS
  // =====================================

  const dashboardBookings = [
    {
      name: "Allu Arjun",
      event: "Birthday Celebration",
      date: "20 December 2026",
      status: "Confirmed"
    },
    {
      name: "Ram Charan",
      event: "Special Appearance",
      date: "28 December 2026",
      status: "Pending Review"
    }
  ];

  // =====================================
  // MAIN JSX
  // =====================================

  return (
    <div className="user-dashboard">

      {/* SIDEBAR */}
      <aside className="user-sidebar">

        <div className="user-dashboard-logo">
          Celeb<span>Bridge.</span>
          <small>USER PORTAL</small>
        </div>

        <p className="user-sidebar-heading">MAIN MENU</p>

        <nav className="user-sidebar-menu">

          {menuItems.map((item) => {

            const isActive =
              activePage === item.page ||
              (item.page === "explore-celebrities" &&
                [
                  "celebrity-profile",
                  "celebrityProfile",
                  "book-celebrity",
                  "booking",
                  "booking-confirmation"
                ].includes(activePage));

            return (
              <button
                type="button"
                key={item.page}
                className={`user-sidebar-link ${
                  isActive ? "active" : ""
                }`}
                onClick={() => handleNavigation(item.page)}
              >

                <span className="user-menu-icon">
                  {item.icon}
                </span>

                <span>{item.label}</span>

                {item.page === "notifications" &&
                  unreadCount > 0 && (
                    <span className="sidebar-notification-badge">
                      {unreadCount > 99 ? "99+" : unreadCount}
                    </span>
                  )}

              </button>
            );
          })}

        </nav>

        <div className="user-sidebar-bottom">

          <div className="user-sidebar-profile">

            <div className="user-profile-avatar">U</div>

            <div className="user-profile-info">
              <strong>Member Account</strong>
              <span>Welcome to CelebBridge</span>
            </div>

          </div>

          <button
            type="button"
            className="user-logout-button"
            onClick={onLogout}
          >
            <span>↪</span> Logout
          </button>

        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="user-main-content">

        {showDashboard ? (
          <>

            {/* TOP NAVIGATION BAR */}
            <header className="user-topbar">

              <div>
                <span className="user-topbar-label">
                  USER PORTAL
                </span>

                <h2>Dashboard</h2>
              </div>

              {/* NOTIFICATION BELL AND POPUP */}
              <div
                className="user-notification-wrapper"
                ref={notificationRef}
              >

                <button
                  type="button"
                  className="user-topbar-notification"
                  onClick={handleNotificationClick}
                  aria-label="Show notifications"
                  aria-expanded={isNotificationOpen}
                  aria-controls="user-notification-dropdown"
                >
                  ♢

                  {unreadCount > 0 && (
                    <span className="user-notification-badge">
                      {unreadCount > 99 ? "99+" : unreadCount}
                    </span>
                  )}

                </button>

                {/* NOTIFICATION DROPDOWN */}
                {isNotificationOpen && (

                  <div
                    className="user-notification-dropdown"
                    id="user-notification-dropdown"
                    role="dialog"
                    aria-label="Notifications"
                  >

                    <div className="user-notification-dropdown-header">

                      <div>
                        <h3>Notifications</h3>

                        <p>
                          You have {unreadCount} unread notification
                          {unreadCount !== 1 ? "s" : ""}
                        </p>
                      </div>

                      <button
                        type="button"
                        className="user-notification-close"
                        onClick={() => setIsNotificationOpen(false)}
                        aria-label="Close notifications"
                      >
                        ×
                      </button>

                    </div>

                    <div className="user-notification-dropdown-list">

                      {notifications.length > 0 ? (

                        notifications.slice(0, 5).map((item, index) => (

                          <div
                            className={`user-notification-item ${
                              !item.read ? "unread" : ""
                            }`}
                            key={item.id || index}
                          >

                            <div className="user-notification-item-icon">
                              ♢
                            </div>

                            <div className="user-notification-item-content">

                              <div className="user-notification-item-heading">
                                <h4>
                                  {getNotificationTitle(item)}
                                </h4>

                                {!item.read && (
                                  <span className="user-notification-unread-dot"></span>
                                )}
                              </div>

                              <p>
                                {getNotificationMessage(item)}
                              </p>

                              {getNotificationTime(item) && (
                                <small>
                                  {getNotificationTime(item)}
                                </small>
                              )}

                            </div>

                          </div>

                        ))

                      ) : (

                        <div className="user-notification-empty">

                          <div className="user-notification-empty-icon">
                            ♢
                          </div>

                          <h4>No Notifications Yet</h4>

                          <p>
                            You're all caught up! New updates will
                            appear here.
                          </p>

                        </div>

                      )}

                    </div>

                    {notifications.length > 0 && (
                      <button
                        type="button"
                        className="user-notification-view-all"
                        onClick={handleViewAllNotifications}
                      >
                        View All Notifications →
                      </button>
                    )}

                  </div>

                )}

              </div>

            </header>

            {/* WELCOME BANNER */}
            <section className="user-welcome-banner">

              <div>

                <span className="user-welcome-tag">
                  WELCOME TO CELEBBRIDGE
                </span>

                <h1>Hello, Welcome! ✨</h1>

                <p>
                  Discover your favourite celebrities and make
                  unforgettable memories with them.
                </p>

                <button
                  type="button"
                  className="user-primary-button"
                  onClick={() =>
                    handleNavigation("explore-celebrities")
                  }
                >
                  Explore Celebrities <span>→</span>
                </button>

              </div>

              <div className="user-welcome-decoration">✦</div>

            </section>

            {/* STATISTICS */}
            <section className="user-stats-grid">

              <div className="user-stat-card">
                <div className="user-stat-icon">▣</div>
                <span>Total Bookings</span>
                <h2>{dashboardBookings.length}</h2>
                <small>Your booking overview</small>
              </div>

              <div className="user-stat-card">
                <div className="user-stat-icon">✓</div>
                <span>Confirmed</span>

                <h2>
                  {dashboardBookings.filter(
                    (booking) => booking.status === "Confirmed"
                  ).length}
                </h2>

                <small>Successfully approved</small>
              </div>

              <div className="user-stat-card">
                <div className="user-stat-icon">◷</div>
                <span>Pending</span>

                <h2>
                  {dashboardBookings.filter(
                    (booking) => booking.status === "Pending Review"
                  ).length}
                </h2>

                <small>Awaiting confirmation</small>
              </div>

              <div className="user-stat-card">
                <div className="user-stat-icon">♢</div>
                <span>Unread Notifications</span>
                <h2>{unreadCount}</h2>
                <small>Stay updated</small>
              </div>

            </section>

            {/* POPULAR CELEBRITIES */}
            <section className="user-dashboard-section">

              <div className="user-section-heading">

                <div>
                  <span className="user-section-label">
                    DISCOVER
                  </span>

                  <h2>Popular Telugu Stars</h2>
                </div>

                <button
                  type="button"
                  className="user-view-all"
                  onClick={() =>
                    handleNavigation("explore-celebrities")
                  }
                >
                  View All →
                </button>

              </div>

              <div className="user-celebrity-grid">

                {celebrities.map((celebrity) => (

                  <article
                    className="user-celebrity-card"
                    key={celebrity.id}
                  >

                    <img
                      src={celebrity.image}
                      alt={celebrity.name}
                    />

                    <div className="user-celebrity-card-content">

                      <span>{celebrity.category}</span>
                      <h3>{celebrity.name}</h3>
                      <p>{celebrity.description}</p>

                      <button
                        type="button"
                        onClick={() =>
                          handleNavigation("explore-celebrities")
                        }
                      >
                        Explore Profile →
                      </button>

                    </div>

                  </article>

                ))}

              </div>

            </section>

            {/* RECENT BOOKINGS */}
            <section className="user-dashboard-section">

              <div className="user-section-heading">

                <div>
                  <span className="user-section-label">
                    YOUR ACTIVITY
                  </span>

                  <h2>Recent Bookings</h2>
                </div>

                <button
                  type="button"
                  className="user-view-all"
                  onClick={() => handleNavigation("my-bookings")}
                >
                  View All →
                </button>

              </div>

              <div className="user-booking-list">

                {dashboardBookings.map((booking, index) => (

                  <div className="user-booking-row" key={index}>

                    <div className="user-booking-avatar">
                      {booking.name.charAt(0)}
                    </div>

                    <div className="user-booking-details">
                      <h3>{booking.name}</h3>
                      <p>{booking.event}</p>
                      <small>{booking.date}</small>
                    </div>

                    <span
                      className={`user-booking-status ${
                        booking.status === "Confirmed"
                          ? "confirmed"
                          : "pending"
                      }`}
                    >
                      {booking.status}
                    </span>

                  </div>

                ))}

              </div>

            </section>

            {/* FOOTER */}
            <footer className="user-dashboard-footer">
              © 2026 CelebBridge. All rights reserved.
            </footer>

          </>

        ) : (

          <div className="user-child-page">
            {children}
          </div>

        )}

      </main>

    </div>
  );
}

export default UserDashboard;
