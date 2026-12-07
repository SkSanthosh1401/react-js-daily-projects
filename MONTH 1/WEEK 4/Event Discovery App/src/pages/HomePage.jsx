import { Link } from 'react-router-dom'
import EventCard from '../components/EventCard'
import events from '../data/events'

const categoryIcons = {
  'Art & Design': '🎨',
  Music: '🎵',
  Technology: '💡',
  Food: '🍴',
  Business: '💼',
  Community: '🤝',
  Wellness: '🌿',
  Entertainment: '🎭',
}

function HomePage({ savedEventIds, onToggleSaved }) {
  const featuredEvents = events.slice(0, 3)

  return (
    <>
      <section className="hero-section">
        <div className="hero-content">
          <p className="eyebrow">Discover what is happening near you</p>
          <h1>Good plans start with a great event.</h1>
          <p className="hero-copy">
            Explore hand-picked music, technology, art, food, and community events - all in one place.
          </p>
          <div className="hero-actions">
            <Link className="primary-button" to="/events">Explore events</Link>
            <Link className="hero-text-link" to="/saved">View saved events <span aria-hidden="true">→</span></Link>
          </div>
          <dl className="hero-stats" aria-label="Gatherly event statistics">
            <div><dt>{events.length}+</dt><dd>Curated events</dd></div>
            <div><dt>8</dt><dd>Categories</dd></div>
            <div><dt>6</dt><dd>Cities</dd></div>
          </dl>
        </div>
      </section>

      <section className="home-section" aria-labelledby="categories-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Something for everyone</p>
            <h2 id="categories-heading">Browse by interest</h2>
          </div>
          <Link to="/events">See all events <span aria-hidden="true">→</span></Link>
        </div>
        <div className="category-grid">
          {Object.entries(categoryIcons).map(([category, icon]) => (
            <Link className="category-tile" to="/events" key={category}>
              <span aria-hidden="true">{icon}</span>
              <strong>{category}</strong>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-section featured-section" aria-labelledby="featured-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Popular right now</p>
            <h2 id="featured-heading">Featured events</h2>
          </div>
          <Link to="/events">Explore everything <span aria-hidden="true">→</span></Link>
        </div>
        <div className="event-grid">
          {featuredEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              isSaved={savedEventIds.includes(event.id)}
              onToggleSaved={onToggleSaved}
            />
          ))}
        </div>
      </section>

      <section className="home-cta">
        <div>
          <p className="eyebrow">Your next story starts here</p>
          <h2>Make this weekend memorable.</h2>
          <p>Find an experience, save your favourites, and reserve your place in minutes.</p>
          <Link className="primary-button" to="/events">Find an event</Link>
        </div>
      </section>
    </>
  )
}

export default HomePage
