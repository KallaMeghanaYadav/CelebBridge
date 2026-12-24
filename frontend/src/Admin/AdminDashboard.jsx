import React, { useEffect, useState, useCallback } from 'react';
import './AdminDashboard.css';

function AdminDashboard({
  activePage = 'admin-dashboard',
  children,
  onNavigate,
  onLogout,
  bookings = []
}) {

  // =================================
  // RECENT ACTIVITY - BACKEND CONNECTION
  // =================================

  const [activities, setActivities] = useState([]);
  const [activityLoading, setActivityLoading] = useState(true);
  const [activityError, setActivityError] = useState('');

  // Backend API URL
  const ACTIVITY_API_URL =
    'http://localhost:3000/api/admin/activity';


  // =================================
  // FETCH RECENT ACTIVITY
  // =================================

  const fetchActivities = useCallback(async () => {

    try {

      setActivityLoading(true);
      setActivityError('');

      const response = await fetch(
        ACTIVITY_API_URL,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      // Try to read JSON safely
      let result;

      try {
        result = await response.json();
      } catch {
        throw new Error(
          'Backend returned an invalid response.'
        );
      }

      if (!response.ok) {

        throw new Error(
          result?.error ||
          `Server error (${response.status})`
        );

      }

      if (!result.success) {

        throw new Error(
          result.error ||
          'Failed to load recent activity'
        );

      }

      setActivities(
        Array.isArray(result.activities)
          ? result.activities
          : []
      );

    } catch (error) {

      console.error(
        'Failed to fetch recent activity:',
        error
      );

      setActivities([]);

      setActivityError(
        error.message ||
        'Unable to connect to the activity server.'
      );

    } finally {

      setActivityLoading(false);

    }

  }, []);


  // =================================
  // INITIAL ACTIVITY LOAD
  // =================================

  useEffect(() => {

    fetchActivities();

  }, [fetchActivities]);


  // =================================
  // AUTOMATIC ACTIVITY REFRESH
  // =================================

  useEffect(() => {

    const interval = setInterval(() => {

      fetchActivities();

    }, 30000);

    return () => clearInterval(interval);

  }, [fetchActivities]);


  // =================================
  // BOOKING STATISTICS
  // =================================

  const pending = bookings.filter(b =>
    ['Pending', 'Pending Review'].includes(b.status)
  );

  const confirmed = bookings.filter(
    b => b.status === 'Confirmed'
  );

  const completed = bookings.filter(
    b => b.status === 'Completed'
  );

  const rejected = bookings.filter(b =>
    ['Rejected', 'Cancelled'].includes(b.status)
  );


  // =================================
  // SIDEBAR MENU ITEMS
  // =================================

  const menuItems = [
    {
      label: 'Dashboard',
      page: 'admin-dashboard',
      icon: '▦'
    },
    {
      label: 'User Management',
      page: 'user-management',
      icon: '👥'
    },
    {
      label: 'Celebrity Management',
      page: 'celebrity-management',
      icon: '⭐'
    },
    {
      label: 'Shop Owner Management',
      page: 'shop-owner-management',
      icon: '🏪'
    },
    {
      label: 'Manager Management',
      page: 'manager-management',
      icon: '👔'
    },
    {
      label: 'Booking Management',
      page: 'booking-management',
      icon: '📅'
    },
    {
      label: 'Reports & Analytics',
      page: 'reports',
      icon: '📊'
    },
    {
      label: 'Settings',
      page: 'admin-settings',
      icon: '⚙️'
    }
  ];


  // =================================
  // DATE FORMAT
  // =================================

  const formatDate = date => {

    if (!date) {
      return 'Date not available';
    }

    const d = new Date(date);

    if (Number.isNaN(d.getTime())) {
      return String(date);
    }

    return d.toLocaleDateString(
      'en-IN',
      {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      }
    );

  };


  // =================================
  // DATE + TIME FORMAT
  // =================================

  const formatDateTime = date => {

    if (!date) {
      return 'Date not available';
    }

    const d = new Date(date);

    if (Number.isNaN(d.getTime())) {
      return String(date);
    }

    return d.toLocaleString(
      'en-IN',
      {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit'
      }
    );

  };


  // =================================
  // CELEBRITY NAME
  // =================================

  const getCelebrityName = booking =>
    booking.celebrity?.name ||
    booking.celebrityName ||
    'Celebrity Booking';


  // =================================
  // BOOKING STATUS CLASS
  // =================================

  const getStatusClass = status => {

    if (status === 'Confirmed') {
      return 'approved';
    }

    if (status === 'Completed') {
      return 'completed';
    }

    if (
      ['Rejected', 'Cancelled'].includes(status)
    ) {
      return 'rejected';
    }

    return 'pending';

  };


  // =================================
  // ACTIVITY ICON
  // =================================

  const getActivityIcon = action => {

    if (!action) {
      return '🔔';
    }

    const value = String(action).toLowerCase();

    if (
      value.includes('booking') ||
      value.includes('book')
    ) {
      return '📅';
    }

    if (
      value.includes('user') ||
      value.includes('register') ||
      value.includes('registration')
    ) {
      return '👤';
    }

    if (
      value.includes('celebrity')
    ) {
      return '⭐';
    }

    if (
      value.includes('shop')
    ) {
      return '🏪';
    }

    if (
      value.includes('manager')
    ) {
      return '👔';
    }

    if (
      value.includes('approve') ||
      value.includes('confirm')
    ) {
      return '✅';
    }

    if (
      value.includes('reject') ||
      value.includes('cancel')
    ) {
      return '❌';
    }

    if (
      value.includes('login') ||
      value.includes('logout')
    ) {
      return '🔐';
    }

    if (
      value.includes('payment')
    ) {
      return '💳';
    }

    if (
      value.includes('update') ||
      value.includes('edit')
    ) {
      return '✏️';
    }

    if (
      value.includes('delete') ||
      value.includes('remove')
    ) {
      return '🗑️';
    }

    return '🔔';

  };


  // =================================
  // DASHBOARD STATISTICS
  // =================================

  const stats = [
    {
      title: 'Total Users',
      value: '0',
      icon: '👥',
      color: 'purple',
      description: 'Registered users'
    },
    {
      title: 'Total Celebrities',
      value: '0',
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
      value: pending.length,
      icon: '⏳',
      color: 'orange',
      description: 'Waiting for approval'
    }
  ];


  // =================================
  // MAIN RETURN
  // =================================

  return (

    <div className="admin-dashboard">


      {/* =================================
          SIDEBAR
      ================================= */}

      <aside className="admin-sidebar">

        <div className="admin-dashboard-logo">

          Celeb<span>Bridge.</span>

          <small>
            ADMIN PORTAL
          </small>

        </div>


        <p className="admin-sidebar-heading">
          MAIN MENU
        </p>


        <nav className="admin-sidebar-menu">

          {menuItems.map(item => (

            <button
              key={item.page}
              className={`admin-menu-item ${
                activePage === item.page
                  ? 'active'
                  : ''
              }`}
              onClick={() =>
                onNavigate?.(item.page)
              }
              type="button"
            >

              <span>
                {item.icon}
              </span>

              {item.label}

            </button>

          ))}

        </nav>


        {/* =================================
            SIDEBAR BOTTOM
        ================================= */}

        <div className="admin-sidebar-bottom">

          <div className="admin-sidebar-profile">

            <div className="admin-avatar">
              A
            </div>

            <div>

              <h4>
                Admin Account
              </h4>

              <p>
                Administrator
              </p>

            </div>

          </div>


          <button
            className="admin-logout-button"
            onClick={onLogout}
            type="button"
          >

            ↪ Logout

          </button>

        </div>

      </aside>


      {/* =================================
          MAIN CONTENT
      ================================= */}

      <main className="admin-main-content">


        {/* =================================
            HEADER
            SHOW ONLY ON MAIN DASHBOARD
        ================================= */}

        {activePage === 'admin-dashboard' && (

          <header className="admin-topbar">

            <div>

              <p className="admin-topbar-label">
                CELEBBRIDGE / ADMIN PORTAL
              </p>

              <h2>
                Dashboard Overview
              </h2>

            </div>


            <div className="admin-topbar-actions">

              <div className="admin-topbar-avatar">
                A
              </div>

              <div className="admin-topbar-name">

                <strong>
                  Admin Account
                </strong>

                <small>
                  Administrator
                </small>

              </div>

            </div>

          </header>

        )}


        {/* =================================
            DASHBOARD HOME CONTENT
        ================================= */}

        {activePage === 'admin-dashboard' ? (

          <>


            {/* =================================
                WELCOME BANNER
            ================================= */}

            <section className="admin-welcome">

              <div className="admin-welcome-text">

                <p>
                  WELCOME TO CELEBBRIDGE ✨
                </p>

                <h1>
                  Welcome Back, Admin! 👋
                </h1>

                <h3>
                  Manage your CelebBridge platform from one place.
                </h3>

                <p className="admin-welcome-description">

                  Monitor users, celebrities, shop owners,
                  managers and booking requests from your
                  admin dashboard.

                </p>

              </div>


              <div className="admin-welcome-decoration">
                🌌
              </div>

            </section>


            {/* =================================
                STATISTICS
            ================================= */}

            <section className="admin-stats-grid">

              {stats.map((stat, index) => (

                <div
                  className={`admin-stat-card ${stat.color}`}
                  key={index}
                >

                  <div className="admin-stat-icon">
                    {stat.icon}
                  </div>

                  <p>
                    {stat.title}
                  </p>

                  <h2>
                    {stat.value}
                  </h2>

                  <span>
                    {stat.description}
                  </span>

                </div>

              ))}

            </section>


            {/* =================================
                BOOKING AND SUMMARY
            ================================= */}

            <section className="dashboard-content-grid">


              {/* =================================
                  RECENT BOOKINGS
              ================================= */}

              <div className="dashboard-panel">

                <div className="panel-heading">

                  <div>

                    <h3>
                      Recent Booking Requests
                    </h3>

                    <p>
                      Latest celebrity booking requests.
                    </p>

                  </div>


                  <button
                    className="recent-label"
                    onClick={() =>
                      onNavigate?.(
                        'booking-management'
                      )
                    }
                    type="button"
                  >

                    View All →

                  </button>

                </div>


                {bookings.length === 0 ? (

                  <div className="empty-bookings">

                    <span>
                      📭
                    </span>

                    <h4>
                      No Booking Requests Yet
                    </h4>

                    <p>
                      New booking requests will appear here.
                    </p>

                  </div>

                ) : (

                  <div className="activity-list">

                    {bookings
                      .slice(0, 5)
                      .map((booking, index) => (

                        <div
                          className="activity-item"
                          key={
                            booking.id ||
                            index
                          }
                        >

                          <div className="activity-icon">
                            🎬
                          </div>


                          <div className="activity-info">

                            <h4>
                              {getCelebrityName(
                                booking
                              )}
                            </h4>

                            <p>
                              Booking ID:{' '}
                              {booking.id ||
                                'Not available'}
                            </p>

                            <p>
                              {formatDate(
                                booking.date ||
                                booking.submittedAt
                              )}
                            </p>

                          </div>


                          <span
                            className={`recent-label ${
                              getStatusClass(
                                booking.status
                              )
                            }`}
                          >

                            {booking.status ||
                              'Pending'}

                          </span>

                        </div>

                      ))}

                  </div>

                )}

              </div>


              {/* =================================
                  QUICK SUMMARY
              ================================= */}

              <div className="dashboard-panel">

                <div className="panel-heading">

                  <div>

                    <h3>
                      Quick Summary
                    </h3>

                    <p>
                      Booking status overview.
                    </p>

                  </div>

                </div>


                <div className="status-list">


                  <div className="status-item">

                    <span className="status-dot pending"></span>

                    Pending Bookings

                    <strong>
                      {pending.length}
                    </strong>

                  </div>


                  <div className="status-item">

                    <span className="status-dot approved"></span>

                    Confirmed Bookings

                    <strong>
                      {confirmed.length}
                    </strong>

                  </div>


                  <div className="status-item">

                    <span className="status-dot completed"></span>

                    Completed Bookings

                    <strong>
                      {completed.length}
                    </strong>

                  </div>


                  <div className="status-item">

                    <span className="status-dot rejected"></span>

                    Rejected Bookings

                    <strong>
                      {rejected.length}
                    </strong>

                  </div>


                </div>

              </div>

            </section>


            {/* =================================
                RECENT ACTIVITY
            ================================= */}

            <section className="dashboard-panel recent-panel">


              {/* ACTIVITY HEADER */}

              <div className="panel-heading">

                <div>

                  <h3>
                    Recent Activity
                  </h3>

                  <p>
                    Latest activity on CelebBridge.
                  </p>

                </div>


                <button
                  type="button"
                  className="recent-label"
                  onClick={fetchActivities}
                  disabled={activityLoading}
                >

                  {activityLoading
                    ? 'Refreshing...'
                    : '↻ Refresh'}

                </button>

              </div>


              {/* =================================
                  LOADING
              ================================= */}

              {activityLoading ? (

                <div className="empty-bookings">

                  <span>
                    ⏳
                  </span>

                  <h4>
                    Loading Recent Activity...
                  </h4>

                  <p>
                    Fetching the latest activity from CelebBridge.
                  </p>

                </div>


              ) : activityError ? (

                /* =================================
                   ERROR
                ================================= */

                <div className="empty-bookings">

                  <span>
                    ⚠️
                  </span>

                  <h4>
                    Unable to Load Activity
                  </h4>

                  <p>
                    {activityError}
                  </p>


                  <button
                    type="button"
                    className="recent-label"
                    onClick={fetchActivities}
                  >

                    Try Again

                  </button>

                </div>


              ) : activities.length === 0 ? (

                /* =================================
                   EMPTY
                ================================= */

                <div className="empty-bookings">

                  <span>
                    🔔
                  </span>

                  <h4>
                    No Recent Activity
                  </h4>

                  <p>
                    New activity will be displayed here.
                  </p>

                </div>


              ) : (

                /* =================================
                   REAL BACKEND ACTIVITY
                ================================= */

                <div className="activity-list">

                  {activities
                    .slice(0, 5)
                    .map((activity, index) => (

                      <div
                        className="activity-item"
                        key={
                          activity.id ||
                          `activity-${index}`
                        }
                      >


                        {/* ACTIVITY ICON */}

                        <div className="activity-icon">

                          {getActivityIcon(
                            activity.action
                          )}

                        </div>


                        {/* ACTIVITY INFORMATION */}

                        <div className="activity-info">

                          <h4>

                            {activity.action ||
                              'Activity'}

                          </h4>


                          <p>

                            {activity.description ||
                              'Activity recorded'}

                          </p>


                          {activity.user_id && (

                            <small>

                              User ID:{' '}
                              {activity.user_id}

                            </small>

                          )}

                        </div>


                        {/* ACTIVITY DATE */}

                        <span
                          className="activity-time"
                          title={
                            activity.created_at
                              ? formatDateTime(
                                  activity.created_at
                                )
                              : ''
                          }
                        >

                          {formatDate(
                            activity.created_at
                          )}

                        </span>


                      </div>

                    ))}

                </div>

              )}

            </section>

          </>

        ) : (

          /* =================================
              OTHER ADMIN PAGES
          ================================= */

          <div className="admin-page-content">

            {children || (

              <div className="empty-bookings">

                <span>
                  📄
                </span>

                <h4>
                  No Page Content Available
                </h4>

                <p>
                  The selected management page has
                  no content to display.
                </p>

              </div>

            )}

          </div>

        )}


        {/* =================================
            FOOTER
        ================================= */}

        <footer className="admin-dashboard-footer">

          ©️ 2026 CelebBridge. All Rights Reserved.

        </footer>


      </main>

    </div>

  );

}

export default AdminDashboard;