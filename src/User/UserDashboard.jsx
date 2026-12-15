
import React from "react";
import "./UserDashboard.css";

function UserDashboard({
  onNavigate,
  onLogout,
  notifications = []
}) {

  // =================================
  // UNREAD NOTIFICATION COUNT
  // =================================

  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  // =================================
  // TELUGU CELEBRITY DETAILS
  // =================================

  const celebrities = [
    {
      id: 1,
      name: "Allu Arjun",
      category: "Telugu Actor",
      emoji: "🎬",
      color: "pink",
      image: "https://placehold.co/400x500?text=Allu+Arjun",
      location: "Hyderabad, India",
      price: "Contact for pricing",
      rating: "Not listed",
      experience: "Film Actor",
      availability: "Contact for availability",
      description: "The stylish star of Telugu cinema."
    },
    {
      id: 2,
      name: "Ram Charan",
      category: "Telugu Actor",
      emoji: "⭐",
      color: "purple",
      image: "https://placehold.co/400x500?text=Ram+Charan",
      location: "Hyderabad, India",
      price: "Contact for pricing",
      rating: "Not listed",
      experience: "Film Actor",
      availability: "Contact for availability",
      description: "A celebrated star of Telugu cinema."
    },
    {
      id: 3,
      name: "Jr NTR",
      category: "Telugu Actor",
      emoji: "🎥",
      color: "blue",
      image: "https://placehold.co/400x500?text=Jr+NTR",
      location: "Hyderabad, India",
      price: "Contact for pricing",
      rating: "Not listed",
      experience: "Film Actor",
      availability: "Contact for availability",
      description: "A talented actor known for powerful performances."
    }
  ];

  // =================================
  // SAMPLE BOOKINGS
  // =================================

  const bookings = [
    {
      name: "Allu Arjun",
      event: "Birthday Celebration",
      date: "20 December 2026",
      status: "Confirmed",
      emoji: "🎬"
    },
    {
      name: "Ram Charan",
      event: "Special Appearance",
      date: "28 December 2026",
      status: "Pending",
      emoji: "⭐"
    }
  ];

  // =================================
  // SAMPLE ACTIVITIES
  // =================================

  const activities = [
    {
      icon: "📅",
      title: "Booking request submitted",
      detail: "Your request is awaiting confirmation.",
      time: "Today"
    },
    {
      icon: "✅",
      title: "Booking confirmed",
      detail: "Your celebrity booking was confirmed.",
      time: "Yesterday"
    },
    {
      icon: "🔔",
      title: "Welcome to CelebBridge",
      detail: "Explore celebrities and make memorable connections.",
      time: "Recently"
    }
  ];

  // =================================
  // NAVIGATION
  // =================================

  const handleNavigation = (page, celebrity = null) => {
    if (onNavigate) {
      onNavigate(page, celebrity);
    }
  };

  // =================================
  // UI
  // =================================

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

          <button
            className="user-menu-item active"
            onClick={() => handleNavigation("user-dashboard")}
          >
            <span>▦</span>
            Dashboard
          </button>

          <button
            className="user-menu-item"
            onClick={() => handleNavigation("explore-celebrities")}
          >
            <span>⭐</span>
            Explore Celebrities
          </button>

          <button
            className="user-menu-item"
            onClick={() => handleNavigation("celebrityProfile")}
          >
            <span>🌟</span>
            Celebrity Profile
          </button>

          <button
            className="user-menu-item"
            onClick={() => handleNavigation("my-bookings")}
          >
            <span>📅</span>
            My Bookings
          </button>

          <button
            className="user-menu-item"
            onClick={() => handleNavigation("notifications")}
          >
            <span>🔔</span>
            Notifications

            {unreadCount > 0 && (
              <span className="sidebar-notification-badge">
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            )}
          </button>

          <button
            className="user-menu-item"
            onClick={() => handleNavigation("user-profile")}
          >
            <span>👤</span>
            My Profile
          </button>

          <button
            className="user-menu-item"
            onClick={() => handleNavigation("contact-help")}
          >
            <span>❓</span>
            Contact / Help
          </button>

          <button
            className="user-menu-item"
            onClick={() => handleNavigation("user-settings")}
          >
            <span>⚙️</span>
            Settings
          </button>

        </nav>

        {/* SIDEBAR PROFILE */}

        <div className="user-sidebar-bottom">

          <div className="user-sidebar-profile">

            <div className="user-avatar">U</div>

            <div>
              <h4>John Doe</h4>
              <p>Member Account</p>
            </div>

          </div>

          <button
            className="user-logout-button"
            onClick={onLogout}
          >
            ↪ Logout
          </button>

        </div>

      </aside>

      {/* MAIN CONTENT */}

      <main className="user-main-content">

        {/* TOPBAR */}

        <header className="user-topbar">

          <div>
            <p className="user-topbar-label">
              USER PORTAL / DASHBOARD
            </p>

            <h2>Dashboard Overview</h2>
          </div>

          <div className="user-topbar-actions">

            {/* NOTIFICATION BELL */}

            <button
              className="user-notification-button"
              onClick={() => handleNavigation("notifications")}
              title={
                unreadCount > 0
                  ? `${unreadCount} unread notifications`
                  : "Notifications"
              }
              type="button"
            >

              🔔

              {unreadCount > 0 && (
                <span className="user-notification-badge">
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              )}

            </button>

            <div className="user-topbar-avatar">U</div>

            <div className="user-topbar-name">
              <strong>John Doe</strong>
              <small>Member</small>
            </div>

          </div>

        </header>

        {/* WELCOME BANNER */}

        <section className="user-welcome-banner">

          <div className="user-welcome-text">

            <p>WELCOME TO CELEBBRIDGE ✨</p>

            <h1>Hello, John! 👋</h1>

            <h3>
              Your favourite Telugu stars are just one connection away.
            </h3>

            <p className="user-welcome-description">
              Discover celebrities, send booking requests and create
              unforgettable experiences.
            </p>

            <button
              className="user-explore-button"
              onClick={() => handleNavigation("explore-celebrities")}
            >
              Explore Celebrities ↗
            </button>

          </div>

          <div className="user-welcome-decoration">
            🌌
          </div>

        </section>

        {/* STATISTICS */}

        <section className="user-overview-stats">

          <div className="user-overview-card purple">
            <div className="user-overview-icon">📅</div>
            <p>Total Bookings</p>
            <h2>08</h2>
            <span>Your booking history</span>
          </div>

          <div className="user-overview-card pink">
            <div className="user-overview-icon">✅</div>
            <p>Confirmed Bookings</p>
            <h2>05</h2>
            <span>Successfully confirmed</span>
          </div>

          <div className="user-overview-card blue">
            <div className="user-overview-icon">⏳</div>
            <p>Pending Requests</p>
            <h2>03</h2>
            <span>Waiting for confirmation</span>
          </div>

        </section>

        {/* FEATURED CELEBRITIES */}

        <section className="user-section">

          <div className="user-section-heading">

            <div>
              <h2>Popular Telugu Stars ⭐</h2>
              <p>Explore your favourite Telugu film celebrities.</p>
            </div>

            <button
              className="user-view-all"
              onClick={() => handleNavigation("explore-celebrities")}
            >
              View All →
            </button>

          </div>

          <div className="featured-celebrity-grid">

            {celebrities.map((celebrity) => (

              <div
                className={`featured-celebrity-card ${celebrity.color}`}
                key={celebrity.id}
              >

                <div className="celebrity-card-icon">
                  {celebrity.emoji}
                </div>

                <h3>{celebrity.name}</h3>

                <span className="celebrity-category">
                  {celebrity.category}
                </span>

                <p>{celebrity.description}</p>

                <button
                  onClick={() =>
                    handleNavigation("celebrityProfile", celebrity)
                  }
                >
                  View Profile ↗
                </button>

              </div>

            ))}

          </div>

        </section>

        {/* BOTTOM CONTENT */}

        <section className="user-dashboard-bottom">

          {/* UPCOMING BOOKINGS */}

          <div className="user-content-panel">

            <div className="user-section-heading">

              <div>
                <h2>Upcoming Bookings</h2>
                <p>Your scheduled celebrity experiences.</p>
              </div>

              <button
                className="user-view-all"
                onClick={() => handleNavigation("my-bookings")}
              >
                View All →
              </button>

            </div>

            <div className="upcoming-booking-list">

              {bookings.map((booking, index) => (

                <div
                  className="upcoming-booking-item"
                  key={index}
                >

                  <div className="booking-celebrity-icon">
                    {booking.emoji}
                  </div>

                  <div className="booking-details">
                    <h4>{booking.name}</h4>
                    <p>{booking.event}</p>
                    <small>📅 {booking.date}</small>
                  </div>

                  <span
                    className={`booking-status ${booking.status.toLowerCase()}`}
                  >
                    {booking.status}
                  </span>

                </div>

              ))}

            </div>

          </div>

          {/* RECENT ACTIVITY */}

          <div className="user-content-panel">

            <div className="user-section-heading">
              <div>
                <h2>Recent Activity</h2>
                <p>Your latest account updates.</p>
              </div>
            </div>

            <div className="user-activity-list">

              {activities.map((activity, index) => (

                <div
                  className="user-activity-item"
                  key={index}
                >

                  <div className="user-activity-icon">
                    {activity.icon}
                  </div>

                  <div>
                    <h4>{activity.title}</h4>
                    <p>{activity.detail}</p>
                    <small>{activity.time}</small>
                  </div>

                </div>

              ))}

            </div>

          </div>

        </section>

        {/* FOOTER */}

        <footer className="user-dashboard-footer">
          © 2026 CelebBridge. All Rights Reserved.
        </footer>

      </main>

    </div>
  );
}

export default UserDashboard;
