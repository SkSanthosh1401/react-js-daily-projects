import { Link } from 'react-router-dom'
import EventCard from '../components/EventCard'
import events from '../data/events'

function SavedPage({ savedEventIds, onToggleSaved }) {
  const savedEvents = events.filter((event) => savedEventIds.includes(event.id))

  return (
    <section className="page-section">
      <p className="eyebrow">Your collection</p>
      <h1>Saved events</h1>
      <p>Keep the experiences you love in one place and return to them anytime.</p>

      {savedEvents.length > 0 ? (
        <div className="saved-events-wrap">
          <div className="results-heading">
            <h2>{savedEvents.length} saved {savedEvents.length === 1 ? 'event' : 'events'}</h2>
          </div>
          <div className="event-grid">
            {savedEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                isSaved
                onToggleSaved={onToggleSaved}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="empty-state saved-empty-state">
          <span aria-hidden="true">💜</span>
          <h2>No saved events yet</h2>
          <p>Explore events and use the heart button to build your list.</p>
          <Link className="primary-button" to="/events">Explore events</Link>
        </div>
      )}
    </section>
  )
}

export default SavedPage
