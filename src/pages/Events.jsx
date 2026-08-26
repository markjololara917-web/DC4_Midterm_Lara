import { Link } from "react-router-dom";
import events from "../data/events";

function Events() {
  return (
    <section className="events-page">
      <div className="page-title">
        <span className="section-label">EXPLORE</span>

        <h1>Upcoming Events</h1>

        <p>
          Find something interesting and reserve your spot.
        </p>
      </div>

      <div className="event-grid">
        {events.map((event) => (
          <article className="event-card" key={event.id}>
            <div className="event-card-top">
              <div className="event-icon">🎉</div>

              <span className="event-date">
                {event.date}
              </span>
            </div>

            <h2>{event.title}</h2>

            <p className="event-location">
              📍 {event.location}
            </p>

            <p className="event-description">
              {event.description}
            </p>

            <Link
              to={`/events/${event.id}`}
              className="event-link"
            >
              View Details
              <span>→</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Events;