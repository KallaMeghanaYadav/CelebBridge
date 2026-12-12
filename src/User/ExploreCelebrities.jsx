
import React, { useState } from "react";
import "./ExploreCelebrities.css";

function ExploreCelebrities({ onNavigate, onLogout, onBack }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const celebrities = [
    // ACTORS
    {
      id: 1,
      name: "Prabhas",
      category: "Actor",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Prabhas_by_Gage_Skidmore.jpg",
      initial: "P"
    },
    {
      id: 2,
      name: "Allu Arjun",
      category: "Actor",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/AA_New_(cropped).jpg",
      initial: "A"
    },
    {
      id: 3,
      name: "Ram Charan",
      category: "Actor",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ram_Charan_2024_(cropped).jpg",
      initial: "R"
    },
    {
      id: 4,
      name: "Jr NTR",
      category: "Actor",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/NTR_Jr._(2026).jpg",
      initial: "N"
    },

    // ACTRESSES
    {
      id: 5,
      name: "Samantha Ruth Prabhu",
      category: "Actress",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Samantha_2025.png",
      initial: "S"
    },
    {
      id: 6,
      name: "Sai Pallavi",
      category: "Actress",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sai_Pallavi.jpg",
      initial: "S"
    },

    // SINGERS
    {
      id: 7,
      name: "Sid Sriram",
      category: "Singer",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sid_Sriram.jpg",
      initial: "S"
    },
    {
      id: 8,
      name: "Mangli",
      category: "Singer",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mangli_Singer.jpg",
      initial: "M"
    },
    {
      id: 9,
      name: "Anurag Kulkarni",
      category: "Singer",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Anurag_Kulkarni_at_Idea_Super_Singer_Season_8.jpg",
      initial: "A"
    },

    // DANCERS
    {
      id: 10,
      name: "Aata Sandeep",
      category: "Dancer",
      image: "https://www.gethucinema.com/gcthumb/1717125081_AataSandeep-32.jpg",
      initial: "A"
    },
    {
      id: 11,
      name: "Sekhar Master",
      category: "Dancer",
      image: "https://www.cinejosh.com/telugu/newsimg/sekhar-master-interview_b_0405220917.jpg",
      initial: "S"
    },

    // INFLUENCERS
    {
      id: 12,
      name: "Deepthi Sunaina",
      category: "Influencer",
      image: "https://images.filmibeat.com/ph-big/2022/12/deepthi-sunaina-latest-stunning-pics-viral_166997397410.jpg",
      initial: "D"
    },
    {
      id: 13,
      name: "Shanmukh Jaswanth",
      category: "Influencer",
      image: "https://i.pinimg.com/736x/1b/20/bd/1b20bd9db162cae72e68dd0e165fe982.jpg",
      initial: "S"
    }
  ];

  const categories = [
    "All",
    "Actor",
    "Actress",
    "Singer",
    "Dancer",
    "Influencer"
  ];

  const filteredCelebrities = celebrities.filter((celebrity) => {
    const matchesSearch = celebrity.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      celebrity.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleImageError = (event) => {
    event.currentTarget.style.display = "none";
  };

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
            {filteredCelebrities.length} profiles found
          </p>
        </div>

        {/* CELEBRITY CARDS */}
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

                  <img
                    src={celebrity.image}
                    alt={celebrity.name}
                    onError={handleImageError}
                  />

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
              <p>Try searching with another name or category.</p>
            </div>
          )}

        </div>

      </section>

    </div>
  );
}

export default ExploreCelebrities;
