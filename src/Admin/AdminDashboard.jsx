
import React, { useState } from "react";
import "./AdminDashboard.css";

function AdminDashboard({ onNavigate, onLogout }) {

  const [activePage, setActivePage] = useState("dashboard");

  // Dashboard Statistics
  const stats = [
    {
      title: "Total Users",
      value: "1,250",
      icon: "👥",
      change: "+12%",
      color: "purple",
    },
    {
      title: "Celebrities",
      value: "185",
      icon: "⭐",
      change: "+8%",
      color: "pink",
    },
    {
      title: "Shop Owners",
      value: "320",
      icon: "🏪",
      change: "+15%",
      color: "blue",
    },
    {
      title: "Celebrity Managers",
      value: "75",
      icon: "💼",
      change: "+5%",
      color: "orange",
    },
    {
      title: "Total Bookings",
      value: "540",
      icon: "📅",
      change: "+18%",
      color: "green",
    },
    {
      title: "Pending Requests",
      value: "28",
      icon: "⏳",
      change: "Needs attention",
      color: "red",
    },
  ];

  // Recent Activities
  const activities = [
    {
      name: "New user registered",
      detail: "Alex Johnson created an account",
      time: "10 minutes ago",
      icon: "👤",
    },
    {
      name: "Celebrity profile added",
      detail: "New celebrity profile submitted",
      time: "30 minutes ago",
      icon: "⭐",
    },
    {
      name: "New booking request",
      detail: "A booking enquiry was received",
      time: "1 hour ago",
      icon: "📅",
    },
    {
      name: "Shop owner registered",
      detail: "A new shop owner joined",
      time: "2 hours ago",
      icon: "🏪",
    },
  ];

  // Sidebar Menu
  const menuItems = [
    { label: "Dashboard", icon: "▦", page: "dashboard" },
    { label: "User Management", icon: "👥", page: "user-management" },
    { label: "Celebrity Management", icon: "⭐", page: "celebrity-management" },
    { label: "Shop Owner Management", icon: "🏪", page: "shop-management" },
    { label: "Manager Management", icon: "💼", page: "manager-management" },
    { label: "Booking Management", icon: "📅", page: "booking-management" },
    { label: "Reports & Analytics", icon: "📊", page: "reports" },
    { label: "Admin Settings", icon: "⚙️", page: "admin-settings" },
  ];

  // Sidebar Navigation
  const handleNavigation = (item) => {
    if (!onNavigate) return;

    setActivePage(item.page);

    if (item.page === "dashboard") {
      onNavigate("admin-dashboard");
    } else {
      onNavigate(item.page);
    }
  };

  return (
    <div className="admin-dashboard">

      {/* Sidebar */}
      <aside className="admin-sidebar">

        <div className="dashboard-logo">
          Celeb<span>Bridge.</span>
        </div>

        <p className="sidebar-heading">MAIN MENU</p>

        <nav className="sidebar-menu">

          {menuItems.map((item) => (
            <button
              key={item.page}
              className={`sidebar-item ${
                activePage === item.page ? "active" : ""
              }`}
              onClick={() => handleNavigation(item)}
            >
              <span className="sidebar-icon">
                {item.icon}
              </span>

              {item.label}
            </button>
          ))}

        </nav>

        {/* Sidebar Bottom */}
        <div className="sidebar-bottom">

          <div className="admin-profile">

            <div className="admin-avatar">
              A
            </div>

            <div>
              <h4>Administrator</h4>
              <p>Super Admin</p>
            </div>

          </div>

          <button
            className="admin-logout"
            onClick={onLogout}
          >
            ↪ Logout
          </button>

        </div>

      </aside>

      {/* Main Content */}
      <main className="admin-main">

        {/* Top Navbar */}
        <header className="admin-topbar">

          <div>
            <h2>Dashboard Overview</h2>
            <p>Welcome back! Here's what's happening today.</p>
          </div>

          <div className="admin-top-actions">

            <span className="admin-notification">
              🔔
            </span>

            <div className="top-admin-avatar">
              A
            </div>

          </div>

        </header>

        {/* Welcome Section */}
        <section className="admin-welcome">

          <div>
            <p>WELCOME BACK, ADMIN ✨</p>

            <h1>Manage Your CelebBridge Platform</h1>

            <span>
              Monitor users, celebrities and bookings from one place.
            </span>
          </div>

          <div className="welcome-icon">
            🌌
          </div>

        </section>

        {/* Statistics */}
        <section className="admin-stats-grid">

          {stats.map((stat) => (
            <div
              className={`admin-stat-card ${stat.color}`}
              key={stat.title}
            >

              <div className="stat-top">

                <span>{stat.title}</span>

                <div className="stat-icon">
                  {stat.icon}
                </div>

              </div>

              <h2>{stat.value}</h2>

              <p className="stat-change">
                {stat.change}
              </p>

            </div>
          ))}

        </section>

        {/* Dashboard Content */}
        <section className="dashboard-content-grid">

          {/* Booking Overview */}
          <div className="dashboard-panel booking-panel">

            <div className="panel-heading">

              <div>
                <h3>Booking Overview</h3>
                <p>Monthly booking activity</p>
              </div>

              <span className="panel-badge">
                2026
              </span>

            </div>

            <div className="booking-chart">

              {[
                { month: "Jan", height: "40%" },
                { month: "Feb", height: "65%" },
                { month: "Mar", height: "50%" },
                { month: "Apr", height: "80%" },
                { month: "May", height: "60%" },
                { month: "Jun", height: "90%" },
                { month: "Jul", height: "70%" },
              ].map((item) => (

                <div className="chart-column" key={item.month}>

                  <div className="chart-bar-area">

                    <div
                      className="chart-bar"
                      style={{ height: item.height }}
                    ></div>

                  </div>

                  <span>{item.month}</span>

                </div>

              ))}

            </div>

            <p className="chart-note">
              <span></span>
              Booking activity (illustrative data)
            </p>

          </div>

          {/* Booking Status */}
          <div className="dashboard-panel status-panel">

            <div className="panel-heading">

              <div>
                <h3>Booking Status</h3>
                <p>Current booking summary</p>
              </div>

            </div>

            <div className="status-list">

              <div className="status-item">
                <span className="status-dot pending"></span>
                <span>Pending</span>
                <strong>28</strong>
              </div>

              <div className="status-item">
                <span className="status-dot approved"></span>
                <span>Approved</span>
                <strong>350</strong>
              </div>

              <div className="status-item">
                <span className="status-dot rejected"></span>
                <span>Rejected</span>
                <strong>42</strong>
              </div>

              <div className="status-item">
                <span className="status-dot completed"></span>
                <span>Completed</span>
                <strong>120</strong>
              </div>

            </div>

          </div>

        </section>

        {/* Recent Activities */}
        <section className="dashboard-panel recent-panel">

          <div className="panel-heading">

            <div>
              <h3>Recent Activities</h3>
              <p>Latest activities on CelebBridge</p>
            </div>

            <span className="recent-label">
              Recent
            </span>

          </div>

          <div className="activity-list">

            {activities.map((activity, index) => (

              <div className="activity-item" key={index}>

                <div className="activity-icon">
                  {activity.icon}
                </div>

                <div className="activity-info">
                  <h4>{activity.name}</h4>
                  <p>{activity.detail}</p>
                </div>

                <span className="activity-time">
                  {activity.time}
                </span>

              </div>

            ))}

          </div>

        </section>

        {/* Footer */}
        <footer className="admin-dashboard-footer">
          © 2026 CelebBridge. All Rights Reserved.
        </footer>

      </main>

    </div>
  );
}

export default AdminDashboard;
