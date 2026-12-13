
import React, { useMemo, useState } from "react";
import "./ReviewsRatings.css";

function ReviewsRatings({
  reviews = [],
  onBack,
  onNavigateBookings,
  onNavigateEarnings,
  onNavigateProfile,
  onNavigateSettings,
}) {
  const [selectedFilter, setSelectedFilter] = useState("All");

  // =================================
  // RATING CALCULATIONS
  // =================================

  const averageRating = reviews.length
    ? reviews.reduce(
        (total, review) =>
          total + Number(review.rating || 0),
        0
      ) / reviews.length
    : 0;

  const ratingCounts = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: reviews.filter(
      (review) => Number(review.rating) === rating
    ).length,
  }));

  const positiveReviews = reviews.filter(
    (review) => Number(review.rating) >= 4
  ).length;

  // =================================
  // REVIEW FILTER
  // =================================

  const filteredReviews = useMemo(() => {
    if (selectedFilter === "All") {
      return reviews;
    }

    return reviews.filter(
      (review) =>
        Number(review.rating) === Number(selectedFilter)
    );
  }, [reviews, selectedFilter]);

  // =================================
  // HELPER FUNCTIONS
  // =================================

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getPercentage = (count) => {
    return reviews.length
      ? (count / reviews.length) * 100
      : 0;
  };

  const renderStars = (rating) => {
    const value = Math.max(
      0,
      Math.min(5, Number(rating) || 0)
    );

    return (
      <span
        className="rr-stars"
        aria-label={`${value} out of 5 stars`}
      >
        {"★".repeat(Math.floor(value))}
        {"☆".repeat(5 - Math.floor(value))}
      </span>
    );
  };

  // =================================
  // SIDEBAR NAVIGATION
  // =================================

  return (
    <div className="rr-layout">

      {/* LEFT SIDEBAR */}
      <aside className="rr-sidebar">

        <div className="rr-logo">
          Celeb<span>Bridge</span>
        </div>

        <div className="rr-sidebar-title">
          Celebrity Menu
        </div>

        <nav className="rr-sidebar-nav">

          <button
            type="button"
            onClick={onBack}
          >
            <span>⌂</span>
            Dashboard
          </button>

          <button
            type="button"
            onClick={onNavigateProfile}
          >
            <span>♙</span>
            My Profile
          </button>

          <button
            type="button"
            onClick={onNavigateBookings}
          >
            <span>▤</span>
            My Bookings
          </button>

          <button
            type="button"
            onClick={onNavigateEarnings}
          >
            <span>₹</span>
            Earnings & Payments
          </button>

          {/* ACTIVE PAGE */}
          <button
            type="button"
            className="active"
            aria-current="page"
          >
            <span>★</span>
            Reviews & Ratings
          </button>

          {onNavigateSettings && (
            <button
              type="button"
              onClick={onNavigateSettings}
            >
              <span>⚙</span>
              Settings
            </button>
          )}

        </nav>

        {/* SIDEBAR BOTTOM */}
        <div className="rr-sidebar-bottom">

          <div className="rr-profile-menu">

            <div className="rr-avatar">
              C
            </div>

            <div className="rr-profile-info">
              <strong>Celebrity Account</strong>
              <span>Celebrity Portal</span>
            </div>

          </div>

        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="rr-main">

        {/* HEADER */}
        <header className="rr-header">

          <div>
            <p>CELEBRITY WORKSPACE</p>

            <h1>Reviews & Ratings</h1>

            <p>
              View your audience feedback and understand
              your performance.
            </p>
          </div>

          <button
            type="button"
            className="rr-back"
            onClick={onBack}
          >
            ← Back to Dashboard
          </button>

        </header>

        {/* RATING SUMMARY */}
        <section className="rr-summary">

          <div className="rr-summary-card rr-average-card">

            <span className="rr-card-icon">
              ⭐
            </span>

            <h3>Average Rating</h3>

            <div className="rr-average-number">
              {averageRating.toFixed(1)}
              <span>/ 5</span>
            </div>

            {renderStars(averageRating)}

            <p>
              Based on {reviews.length} reviews
            </p>

          </div>

          <div className="rr-summary-card">

            <span className="rr-card-icon">
              💬
            </span>

            <h3>Total Reviews</h3>

            <h2>{reviews.length}</h2>

            <p>Customer feedback received</p>

          </div>

          <div className="rr-summary-card">

            <span className="rr-card-icon">
              🌟
            </span>

            <h3>Five Star Reviews</h3>

            <h2>{ratingCounts[0].count}</h2>

            <p>Excellent customer experiences</p>

          </div>

          <div className="rr-summary-card">

            <span className="rr-card-icon">
              👍
            </span>

            <h3>Positive Reviews</h3>

            <h2>{positiveReviews}</h2>

            <p>Four and five star reviews</p>

          </div>

        </section>

        {/* RATING BREAKDOWN */}
        <section className="rr-breakdown-section">

          <div className="rr-section-heading">

            <div>
              <h2>Rating Breakdown</h2>

              <p>
                Understand how customers rate your performances.
              </p>
            </div>

          </div>

          <div className="rr-breakdown-card">

            {ratingCounts.map((item) => (

              <div
                className="rr-rating-row"
                key={item.rating}
              >

                <div className="rr-rating-label">
                  {item.rating}
                  <span>★</span>
                </div>

                <div className="rr-progress-track">

                  <div
                    className="rr-progress-fill"
                    style={{
                      width: `${getPercentage(item.count)}%`,
                    }}
                  />

                </div>

                <div className="rr-rating-count">
                  {item.count}
                </div>

              </div>

            ))}

          </div>

        </section>

        {/* CUSTOMER REVIEWS */}
        <section className="rr-reviews-section">

          <div className="rr-section-heading">

            <div>
              <h2>Customer Reviews</h2>

              <p>
                Read what customers say about your events.
              </p>
            </div>

            <span className="rr-review-total">
              {filteredReviews.length} Reviews
            </span>

          </div>

          {/* FILTERS */}
          <div className="rr-filters">

            {["All", 5, 4, 3, 2, 1].map((filter) => (

              <button
                type="button"
                key={filter}
                className={
                  selectedFilter === filter ? "active" : ""
                }
                onClick={() => setSelectedFilter(filter)}
              >
                {filter === "All"
                  ? "All Reviews"
                  : `${filter} ★`}
              </button>

            ))}

          </div>

          {/* REVIEW LIST */}
          <div className="rr-review-list">

            {filteredReviews.length > 0 ? (

              filteredReviews.map((review, index) => (

                <article
                  className="rr-review-card"
                  key={review.id || index}
                >

                  <div className="rr-review-top">

                    <div className="rr-review-user">

                      <div className="rr-review-avatar">
                        {(
                          review.customerName ||
                          review.userName ||
                          "C"
                        )
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <div>

                        <h3>
                          {review.customerName ||
                            review.userName ||
                            "Customer"}
                        </h3>

                        <span>
                          {formatDate(
                            review.date ||
                            review.createdAt ||
                            review.reviewDate
                          )}
                        </span>

                      </div>

                    </div>

                    <div className="rr-review-rating">

                      {renderStars(review.rating)}

                      <strong>
                        {Number(
                          review.rating || 0
                        ).toFixed(1)}
                      </strong>

                    </div>

                  </div>

                  <p className="rr-review-comment">
                    {review.comment ||
                      review.review ||
                      review.feedback ||
                      "No written feedback provided."}
                  </p>

                  <div className="rr-review-footer">

                    <span>
                      Event:{" "}
                      {review.eventType ||
                        review.event ||
                        "Celebrity Booking"}
                    </span>

                    <span className="rr-verified">
                      ✓ Customer Review
                    </span>

                  </div>

                </article>

              ))

            ) : (

              <div className="rr-empty">

                <div>⭐</div>

                <h3>No Reviews Found</h3>

                <p>
                  {reviews.length === 0
                    ? "Customer reviews will appear here when customers submit feedback."
                    : "There are no reviews for this rating filter."}
                </p>

              </div>

            )}

          </div>

        </section>

        {/* INFORMATION */}
        <div className="rr-info">

          <h3>💡 About Your Reviews</h3>

          <p>
            Customer reviews and ratings help you understand
            audience satisfaction. Your average rating is
            calculated from the reviews currently available
            in your account.
          </p>

        </div>

        {/* FOOTER */}
        <footer className="rr-footer">
          © 2026 CelebBridge. All rights reserved.
        </footer>

      </main>

    </div>
  );
}

export default ReviewsRatings;
