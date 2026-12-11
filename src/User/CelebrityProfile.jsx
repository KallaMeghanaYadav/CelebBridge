
import React from "react";
import "./CelebrityProfile.css";

function CelebrityProfile({ celebrity, onBack, onBook }) {

  // Default profile if no celebrity is selected
  const profile = celebrity || {
    id: 1,
    name: "Allu Arjun",
    category: "Telugu Actor",
    location: "Hyderabad, India",
    price: "Contact for pricing",
    rating: "Not listed",
    experience: "Film Actor",
    availability: "Contact for availability",
    image: "https://placehold.co/600x750?text=Allu+Arjun",
    bio: "Allu Arjun is a celebrated Telugu film actor known for his versatile performances, exceptional dancing skills and distinctive screen presence. He has earned recognition for his contribution to Indian cinema."
  };

  return (
    <div className="profile-page">

      {/* Navigation Bar */}
      <nav className="profile-navbar">

        <h2>🎬 CelebBridge</h2>

        <button
          className="profile-back-btn"
          onClick={onBack}
        >
          ← Back
        </button>

      </nav>

      {/* Profile Content */}
      <div className="profile-container">

        {/* Left Side - Celebrity Image */}
        <div className="profile-image-section">

          <img
            src={profile.image}
            alt={profile.name}
            className="profile-image"
            onError={(e) => {
              e.currentTarget.src =
                "https://placehold.co/600x750?text=Photo+Unavailable";
            }}
          />

          <div className="profile-availability">
            <span className="availability-dot"></span>
            {profile.availability || "Contact for availability"}
          </div>

        </div>

        {/* Right Side - Celebrity Details */}
        <div className="profile-details">

          <span className="profile-category">
            {profile.category || "Celebrity"}
          </span>

          <h1>{profile.name}</h1>

          <p className="profile-location">
            📍 {profile.location || "Location not listed"}
          </p>

          <div className="profile-rating">
            ⭐ {profile.rating || "Not listed"}
          </div>

          {/* Information Cards */}
          <div className="profile-info">

            <div className="profile-info-card">
              <span className="info-icon">🎭</span>
              <h3>{profile.experience || "Not listed"}</h3>
              <p>Profession</p>
            </div>

            <div className="profile-info-card">
              <span className="info-icon">💰</span>
              <h3>{profile.price || "Contact for pricing"}</h3>
              <p>Booking Price</p>
            </div>

          </div>

          {/* Biography */}
          <div className="profile-about">

            <h2>About Celebrity</h2>

            <p>
              {profile.bio ||
                `${profile.name} is a talented celebrity. Contact CelebBridge for booking information and availability.`}
            </p>

          </div>

          {/* Booking Button */}
          <button
            className="profile-book-btn"
            onClick={() => onBook && onBook(profile)}
          >
            Book Now →
          </button>

          <p className="profile-note">
            Connect with your favourite celebrity through CelebBridge.
          </p>

        </div>

      </div>

      {/* Footer */}
      <footer className="profile-footer">
        © 2026 CelebBridge. All Rights Reserved.
      </footer>

    </div>
  );
}

export default CelebrityProfile;
