
import React from "react";
import "./UserDashboard.css";

function UserDashboard({
  onNavigate,
  onLogout,
  notifications = [],
  activePage = "user-dashboard",
  children,
  showDashboard = true
}) {
  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  const handleNavigation = (nextPage) => {
    if (onNavigate) {
      onNavigate(nextPage);
    }
  };

  const menuItems = [
    { label: "Dashboard", page: "user-dashboard", icon: "⌂" },
    { label: "Explore Celebrities", page: "explore-celebrities", icon: "✦" },
    { label: "My Bookings", page: "my-bookings", icon: "▣" },
    { label: "Notifications", page: "notifications", icon: "♢" },
    { label: "My Profile", page: "user-profile", icon: "◉" },
    { label: "Contact / Help", page: "contact-help", icon: "?" },
    { label: "Settings", page: "user-settings", icon: "⚙" }
  ];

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
                activePage === "celebrity-profile") ||
              (item.page === "explore-celebrities" &&
                activePage === "celebrityProfile") ||
              (item.page === "explore-celebrities" &&
                activePage === "book-celebrity") ||
              (item.page === "explore-celebrities" &&
                activePage === "booking") ||
              (item.page === "explore-celebrities" &&
                activePage === "booking-confirmation");

            return (
              <button
                type="button"
                key={item.page}
                className={`user-sidebar-link ${
                  isActive ? "active" : ""
                }`}
                onClick={() => handleNavigation(item.page)}
              >
                <span className="user-menu-icon">{item.icon}</span>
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

            <header className="user-topbar">
              <div>
                <span className="user-topbar-label">USER PORTAL</span>
                <h2>Dashboard</h2>
              </div>

              <button
                type="button"
                className="user-topbar-notification"
                onClick={() => handleNavigation("notifications")}
                aria-label="Open notifications"
              >
                ♢
                {unreadCount > 0 && (
                  <span className="user-notification-badge">
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </span>
                )}
              </button>
            </header>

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

            <section className="user-dashboard-section">

              <div className="user-section-heading">
                <div>
                  <span className="user-section-label">DISCOVER</span>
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
                          handleNavigation(
                            "explore-celebrities"
                          )
                        }
                      >
                        Explore Profile →
                      </button>
                    </div>
                  </article>
                ))}
              </div>

            </section>

            <section className="user-dashboard-section">

              <div className="user-section-heading">
                <div>
                  <span className="user-section-label">YOUR ACTIVITY</span>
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
