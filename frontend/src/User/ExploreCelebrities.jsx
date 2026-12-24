
import React, { useEffect, useState } from "react";
import "./ExploreCelebrities.css";

function ExploreCelebrities({ onNavigate, onLogout, onBack }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [celebrities, setCelebrities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================
  // FETCH CELEBRITIES FROM SUPABASE
  // =====================================

  useEffect(() => {
    const fetchCelebrities = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/celebrities");

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Unable to load celebrities."
          );
        }

        const formattedCelebrities = (result.celebrities || []).map(
          (celebrity) => ({
            id: celebrity.id,
            name: celebrity.name,
            category: celebrity.category,
            image: celebrity.image_url,
            initial: celebrity.name?.charAt(0).toUpperCase() || "C"
          })
        );

        setCelebrities(formattedCelebrities);

      } catch (error) {
        console.error("Error fetching celebrities:", error);
        setError(
          error.message || "Unable to connect to the server."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCelebrities();
  }, []);

  // =====================================
  // CELEBRITY CATEGORIES
  // =====================================

  const categories = [
    "All",
    "Actor",
    "Actress",
    "Singer",
    "Dancer",
    "Influencer"
  ];

  // =====================================
  // SEARCH AND CATEGORY FILTER
  // =====================================

  const filteredCelebrities = celebrities.filter((celebrity) => {
    const matchesSearch = celebrity.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      celebrity.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // =====================================
  // HANDLE IMAGE ERROR
  // =====================================

  const handleImageError = (event) => {
    event.currentTarget.style.display = "none";
  };

  // =====================================
  // MAIN JSX
  // =====================================

  return (
    <div className="explore-page">

      {/* HEADER */}
      <header className="explore-header">

        <div className="explore-header-content">

          <p className="explore-eyebrow">
            DISCOVER YOUR FAVORITE STARS
          </p>

          <h1>
            Explore Celebrities <span className="header-star">✦</span>
          </h1>

          <p className="explore-subtitle">
            Find the perfect personality for your special occasion.
          </p>

        </div>

        {/* HEADER ACTION BUTTONS */}
        <div className="explore-header-actions">

          <button
            className="explore-back-btn"
            onClick={onBack}
            type="button"
          >
            ← Back to Dashboard
          </button>

          <button
            className="explore-logout-btn"
            onClick={onLogout}
            type="button"
          >
            Logout
          </button>

        </div>

      </header>

      {/* SEARCH */}
      <div className="explore-search-container">

        <span className="search-icon">🔍</span>

        <input
          type="text"
          className="explore-search-input"
          placeholder="Search celebrities by name..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

      </div>

      {/* CATEGORY FILTERS */}
      <div className="explore-filter-container">

        {categories.map((category) => (
          <button
            key={category}
            className={`explore-filter-btn ${
              selectedCategory === category ? "active" : ""
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}

      </div>

      {/* CELEBRITY SECTION */}
      <section className="telugu-celebrity-section">

        <div className="celebrity-section-heading">

          <h2>
            Telugu Celebrities <span>⭐</span>
          </h2>

          <p>
            Discover popular personalities from Telugu entertainment.
          </p>

          <p className="celebrity-count">
            {loading
              ? "Loading celebrities..."
              : `${filteredCelebrities.length} profiles found`}
          </p>

        </div>

        {/* LOADING MESSAGE */}
        {loading && (
          <div className="explore-no-results">
            <h3>Loading celebrities...</h3>
            <p>Please wait while we retrieve celebrity profiles.</p>
          </div>
        )}

        {/* ERROR MESSAGE */}
        {!loading && error && (
          <div className="explore-no-results">
            <h3>Unable to load celebrities</h3>
            <p>{error}</p>
            <p>Please check whether your backend server is running.</p>
          </div>
        )}

        {/* CELEBRITY CARDS */}
        {!loading && !error && (
          <div className="explore-celebrity-grid">

            {filteredCelebrities.length > 0 ? (

              filteredCelebrities.map((celebrity) => (

                <div
                  className="explore-celebrity-card"
                  key={celebrity.id}
                >

                  <div className="celebrity-image">

                    <div className="celebrity-image-fallback">
                      {celebrity.initial}
                    </div>

                    {celebrity.image && (
                      <img
                        src={celebrity.image}
                        alt={celebrity.name}
                        onError={handleImageError}
                      />
                    )}

                    <span className="celebrity-category">
                      {celebrity.category}
                    </span>

                  </div>

                  <div className="celebrity-card-details">

                    <h3>{celebrity.name}</h3>

                    <p className="celebrity-card-category">
                      Telugu {celebrity.category}
                    </p>

                    <div className="celebrity-card-actions">

                      <button
                        className="view-profile-btn"
                        onClick={() =>
                          onNavigate?.("celebrity-profile", celebrity)
                        }
                      >
                        View Profile
                      </button>

                      <button
                        className="book-now-btn"
                        onClick={() =>
                          onNavigate?.("book-celebrity", celebrity)
                        }
                      >
                        Book Now
                      </button>

                    </div>

                  </div>

                </div>

              ))

            ) : (

              <div className="explore-no-results">

                <span>🌌</span>

                <h3>No celebrities found</h3>

                <p>
                  Try searching with another name or category.
                </p>

              </div>

            )}

          </div>
        )}

      </section>

    </div>
  );
}

export default ExploreCelebrities;
