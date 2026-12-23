
import React, { useEffect, useState } from "react";
import "./AvailabilityManagement.css";

function AvailabilityManagement({ onBack }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState("");
  const [availability, setAvailability] = useState({});
  const [selectedSlots, setSelectedSlots] = useState([]);
  const [savedMessage, setSavedMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const timeSlots = [
    "09:00 AM - 10:00 AM",
    "10:00 AM - 12:00 PM",
    "12:00 PM - 02:00 PM",
    "02:00 PM - 04:00 PM",
    "04:00 PM - 06:00 PM",
    "06:00 PM - 08:00 PM",
  ];

  const defaultSlots = [
    "10:00 AM - 12:00 PM",
    "02:00 PM - 04:00 PM",
  ];

  // Load availability from Supabase
  useEffect(() => {
    const loadAvailability = async () => {
      try {
        const response = await fetch("/api/celebrity/availability", {
          method: "GET",
          credentials: "same-origin",
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Unable to load availability.");
        }

        const savedAvailability =
          result.data?.availability || result.availability || {};

        setAvailability(savedAvailability);
      } catch (error) {
        console.error("Load availability error:", error);
        setSavedMessage(error.message || "Unable to load availability.");
      } finally {
        setLoading(false);
      }
    };

    loadAvailability();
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

  // Change calendar month
  const changeMonth = (direction) => {
    setCurrentDate(new Date(year, month + direction, 1));
  };

  // Select a date
  const handleDateClick = (day) => {
    if (!day) return;

    const date = formatDate(new Date(year, month, day));

    if (date < today) return;

    setSelectedDate(date);
    setSelectedSlots(availability[date] || []);
    setSavedMessage("");
  };

  // Mark selected date as available or unavailable
  const updateDateStatus = (status) => {
    if (!selectedDate) {
      setSavedMessage("Please select a date first.");
      return;
    }

    if (status === "available") {
      const slotsToUse =
        selectedSlots.length > 0 ? selectedSlots : defaultSlots;

      setSelectedSlots(slotsToUse);

      setAvailability((previous) => ({
        ...previous,
        [selectedDate]: slotsToUse,
      }));
    } else {
      setSelectedSlots([]);

      setAvailability((previous) => ({
        ...previous,
        [selectedDate]: [],
      }));
    }

    setSavedMessage("");
  };

  // Toggle time slots for the selected date
  const toggleTimeSlot = (slot) => {
    if (!selectedDate) {
      setSavedMessage("Please select a date first.");
      return;
    }

    const updatedSlots = selectedSlots.includes(slot)
      ? selectedSlots.filter((item) => item !== slot)
      : [...selectedSlots, slot];

    setSelectedSlots(updatedSlots);

    setAvailability((previous) => ({
      ...previous,
      [selectedDate]: updatedSlots,
    }));

    setSavedMessage("");
  };

  // Save availability to Supabase
  const handleSave = async () => {
    if (!Object.keys(availability).length) {
      setSavedMessage("Please select a date and update its availability first.");
      return;
    }

    setSaving(true);
    setSavedMessage("");

    try {
      for (const [date, slots] of Object.entries(availability)) {
        const response = await fetch("/api/celebrity/availability", {
          method: "PUT",
          credentials: "same-origin",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            date,
            slots,
          }),
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message || `Unable to save availability for ${date}.`
          );
        }
      }

      setSavedMessage("Your availability has been saved successfully!");
    } catch (error) {
      console.error("Save availability error:", error);
      setSavedMessage(error.message || "Unable to save availability. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const availableCount = Object.values(availability).filter(
    (slots) => Array.isArray(slots) && slots.length > 0
  ).length;

  const unavailableCount = Object.values(availability).filter(
    (slots) => Array.isArray(slots) && slots.length === 0
  ).length;

  const selectedStatus = !selectedDate
    ? "not-set"
    : !Object.prototype.hasOwnProperty.call(availability, selectedDate)
    ? "not-set"
    : availability[selectedDate]?.length > 0
    ? "available"
    : "unavailable";

  if (loading) {
    return (
      <div className="availability-page">
        <main className="availability-main">
          <p>Loading your availability...</p>
        </main>
      </div>
    );
  }

  return (
    <div className="availability-page">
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
                <button
                  type="button"
                  onClick={() => changeMonth(-1)}
                  aria-label="Previous month"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => changeMonth(1)}
                  aria-label="Next month"
                >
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

                const hasSavedDate =
                  Object.prototype.hasOwnProperty.call(availability, date);

                const status = !hasSavedDate
                  ? undefined
                  : availability[date]?.length > 0
                  ? "available"
                  : "unavailable";

                const isSelected = selectedDate === date;
                const isPast = date < today;
                const isToday = date === today;

                return (
                  <button
                    key={date}
                    type="button"
                    disabled={isPast}
                    onClick={() => handleDateClick(day)}
                    aria-label={`${date}${status ? `, ${status}` : ""}`}
                    aria-pressed={isSelected}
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
                type="button"
                className="mark-available-button"
                onClick={() => updateDateStatus("available")}
                disabled={!selectedDate}
              >
                ✓ Mark Available
              </button>

              <button
                type="button"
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
                Select the time slots you accept for the selected date.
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
                  type="button"
                  className={`time-slot-button ${
                    isSelected ? "time-slot-active" : ""
                  }`}
                  onClick={() => toggleTimeSlot(slot)}
                  aria-pressed={isSelected}
                  disabled={!selectedDate}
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
              <p
                className="availability-save-message"
                role="status"
              >
                {savedMessage}
              </p>
            )}
          </div>

          <button
            type="button"
            className="save-availability-button"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? "Saving..." : "✓ Save Availability"}
          </button>
        </section>

      </main>
    </div>
  );
}

export default AvailabilityManagement;
