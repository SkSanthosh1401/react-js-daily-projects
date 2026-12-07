import { Link } from 'react-router-dom'

function EventCard({ event, isSaved, onToggleSaved }) {
  return (
    <article className="event-card">
      <div className="event-art" style={{ backgroundColor: event.accent }} aria-hidden="true">
        <span>{event.emoji}</span>
      </div>

      <div className="event-card-body">
        <div className="event-card-topline">
          <span className="category-badge">{event.category}</span>
          <button
            className={`save-button ${isSaved ? 'is-saved' : ''}`}
            type="button"
            aria-label={`${isSaved ? 'Remove' : 'Save'} ${event.title}`}
            aria-pressed={isSaved}
            onClick={() => onToggleSaved(event.id)}
          >
            <span aria-hidden="true">{isSaved ? '♥' : '♡'}</span>
          </button>
        </div>
        <h2>{event.title}</h2>
        <p className="event-meta">{event.date} · {event.time}</p>
        <div className="event-card-footer">
          <p className="event-location">{event.location}</p>
          <span className="event-price">{event.price}</span>
        </div>
        <Link className="card-link" to={`/events/${event.id}`} aria-label={`View details for ${event.title}`}>
          View details <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  )
}

export default EventCard
