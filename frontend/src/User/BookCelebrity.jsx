
import React, { useEffect, useState } from "react";
import "./BookCelebrity.css";

function BookCelebrity({ celebrity, onBack, onSubmitBooking }) {
  const [formData, setFormData] = useState({
    eventType: "",
    eventDate: "",
    eventTime: "",
    eventLocation: "",
    budget: "",
    contactNumber: "",
    requirements: ""
  });

  const [availability, setAvailability] = useState({});
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [availabilityError, setAvailabilityError] = useState("");

  const [calendarOpen, setCalendarOpen] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(new Date());

  // Today's date in YYYY-MM-DD format
  const getTodayDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  // Format a date as YYYY-MM-DD using local date values
  const formatDateKey = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  // Display selected date in a readable format
  const formatDisplayDate = (date) => {
    if (!date) return "";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
  };

  // Fetch selected celebrity availability
  useEffect(() => {
    let isActive = true;

    const fetchAvailability = async () => {
      if (!celebrity?.id) {
        setAvailability({});
        setAvailabilityError("Celebrity ID is missing.");
        return;
      }

      try {
        setAvailabilityLoading(true);
        setAvailabilityError("");
        setAvailability({});

        setFormData((previous) => ({
          ...previous,
          eventDate: "",
          eventTime: ""
        }));

        const response = await fetch(
          `/api/celebrities/availability?celebrityId=${encodeURIComponent(
            celebrity.id
          )}`
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Unable to retrieve celebrity availability."
          );
        }

        if (isActive) {
          setAvailability(result.availability || {});
        }
      } catch (error) {
        if (isActive) {
          setAvailabilityError(
            error.message || "Unable to load availability."
          );
        }
      } finally {
        if (isActive) {
          setAvailabilityLoading(false);
        }
      }
    };

    fetchAvailability();

    return () => {
      isActive = false;
    };
  }, [celebrity?.id]);

  // Get all future dates with available time slots
  const availableDates = Object.keys(availability)
    .filter((date) => {
      return (
        date >= getTodayDate() &&
        Array.isArray(availability[date]) &&
        availability[date].length > 0
      );
    })
    .sort();

  // Get available slots for selected date
  const availableSlots = formData.eventDate
    ? availability[formData.eventDate] || []
    : [];

  // Calendar month heading
  const monthLabel = calendarMonth.toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric"
  });

  // Generate compact calendar days (Monday to Sunday)
  const getCalendarDays = () => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();

    const firstDay = new Date(year, month, 1);
    const totalDays = new Date(year, month + 1, 0).getDate();

    // Convert Sunday-first index to Monday-first index
    const startingDay = (firstDay.getDay() + 6) % 7;

    const days = [];

    for (let i = 0; i < startingDay; i++) {
      days.push(null);
    }

    for (let day = 1; day <= totalDays; day++) {
      days.push(day);
    }

    return days;
  };

  const calendarDays = getCalendarDays();

  // Open calendar popup
  const openCalendar = () => {
    if (availabilityLoading || availableDates.length === 0) return;

    const dateToShow = formData.eventDate || availableDates[0];
    const selectedDate = new Date(`${dateToShow}T00:00:00`);

    setCalendarMonth(
      new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1)
    );

    setCalendarOpen((previous) => !previous);
  };

  // Select an available date
  const selectDate = (dateKey) => {
    if (!availableDates.includes(dateKey)) return;

    setFormData((previous) => ({
      ...previous,
      eventDate: dateKey,
      eventTime: ""
    }));

    setCalendarOpen(false);
  };

  // Navigate calendar months
  const changeMonth = (direction) => {
    setCalendarMonth((previous) => {
      return new Date(
        previous.getFullYear(),
        previous.getMonth() + direction,
        1
      );
    });
  };

  // Handle form changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    if (name === "contactNumber") {
      const numbersOnly = value.replace(/\D/g, "").slice(0, 10);

      setFormData((previous) => ({
        ...previous,
        contactNumber: numbersOnly
      }));

      return;
    }

    if (name === "eventDate") {
      setFormData((previous) => ({
        ...previous,
        eventDate: value,
        eventTime: ""
      }));

      return;
    }

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Submit booking request
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!celebrity || !celebrity.id) {
      alert("Please select a celebrity before booking.");
      return;
    }

    if (availabilityLoading || availabilityError) {
      alert("Celebrity availability is not available. Please try again.");
      return;
    }

    if (!availableDates.includes(formData.eventDate)) {
      alert("Please select an available event date.");
      return;
    }

    if (!availableSlots.includes(formData.eventTime)) {
      alert("Please select a valid available time slot.");
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.contactNumber)) {
      alert("Please enter a valid 10-digit contact number.");
      return;
    }

    if (!onSubmitBooking || typeof onSubmitBooking !== "function") {
      alert("Booking submission is not connected. Please try again.");
      return;
    }

    const bookingDetails = {
      celebrity: celebrity,
      celebrityName: celebrity.name || "Selected Celebrity",
      eventType: formData.eventType,
      eventDate: formData.eventDate,
      eventTime: formData.eventTime,
      eventLocation: formData.eventLocation,
      budget: formData.budget,
      contactNumber: formData.contactNumber,
      requirements: formData.requirements
    };

    onSubmitBooking(bookingDetails);
  };

  if (!celebrity) {
    return (
      <div className="booking-page">
        <div className="booking-message">
          <h2>No celebrity selected</h2>
          <p>Please select a celebrity before booking.</p>

          <button type="button" onClick={onBack}>
            Back to Explore
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page">

      {/* HEADER */}
      <header className="booking-header">
        <button
          type="button"
          className="booking-back-btn"
          onClick={onBack}
        >
          ← Back to Explore
        </button>

        <p>CELEBBRIDGE ✦</p>
      </header>

      {/* PAGE TITLE */}
      <div className="booking-title">
        <span>MAKE YOUR EVENT SPECIAL</span>
        <h1>Book Your Celebrity</h1>

        <p>
          Fill in your event details to request a celebrity booking.
        </p>
      </div>

      <div className="booking-layout">

        {/* SELECTED CELEBRITY */}
        <div className="selected-celebrity-card">
          <div className="booking-celebrity-image">
            {celebrity.image && (
              <img
                src={celebrity.image}
                alt={celebrity.name || "Selected celebrity"}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            )}

            <span>
              {celebrity.initial ||
                celebrity.name?.charAt(0) ||
                "C"}
            </span>
          </div>

          <div className="booking-celebrity-info">
            <span>YOUR SELECTED CELEBRITY</span>
            <h2>{celebrity.name}</h2>

            <p>
              {celebrity.category || "Celebrity"} | Telugu Entertainment
            </p>
          </div>
        </div>

        {/* BOOKING FORM */}
        <div className="booking-form-card">
          <h2>Event Details</h2>

          <p className="booking-form-subtitle">
            Provide the information below.
          </p>

          {availabilityLoading && (
            <p className="booking-availability-loading">
              Loading celebrity availability...
            </p>
          )}

          {!availabilityLoading && availabilityError && (
            <p className="booking-availability-error">
              {availabilityError}
            </p>
          )}

          {!availabilityLoading &&
            !availabilityError &&
            availableDates.length === 0 && (
              <p className="booking-availability-warning">
                This celebrity has not added any future availability yet.
                Please check again later.
              </p>
            )}

          <form onSubmit={handleSubmit}>
            <div className="booking-form-grid">

              {/* EVENT TYPE */}
              <div className="booking-field">
                <label>Event Type *</label>

                <select
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select event type</option>
                  <option value="Wedding">Wedding</option>
                  <option value="Birthday">Birthday Party</option>
                  <option value="Corporate">Corporate Event</option>
                  <option value="College">College Fest</option>
                  <option value="Concert">Concert</option>
                  <option value="Private">Private Party</option>
                  <option value="Shop Inauguration">Shop Inauguration</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* EVENT DATE WITH COMPACT POPUP */}
              <div className="booking-field calendar-field">
                <label>Available Event Date *</label>

                <div className="event-date-control">
                  <input
                    type="text"
                    className="event-date-display"
                    value={
                      formData.eventDate
                        ? formatDisplayDate(formData.eventDate)
                        : availabilityLoading
                          ? "Loading available dates..."
                          : "Select an available date"
                    }
                    placeholder="Select an available date"
                    readOnly
                    onClick={openCalendar}
                    aria-label="Selected event date"
                  />

                  <button
                    type="button"
                    className="calendar-toggle-btn"
                    onClick={openCalendar}
                    disabled={
                      availabilityLoading ||
                      availableDates.length === 0
                    }
                    aria-label="Open calendar"
                    title="Choose event date"
                  >
                    <span>📅</span>
                  </button>

                  {calendarOpen && (
                    <div className="compact-calendar-popup">

                      <div className="calendar-popup-header">
                        <button
                          type="button"
                          onClick={() => changeMonth(-1)}
                          aria-label="Previous month"
                        >
                          ‹
                        </button>

                        <span>{monthLabel}</span>

                        <button
                          type="button"
                          onClick={() => changeMonth(1)}
                          aria-label="Next month"
                        >
                          ›
                        </button>
                      </div>

                      <div className="calendar-weekdays">
                        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map(
                          (day) => (
                            <span key={day}>{day}</span>
                          )
                        )}
                      </div>

                      <div className="calendar-days-grid">
                        {calendarDays.map((day, index) => {
                          if (day === null) {
                            return (
                              <span
                                className="calendar-empty-day"
                                key={`empty-${index}`}
                              />
                            );
                          }

                          const dateObject = new Date(
                            calendarMonth.getFullYear(),
                            calendarMonth.getMonth(),
                            day
                          );

                          const dateKey = formatDateKey(dateObject);
                          const isAvailable =
                            availableDates.includes(dateKey);
                          const isSelected =
                            formData.eventDate === dateKey;

                          return (
                            <button
                              type="button"
                              key={dateKey}
                              className={`calendar-day ${
                                isAvailable ? "available-day" : "unavailable-day"
                              } ${isSelected ? "selected-day" : ""}`}
                              disabled={!isAvailable}
                              onClick={() => selectDate(dateKey)}
                              title={
                                isAvailable
                                  ? "Available"
                                  : "Not available"
                              }
                            >
                              {day}
                            </button>
                          );
                        })}
                      </div>

                      <div className="calendar-popup-footer">
                        <span className="calendar-legend-dot" />
                        <span>Available dates</span>

                        <button
                          type="button"
                          onClick={() => setCalendarOpen(false)}
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* EVENT TIME - TYPE OR SELECT */}
              <div className="booking-field">
                <label>Available Time Slot *</label>

                <input
                  type="text"
                  name="eventTime"
                  list="celebrity-available-times"
                  value={formData.eventTime}
                  onChange={handleChange}
                  placeholder={
                    !formData.eventDate
                      ? "Select a date first"
                      : "Select or type available time"
                  }
                  disabled={
                    !formData.eventDate || availableSlots.length === 0
                  }
                  autoComplete="off"
                  required
                />

                <datalist id="celebrity-available-times">
                  {availableSlots.map((slot) => (
                    <option key={slot} value={slot} />
                  ))}
                </datalist>
              </div>

              {/* EVENT LOCATION */}
              <div className="booking-field">
                <label>Event Location *</label>

                <input
                  type="text"
                  name="eventLocation"
                  placeholder="Enter city or venue"
                  value={formData.eventLocation}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* ESTIMATED BUDGET */}
              <div className="booking-field">
                <label>Estimated Budget *</label>

                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select your budget</option>
                  <option value="₹20,000 - ₹50,000">
                    ₹20,000 - ₹50,000
                  </option>
                  <option value="₹50,000 - ₹1 Lakh">
                    ₹50,000 - ₹1 Lakh
                  </option>
                  <option value="₹1 - ₹5 Lakhs">
                    ₹1 - ₹5 Lakhs
                  </option>
                  <option value="₹5 - ₹10 Lakhs">
                    ₹5 - ₹10 Lakhs
                  </option>
                  <option value="₹10 - ₹25 Lakhs">
                    ₹10 - ₹25 Lakhs
                  </option>
                  <option value="Above ₹25 Lakhs">
                    Above ₹25 Lakhs
                  </option>
                </select>
              </div>

              {/* CONTACT NUMBER */}
              <div className="booking-field">
                <label>Contact Number *</label>

                <input
                  type="tel"
                  name="contactNumber"
                  placeholder="Enter your 10-digit phone number"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  pattern="[0-9]{10}"
                  maxLength={10}
                  inputMode="numeric"
                  title="Enter exactly 10 digits"
                  required
                />
              </div>

              {/* ADDITIONAL REQUIREMENTS */}
              <div className="booking-field full-width">
                <label>Additional Requirements</label>

                <textarea
                  name="requirements"
                  placeholder="Tell us more about your event..."
                  value={formData.requirements}
                  onChange={handleChange}
                  rows="4"
                />
              </div>
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="submit-booking-btn"
              disabled={
                availabilityLoading ||
                !!availabilityError ||
                availableDates.length === 0
              }
            >
              Submit Booking Request →
            </button>

            <p className="booking-note">
              * Required fields. Your selected date and time must be
              available with the celebrity. Submitting a request does
              not guarantee booking confirmation.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default BookCelebrity;
