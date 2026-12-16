
import './Landing.css';

function Landing({ onJoin, onViewProfile }) {

  const celebrities = [
    {
      name: 'Prabhas',
      category: 'Actor',
      emoji: '🎬',
      color: 'pink'
    },
    {
      name: 'Sid Sriram',
      category: 'Singer',
      emoji: '🎤',
      color: 'purple'
    },
    {
      name: 'Deepthi Sunaina',
      category: 'Creator',
      emoji: '✨',
      color: 'blue'
    }
  ];

  return (
    <div className="app">

      {/* Fixed Navigation Bar */}
      <nav className="navbar">
        <a href="#home" className="logo">
          Celeb<span>Bridge.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#celebrities">Explore</a>
          <a href="#about">About</a>
          <a href="#join">Join</a>
        </div>

        <div className="nav-actions">
          <button
            className="nav-button"
            onClick={onJoin}
          >
            Join Now ↗
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-glow"></div>

        <div className="hero-content">
          <div className="tagline">
            ✦ YOUR WORLD. YOUR STARS.
          </div>

          <h1>
            Your favourite stars.
            <br />
            <span>One connection away.</span>
          </h1>

          <p>
            Step closer to the people who inspire you.
            Discover celebrities, explore their world and
            create moments that feel personal.
          </p>

          <div className="hero-actions">
            <a href="#celebrities" className="primary-btn">
              Explore Celebrities ↗
            </a>

            <a href="#about" className="secondary-btn">
              Discover More
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <strong>Connect</strong>
              <small>With your stars</small>
            </div>

            <div>
              <strong>Discover</strong>
              <small>New favourites</small>
            </div>

            <div>
              <strong>Experience</strong>
              <small>Special moments</small>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="star-card">
            <div className="star-icon">✦</div>
            <div className="star-avatar">🌟</div>
            <p className="small-label">THE WORLD OF</p>
            <h2>People Who Inspire</h2>

            <p className="star-description">
              Discover. Connect. Celebrate.
            </p>

            <div className="online-label">
              <span></span> Your connection starts here
            </div>
          </div>

          <div className="floating-note note-one">
            💜 Discover your favourites
          </div>

          <div className="floating-note note-two">
            ✨ Make every moment count
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="intro" id="about">
        <p className="section-tag">WELCOME TO CELEBBRIDGE</p>

        <h2>
          More than a platform.
          <br />
          <span>A bridge to your stars.</span>
        </h2>

        <p>
          We bring fans and celebrities closer through
          meaningful digital experiences. Your favourite
          personalities are no longer just faces on a screen.
        </p>
      </section>

      {/* Celebrity Section */}
      <section className="celebrities" id="celebrities">
        <div className="section-heading">
          <div>
            <p className="section-tag">EXPLORE THE SPOTLIGHT</p>
            <h2>
              Discover your <span>favourites.</span>
            </h2>
          </div>

          <a href="#join">Explore all ↗</a>
        </div>

        <div className="celebrity-grid">
          {celebrities.map((person) => (
            <div
              className={`celebrity-card ${person.color}`}
              key={person.name}
            >
              <div className="person-avatar">
                {person.emoji}
              </div>

              <div className="person-info">
                <p>{person.category}</p>
                <h3>{person.name}</h3>

                <button
                  type="button"
                  className="view-profile-btn"
                  onClick={() => {
                    if (onViewProfile) {
                      onViewProfile(person);
                    }
                  }}
                >
                  View Profile ↗
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Join Section */}
      <section className="experience" id="join">
        <p className="section-tag">YOUR JOURNEY STARTS HERE</p>

        <h2>Ready to get closer to the stars?</h2>

        <p>
          Discover a new way to experience the world of celebrities.
        </p>

        <button
          className="primary-btn"
          onClick={onJoin}
        >
          Join CelebBridge ↗
        </button>
      </section>

      {/* Footer */}
      <footer>
        <a href="#home" className="logo">
          Celeb<span>Bridge.</span>
        </a>

        <p>
          Bringing fans and stars closer. © 2026 CelebBridge.
        </p>
      </footer>

    </div>
  );
}

export default Landing;
