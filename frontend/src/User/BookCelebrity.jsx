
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

  // Get today's date in YYYY-MM-DD format
  const getTodayDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  // =====================================
  // FETCH SELECTED CELEBRITY AVAILABILITY
  // =====================================

  useEffect(() => {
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
          `/api/celebrities/availability?celebrityId=${encodeURIComponent(celebrity.id)}`
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Unable to retrieve celebrity availability."
          );
        }

        setAvailability(result.availability || {});

      } catch (error) {
        setAvailabilityError(
          error.message || "Unable to load availability."
        );
      } finally {
        setAvailabilityLoading(false);
      }
    };

    fetchAvailability();

  }, [celebrity?.id]);

  // =====================================
  // GET AVAILABLE DATES
  // =====================================

  const availableDates = Object.keys(availability)
    .filter((date) => {
      return (
        date >= getTodayDate() &&
        Array.isArray(availability[date]) &&
        availability[date].length > 0
      );
    })
    .sort();

  // =====================================
  // GET SLOTS FOR SELECTED DATE
  // =====================================

  const availableSlots = formData.eventDate
    ? availability[formData.eventDate] || []
    : [];

  // =====================================
  // HANDLE FORM CHANGES
  // =====================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    // Allow only 10 digits in contact number
    if (name === "contactNumber") {
      const numbersOnly = value.replace(/\D/g, "").slice(0, 10);

      setFormData((previous) => ({
        ...previous,
        contactNumber: numbersOnly
      }));

      return;
    }

    // Reset selected time when date changes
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

  // =====================================
  // SUBMIT BOOKING REQUEST
  // =====================================

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!celebrity) {
      alert("Please select a celebrity before booking.");
      return;
    }

    if (!celebrity.id) {
      alert("Celebrity ID is missing. Please select the celebrity again.");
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
      alert("Please select an available time slot.");
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.contactNumber)) {
      alert("Please enter a valid 10-digit contact number.");
      return;
    }

    const selectedYear = formData.eventDate.split("-")[0];

    if (!/^\d{4}$/.test(selectedYear)) {
      alert("Please enter a valid event date with a four-digit year.");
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

  // =====================================
  // CHECK SELECTED CELEBRITY
  // =====================================

  if (!celebrity) {
    return (
      <div className="booking-page">
        <div className="booking-message">

          <h2>No celebrity selected</h2>

          <p>
            Please select a celebrity before booking.
          </p>

          <button type="button" onClick={onBack}>
            Back to Explore
          </button>

        </div>
      </div>
    );
  }

  // =====================================
  // MAIN JSX
  // =====================================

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

      {/* BOOKING TITLE */}
      <div className="booking-title">

        <span>MAKE YOUR EVENT SPECIAL</span>

        <h1>Book Your Celebrity</h1>

        <p>
          Fill in your event details to request a celebrity booking.
        </p>

      </div>

      <div className="booking-layout">

        {/* SELECTED CELEBRITY CARD */}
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

          {/* AVAILABILITY STATUS */}
          {availabilityLoading && (
            <p style={{ color: "#B58AFF", marginBottom: "15px" }}>
              Loading celebrity availability...
            </p>
          )}

          {!availabilityLoading && availabilityError && (
            <p style={{ color: "#ff7777", marginBottom: "15px" }}>
              {availabilityError}
            </p>
          )}

          {!availabilityLoading &&
            !availabilityError &&
            availableDates.length === 0 && (
              <p style={{ color: "#ffb86c", marginBottom: "15px" }}>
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

              {/* EVENT DATE */}
              <div className="booking-field">

                <label>Available Event Date *</label>

                <select
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleChange}
                  required
                  disabled={availabilityLoading || availableDates.length === 0}
                >

                  <option value="">
                    {availabilityLoading
                      ? "Loading dates..."
                      : "Select available date"}
                  </option>

                  {availableDates.map((date) => (
                    <option key={date} value={date}>
                      {new Date(`${date}T00:00:00`).toLocaleDateString(
                        "en-IN",
                        {
                          day: "2-digit",
                          month: "long",
                          year: "numeric"
                        }
                      )}
                    </option>
                  ))}

                </select>

              </div>

              {/* EVENT TIME */}
              <div className="booking-field">

                <label>Available Time Slot *</label>

                <select
                  name="eventTime"
                  value={formData.eventTime}
                  onChange={handleChange}
                  required
                  disabled={!formData.eventDate || availableSlots.length === 0}
                >

                  <option value="">
                    {!formData.eventDate
                      ? "Select a date first"
                      : "Select available time slot"}
                  </option>

                  {availableSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}

                </select>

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
