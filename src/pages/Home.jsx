import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-label">EVENTHUB</span>

        <h1>
          Discover events.
          <br />
          <span>Make connections.</span>
        </h1>

        <p>
          Discover exciting events, connect with other students,
          and reserve your spot in just a few clicks.
        </p>

        <div className="hero-actions">
          <Link to="/events" className="button primary-button">
            Explore Events
          </Link>

          <Link to="/register" className="button secondary-button">
            Register Now
          </Link>
        </div>
      </div>

      <div className="hero-decoration">
        <div className="decoration-card card-one">
          🎨
          <span>Creative Events</span>
        </div>

        <div className="decoration-card card-two">
          🎤
          <span>Live Activities</span>
        </div>

        <div className="decoration-card card-three">
          🎉
          <span>Campus Events</span>
        </div>
      </div>
    </section>
  );
}

export default Home;