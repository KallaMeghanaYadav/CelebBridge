
import React from 'react';
import './AdminDashboard.css';

function AdminDashboard({
  activePage = 'admin-dashboard',
  children,
  onNavigate,
  onLogout,
  bookings = []
}) {

  // Booking statistics
  const pendingBookings = bookings.filter(
    booking =>
      booking.status === 'Pending' ||
      booking.status === 'Pending Review'
  );

  const confirmedBookings = bookings.filter(
    booking => booking.status === 'Confirmed'
  );

  const completedBookings = bookings.filter(
    booking => booking.status === 'Completed'
  );

  const rejectedBookings = bookings.filter(
    booking =>
      booking.status === 'Rejected' ||
      booking.status === 'Cancelled'
  );

  // Sidebar menu
  const menuItems = [
    { label: 'Dashboard', page: 'admin-dashboard', icon: '▦' },
    { label: 'User Management', page: 'user-management', icon: '👤' },
    { label: 'Celebrity Management', page: 'celebrity-management', icon: '⭐' },
    { label: 'Shop Owner Management', page: 'shop-owner-management', icon: '🏪' },
    { label: 'Manager Management', page: 'manager-management', icon: '♧' },
    { label: 'Booking Management', page: 'booking-management', icon: '📅' },
    { label: 'Reports & Analytics', page: 'reports', icon: '📊' },
    { label: 'Settings', page: 'admin-settings', icon: '⚙️' }
  ];

  const pageTitles = {
    'admin-dashboard': 'Dashboard',
    'user-management': 'User Management',
    'celebrity-management': 'Celebrity Management',
    'shop-owner-management': 'Shop Owner Management',
    'manager-management': 'Manager Management',
    'booking-management': 'Booking Management',
    reports: 'Reports & Analytics',
    'admin-settings': 'Settings'
  };

  // Dashboard statistics
  const stats = [
    {
      title: 'Total Users',
      value: 0,
      icon: '👥',
      color: 'purple',
      description: 'Registered users'
    },
    {
      title: 'Total Celebrities',
      value: 0,
      icon: '⭐',
      color: 'pink',
      description: 'Registered celebrities'
    },
    {
      title: 'Total Bookings',
      value: bookings.length,
      icon: '📅',
      color: 'blue',
      description: 'All booking requests'
    },
    {
      title: 'Pending Bookings',
      value: pendingBookings.length,
      icon: '⏳',
      color: 'orange',
      description: 'Waiting for approval'
    }
  ];

  // Date formatting
  const formatDate = date => {
    if (!date) return 'Date not available';

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return String(date);
    }

    return parsedDate.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  // Celebrity name
  const getCelebrityName = booking =>
    booking.celebrity?.name ||
    booking.celebrityName ||
    'Celebrity booking';

  // Booking status styling
  const getBookingStatusClass = status => {
    if (status === 'Confirmed') return 'approved';
    if (status === 'Completed') return 'completed';

    if (status === 'Rejected' || status === 'Cancelled') {
      return 'rejected';
    }

    return 'pending';
  };

  return (
    <div className="admin-dashboard">

      {/* LEFT SIDEBAR */}
      <aside className="admin-sidebar">

        <div className="admin-dashboard-logo">
          Celeb<span>Bridge.</span>
          <small>ADMIN PORTAL</small>
        </div>

        <p className="admin-sidebar-heading">MAIN MENU</p>

        <nav className="admin-sidebar-menu">

          {menuItems.map(item => (
            <button
              key={item.page}
              type="button"
              className={`admin-menu-item ${
                activePage === item.page ? 'active' : ''
              }`}
              onClick={() =>
                onNavigate && onNavigate(item.page)
              }
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}

        </nav>

        {/* ADMIN PROFILE */}
        <div className="admin-sidebar-bottom">

          <div className="admin-sidebar-profile">
            <div className="admin-avatar">A</div>

            <div>
              <h4>Admin Account</h4>
              <p>Administrator</p>
            </div>
          </div>

          <button
            type="button"
            className="admin-logout-button"
            onClick={onLogout}
          >
            ↪ Logout
          </button>

        </div>

      </aside>

      {/* RIGHT MAIN CONTENT */}
      <main className="admin-main-content">

        {/* TOP HEADER */}
        <header className="admin-topbar">

          <div>
            <p className="admin-topbar-label">
              ADMIN PORTAL / {pageTitles[activePage] || 'Dashboard'}
            </p>

            <h2>
              {pageTitles[activePage] || 'Dashboard'} Overview
            </h2>
          </div>

          <div className="admin-topbar-actions">

            <button
              type="button"
              className="admin-notification-button"
              title="Account Overview"
            >
              🔔
            </button>

            <div className="admin-topbar-avatar">A</div>

            <div className="admin-topbar-name">
              <strong>Admin Account</strong>
              <small>Administrator</small>
            </div>

          </div>

        </header>

        {/* SELECTED ADMIN PAGE */}
        {children ? (

          <div className="admin-page-content">
            {children}
          </div>

        ) : (

          <>

            {/* WELCOME SECTION */}
            <section className="admin-welcome">

              <div className="admin-welcome-text">

                <p>WELCOME TO CELEBBRIDGE ✨</p>

                <h1>Welcome Back, Admin! 👋</h1>

                <h3>
                  Manage your CelebBridge platform from one place.
                </h3>

                <p className="admin-welcome-description">
                  Monitor users, celebrities, shop owners, managers
                  and booking requests from your admin dashboard.
                </p>

              </div>

              <div className="admin-welcome-decoration">
                🌌
              </div>

            </section>

            {/* STATISTICS CARDS */}
            <section className="admin-stats-grid">

              {stats.map((stat, index) => (

                <div
                  className={`admin-stat-card ${stat.color}`}
                  key={index}
                >

                  <div className="admin-stat-icon">
                    {stat.icon}
                  </div>

                  <p>{stat.title}</p>

                  <h2>{stat.value}</h2>

                  <span>{stat.description}</span>

                </div>

              ))}

            </section>

            {/* BOOKING DETAILS AND QUICK SUMMARY */}
            <section className="dashboard-content-grid">

              {/* RECENT BOOKING REQUESTS */}
              <div className="dashboard-panel">

                <div className="panel-heading">

                  <div>
                    <h3>Recent Booking Requests</h3>
                    <p>Latest celebrity booking requests.</p>
                  </div>

                  <button
                    type="button"
                    className="recent-label"
                    onClick={() =>
                      onNavigate && onNavigate('booking-management')
                    }
                  >
                    View All →
                  </button>

                </div>

                {bookings.length === 0 ? (

                  <p>No booking requests available yet.</p>

                ) : (

                  <div className="activity-list">

                    {bookings.slice(0, 5).map((booking, index) => (

                      <div
                        className="activity-item"
                        key={booking.id || index}
                      >

                        <div className="activity-icon">🎬</div>

                        <div className="activity-info">

                          <h4>{getCelebrityName(booking)}</h4>

                          <p>
                            Booking ID: {booking.id || 'Not available'}
                          </p>

                          <p>
                            {formatDate(
                              booking.date || booking.submittedAt
                            )}
                          </p>

                        </div>

                        <span
                          className={`recent-label ${
                            getBookingStatusClass(booking.status)
                          }`}
                        >
                          {booking.status || 'Pending'}
                        </span>

                      </div>

                    ))}

                  </div>

                )}

              </div>

              {/* QUICK SUMMARY */}
              <div className="dashboard-panel">

                <div className="panel-heading">
                  <div>
                    <h3>Quick Summary</h3>
                    <p>Booking status overview.</p>
                  </div>
                </div>

                <div className="status-list">

                  <div className="status-item">
                    <span className="status-dot pending"></span>
                    Pending Bookings
                    <strong>{pendingBookings.length}</strong>
                  </div>

                  <div className="status-item">
                    <span className="status-dot approved"></span>
                    Confirmed Bookings
                    <strong>{confirmedBookings.length}</strong>
                  </div>

                  <div className="status-item">
                    <span className="status-dot completed"></span>
                    Completed Bookings
                    <strong>{completedBookings.length}</strong>
                  </div>

                  <div className="status-item">
                    <span className="status-dot rejected"></span>
                    Rejected Bookings
                    <strong>{rejectedBookings.length}</strong>
                  </div>

                </div>

              </div>

            </section>

            {/* RECENT ACTIVITY */}
            <section className="dashboard-panel recent-panel">

              <div className="panel-heading">
                <div>
                  <h3>Recent Activity</h3>
                  <p>Latest booking updates on CelebBridge.</p>
                </div>
              </div>

              {bookings.length === 0 ? (

                <p>No recent activity available.</p>

              ) : (

                <div className="activity-list">

                  {bookings.slice(0, 5).map((booking, index) => (

                    <div
                      className="activity-item"
                      key={`activity-${booking.id || index}`}
                    >

                      <div className="activity-icon">🔔</div>

                      <div className="activity-info">

                        <h4>Booking Status Updated</h4>

                        <p>
                          {getCelebrityName(booking)} -{' '}
                          {booking.status || 'Pending'}
                        </p>

                      </div>

                      <span className="activity-time">
                        {formatDate(
                          booking.date || booking.submittedAt
                        )}
                      </span>

                    </div>

                  ))}

                </div>

              )}

            </section>

          </>

        )}

        {/* FOOTER */}
        <footer className="admin-dashboard-footer">
          © 2026 CelebBridge. All Rights Reserved.
        </footer>

      </main>

    </div>
  );
}

export default AdminDashboard;
