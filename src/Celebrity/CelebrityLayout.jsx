
import React, { useEffect, useRef, useState } from "react";
import "./CelebrityLayout.css";

function CelebrityLayout({
  activePage,
  onNavigate,
  onLogout,
  notifications = [],
  children,
}) {
  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const [popupNotification, setPopupNotification] = useState(null);

  // Store notification IDs already seen by this layout
  const previousNotificationIds = useRef(
    new Set(notifications.map((notification) => notification.id))
  );

  // Detect newly added notifications
  useEffect(() => {
    const currentIds = new Set(
      notifications.map((notification) => notification.id)
    );

    const newNotifications = notifications.filter(
      (notification) =>
        notification.id &&
        !previousNotificationIds.current.has(notification.id)
    );

    if (newNotifications.length > 0) {
      const latestNotification =
        newNotifications[newNotifications.length - 1];

      setPopupNotification(latestNotification);
    }

    previousNotificationIds.current = currentIds;
  }, [notifications]);

  // Automatically close popup after 5 seconds
  useEffect(() => {
    if (!popupNotification) return;

    const timer = setTimeout(() => {
      setPopupNotification(null);
    }, 5000);

    return () => clearTimeout(timer);
  }, [popupNotification]);

  const menuItems = [
    {
      label: "Dashboard",
      page: "celebrity-dashboard",
      icon: "⌂",
    },
    {
      label: "My Profile",
      page: "celebrity-my-profile",
      icon: "♙",
    },
    {
      label: "Booking Requests",
      page: "celebrity-booking-requests",
      icon: "▤",
    },
    {
      label: "My Bookings",
      page: "celebrity-my-bookings",
      icon: "▣",
    },
    {
      label: "Availability Management",
      page: "celebrity-availability",
      icon: "▦",
    },
    {
      label: "Earnings & Payments",
      page: "celebrity-earnings-payments",
      icon: "₹",
    },
    {
      label: "Reviews & Ratings",
      page: "celebrity-reviews-ratings",
      icon: "★",
    },
    {
      label: "Notifications",
      page: "celebrity-notifications",
      icon: "♢",
      showBadge: true,
    },
    {
      label: "Settings",
      page: "celebrity-settings",
      icon: "⚙",
    },
  ];

  const closePopup = () => {
    setPopupNotification(null);
  };

  const openNotifications = () => {
    setPopupNotification(null);
    onNavigate("celebrity-notifications");
  };

  return (
    <div className="celebrity-layout">

      {/* COMMON SIDEBAR */}

      <aside className="celebrity-layout-sidebar">

        <div className="celebrity-layout-brand">
          <div className="celebrity-layout-logo">C</div>

          <div className="celebrity-layout-brand-text">
            <h2>CelebBridge</h2>
            <span>Celebrity Portal</span>
          </div>
        </div>

        <div className="celebrity-layout-account">
          <div className="celebrity-layout-avatar">C</div>

          <div className="celebrity-layout-account-info">
            <h3>Celebrity Account</h3>
            <p>Celebrity Dashboard</p>
          </div>
        </div>

        <div className="celebrity-layout-menu-heading">
          MAIN MENU
        </div>

        <nav className="celebrity-layout-menu">
          {menuItems.map((item) => (
            <button
              key={item.page}
              type="button"
              className={`celebrity-layout-menu-item ${
                activePage === item.page ? "active" : ""
              }`}
              onClick={() => onNavigate(item.page)}
            >
              <span className="celebrity-layout-menu-icon">
                {item.icon}
              </span>

              <span className="celebrity-layout-menu-label">
                {item.label}
              </span>

              {item.showBadge && unreadCount > 0 && (
                <span className="celebrity-layout-badge">
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="celebrity-layout-sidebar-bottom">

          <div className="celebrity-layout-help">
            <div className="celebrity-layout-help-icon">?</div>
            <h4>Need Help?</h4>
            <p>Contact our support team for assistance.</p>
          </div>

          <button
            type="button"
            className="celebrity-layout-logout"
            onClick={onLogout}
          >
            <span>⇥</span>
            <span>Logout</span>
          </button>

        </div>

      </aside>

      {/* PAGE CONTENT */}

      <main className="celebrity-layout-content">
        {children}
      </main>

      {/* NOTIFICATION POPUP */}

      {popupNotification && (
        <div
          className="celebrity-toast"
          role="status"
          onClick={openNotifications}
        >
          <div className="celebrity-toast-icon">
            ♢
          </div>

          <div className="celebrity-toast-content">
            <div className="celebrity-toast-heading">
              <h4>
                {popupNotification.title ||
                  popupNotification.type ||
                  "New Notification"}
              </h4>

              <span>Just now</span>
            </div>

            <p>
              {popupNotification.message ||
                popupNotification.description ||
                "You have received a new notification."}
            </p>

            <span className="celebrity-toast-link">
              View Notifications →
            </span>
          </div>

          <button
            type="button"
            className="celebrity-toast-close"
            aria-label="Close notification"
            onClick={(event) => {
              event.stopPropagation();
              closePopup();
            }}
          >
            ×
          </button>
        </div>
      )}

    </div>
  );
}

export default CelebrityLayout;
