
import React, { useEffect, useState } from "react";
import "./AvailabilityManagement.css";

function AvailabilityManagement({ onBack, onNavigate, onLogout }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState("");
  const [availability, setAvailability] = useState({});
  const [selectedSlots, setSelectedSlots] = useState([
    "10:00 AM - 12:00 PM",
    "02:00 PM - 04:00 PM",
  ]);
  const [savedMessage, setSavedMessage] = useState("");

  const timeSlots = [
    "09:00 AM - 10:00 AM",
    "10:00 AM - 12:00 PM",
    "12:00 PM - 02:00 PM",
    "02:00 PM - 04:00 PM",
    "04:00 PM - 06:00 PM",
    "06:00 PM - 08:00 PM",
  ];

  // Load previously saved availability
  useEffect(() => {
    const savedData = localStorage.getItem("celebrityAvailability");

    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        setAvailability(parsedData.availability || {});
        setSelectedSlots(
          parsedData.selectedSlots || [
            "10:00 AM - 12:00 PM",
            "02:00 PM - 04:00 PM",
          ]
        );
      } catch {
        console.error("Unable to load saved availability.");
      }
    }
  }, []);

  // Format date as YYYY-MM-DD
  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const today = formatDate(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthName = currentDate.toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const calendarDays = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];

  // Change month
  const changeMonth = (direction) => {
    setCurrentDate(new Date(year, month + direction, 1));
  };

  // Select a date
  const handleDateClick = (day) => {
    if (!day) return;

    const date = formatDate(new Date(year, month, day));

    if (date < today) return;

    setSelectedDate(date);
    setSavedMessage("");
  };

  // Mark selected date as available or unavailable
  const updateDateStatus = (status) => {
    if (!selectedDate) {
      setSavedMessage("Please select a date first.");
      return;
    }

    setAvailability((previous) => ({
      ...previous,
      [selectedDate]: status,
    }));

    setSavedMessage("");
  };

  // Toggle time slots
  const toggleTimeSlot = (slot) => {
    setSelectedSlots((previous) =>
      previous.includes(slot)
        ? previous.filter((item) => item !== slot)
        : [...previous, slot]
    );

    setSavedMessage("");
  };

  // Save availability
  const handleSave = () => {
    const data = {
      availability,
      selectedSlots,
    };

    localStorage.setItem(
      "celebrityAvailability",
      JSON.stringify(data)
    );

    setSavedMessage("Your availability has been saved successfully!");
  };

  const availableCount = Object.values(availability).filter(
    (status) => status === "available"
  ).length;

  const unavailableCount = Object.values(availability).filter(
    (status) => status === "unavailable"
  ).length;

  const selectedStatus = selectedDate
    ? availability[selectedDate] || "not-set"
    : "not-set";

  return (
    <div className="availability-page">

      {/* SIDEBAR */}
      <aside className="availability-sidebar">
        <div className="availability-logo">
          Celeb<span>Bridge.</span>
        </div>

        <p className="availability-sidebar-label">
          CELEBRITY PANEL
        </p>

        <nav className="availability-nav">
          <button
            onClick={() => onNavigate?.("celebrity-dashboard")}
          >
            <span>▦</span> Dashboard
          </button>

          <button
            onClick={() => onNavigate?.("celebrity-my-profile")}
          >
            <span>♙</span> My Profile
          </button>

          <button
            onClick={() => onNavigate?.("celebrity-booking-requests")}
          >
            <span>▤</span> Booking Requests
          </button>

          <button
            onClick={() => onNavigate?.("celebrity-my-bookings")}
          >
            <span>▣</span> My Bookings
          </button>

          <button className="active">
            <span>▦</span> Availability
          </button>

          <button
            onClick={() => onNavigate?.("celebrity-earnings")}
          >
            <span>₹</span> Earnings & Payments
          </button>

          <button
            onClick={() => onNavigate?.("celebrity-reviews")}
          >
            <span>☆</span> Reviews & Ratings
          </button>

          <button
            onClick={() => onNavigate?.("celebrity-notifications")}
          >
            <span>♧</span> Notifications
          </button>

          <button
            onClick={() => onNavigate?.("celebrity-settings")}
          >
            <span>⚙</span> Settings
          </button>
        </nav>

        <button
          className="availability-logout"
          onClick={onLogout}
        >
          <span>↪</span> Logout
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="availability-main">

        {/* TOP BAR */}
        <header className="availability-topbar">
          <div>
            <p className="availability-eyebrow">
              CELEBRITY WORKSPACE
            </p>
            <h2>Availability Management</h2>
          </div>

          <button
            className="availability-back-button"
            onClick={onBack}
          >
            ← Dashboard
          </button>
        </header>

        {/* WELCOME SECTION */}
        <section className="availability-welcome">
          <div>
            <p className="availability-welcome-tag">
              MANAGE YOUR SCHEDULE
            </p>
            <h1>Plan Your Availability</h1>
            <p>
              Choose the dates and time slots when you are available
              for bookings. Keep your schedule updated for easier
              booking management.
            </p>
          </div>

          <div className="availability-welcome-icon">
            ✦
          </div>
        </section>

        {/* SUMMARY CARDS */}
        <section className="availability-summary">
          <div className="availability-summary-card">
            <div className="summary-icon available-icon">✓</div>
            <div>
              <p>Available Dates</p>
              <h3>{availableCount}</h3>
            </div>
          </div>

          <div className="availability-summary-card">
            <div className="summary-icon unavailable-icon">×</div>
            <div>
              <p>Unavailable Dates</p>
              <h3>{unavailableCount}</h3>
            </div>
          </div>

          <div className="availability-summary-card">
            <div className="summary-icon slots-icon">◷</div>
            <div>
              <p>Selected Time Slots</p>
              <h3>{selectedSlots.length}</h3>
            </div>
          </div>
        </section>

        {/* CALENDAR AND DATE SETTINGS */}
        <section className="availability-content-grid">

          {/* CALENDAR */}
          <div className="availability-calendar-card">
            <div className="availability-section-heading">
              <div>
                <p className="availability-small-label">
                  YOUR SCHEDULE
                </p>
                <h2>Availability Calendar</h2>
              </div>

              <div className="calendar-navigation">
                <button onClick={() => changeMonth(-1)}>
                  ‹
                </button>
                <button onClick={() => changeMonth(1)}>
                  ›
                </button>
              </div>
            </div>

            <h3 className="calendar-month">{monthName}</h3>

            <div className="calendar-weekdays">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                (day) => (
                  <div key={day}>{day}</div>
                )
              )}
            </div>

            <div className="calendar-days">
              {calendarDays.map((day, index) => {
                if (!day) {
                  return (
                    <div
                      key={`empty-${index}`}
                      className="calendar-empty"
                    />
                  );
                }

                const date = formatDate(
                  new Date(year, month, day)
                );

                const status = availability[date];
                const isSelected = selectedDate === date;
                const isPast = date < today;
                const isToday = date === today;

                return (
                  <button
                    key={date}
                    disabled={isPast}
                    onClick={() => handleDateClick(day)}
                    className={[
                      "calendar-day",
                      status === "available" ? "day-available" : "",
                      status === "unavailable" ? "day-unavailable" : "",
                      isSelected ? "day-selected" : "",
                      isToday ? "day-today" : "",
                      isPast ? "day-past" : "",
                    ].filter(Boolean).join(" ")}
                  >
                    {day}
                    {status && (
                      <span className="calendar-status-dot" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="calendar-legend">
              <span>
                <i className="legend-dot legend-available" />
                Available
              </span>
              <span>
                <i className="legend-dot legend-unavailable" />
                Unavailable
              </span>
              <span>
                <i className="legend-dot legend-selected" />
                Selected
              </span>
            </div>
          </div>

          {/* DATE SETTINGS */}
          <div className="availability-date-card">
            <p className="availability-small-label">
              DATE SETTINGS
            </p>
            <h2>Update Your Date</h2>
            <p className="date-card-description">
              Select a date from the calendar and update its status.
            </p>

            <div className="selected-date-box">
              <span>Selected Date</span>
              <strong>
                {selectedDate
                  ? new Date(`${selectedDate}T00:00:00`).toLocaleDateString(
                      "en-US",
                      {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      }
                    )
                  : "No date selected"}
              </strong>
            </div>

            <div className="date-status-display">
              <span>Current Status</span>
              <strong
                className={`status-text status-${selectedStatus}`}
              >
                {selectedStatus === "not-set"
                  ? "Not Set"
                  : selectedStatus === "available"
                  ? "Available"
                  : "Unavailable"}
              </strong>
            </div>

            <div className="date-action-buttons">
              <button
                className="mark-available-button"
                onClick={() => updateDateStatus("available")}
                disabled={!selectedDate}
              >
                ✓ Mark Available
              </button>

              <button
                className="mark-unavailable-button"
                onClick={() => updateDateStatus("unavailable")}
                disabled={!selectedDate}
              >
                × Mark Unavailable
              </button>
            </div>

            <div className="date-help-note">
              <span>✦</span>
              Select any future date to update your availability.
              Past dates cannot be changed.
            </div>
          </div>
        </section>

        {/* TIME SLOT SECTION */}
        <section className="availability-time-card">
          <div className="availability-section-heading">
            <div>
              <p className="availability-small-label">
                WORKING HOURS
              </p>
              <h2>Available Time Slots</h2>
              <p className="time-description">
                Select the time slots you generally accept for bookings.
              </p>
            </div>

            <span className="time-slot-count">
              {selectedSlots.length} Selected
            </span>
          </div>

          <div className="time-slot-grid">
            {timeSlots.map((slot) => {
              const isSelected = selectedSlots.includes(slot);

              return (
                <button
                  key={slot}
                  className={`time-slot-button ${
                    isSelected ? "time-slot-active" : ""
                  }`}
                  onClick={() => toggleTimeSlot(slot)}
                >
                  <span>{isSelected ? "✓" : "◷"}</span>
                  {slot}
                </button>
              );
            })}
          </div>
        </section>

        {/* SAVE SECTION */}
        <section className="availability-save-section">
          <div>
            <h3>Ready to update your schedule?</h3>
            <p>
              Save your selected dates and time slots.
            </p>

            {savedMessage && (
              <p className="availability-save-message">
                {savedMessage}
              </p>
            )}
          </div>

          <button
            className="save-availability-button"
            onClick={handleSave}
          >
            ✓ Save Availability
          </button>
        </section>

      </main>
    </div>
  );
}

export default AvailabilityManagement;
