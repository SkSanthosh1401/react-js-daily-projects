import { useState } from 'react'
import EventCard from '../components/EventCard'
import events from '../data/events'

const categories = ['All', ...new Set(events.map((event) => event.category))]

function BrowsePage({ savedEventIds, onToggleSaved }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const normalizedSearch = searchTerm.trim().toLowerCase()
  const filteredEvents = events.filter((event) => {
    const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory
    const matchesSearch =
      event.title.toLowerCase().includes(normalizedSearch) ||
      event.location.toLowerCase().includes(normalizedSearch)

    return matchesCategory && matchesSearch
  })

  function resetFilters() {
    setSearchTerm('')
    setSelectedCategory('All')
  }

  return (
    <>
      <section className="browse-heading">
        <div>
          <p className="eyebrow">Explore</p>
          <h1>Find your next event</h1>
          <p>Search inspiring experiences and make your free time count.</p>
        </div>
      </section>

      <section className="events-section" aria-labelledby="event-results-heading">
        <div className="filter-bar">
          <label className="search-field">
            <span className="sr-only">Search events by name or location</span>
            <span aria-hidden="true">🔎</span>
            <input
              type="search"
              placeholder="Search events or locations"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </label>

          <label className="category-field">
            <span className="sr-only">Filter by category</span>
            <select
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
            >
              {categories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="results-heading">
          <h2 id="event-results-heading">
            {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'} found
          </h2>
          {(searchTerm || selectedCategory !== 'All') && (
            <button className="text-button" type="button" onClick={resetFilters}>Reset filters</button>
          )}
        </div>

        {filteredEvents.length > 0 ? (
          <div className="event-grid">
            {filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                isSaved={savedEventIds.includes(event.id)}
                onToggleSaved={onToggleSaved}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span aria-hidden="true">🗓️</span>
            <h2>No matching events</h2>
            <p>Try a different search or category.</p>
            <button className="primary-button button-reset" type="button" onClick={resetFilters}>
              Show all events
            </button>
          </div>
        )}
      </section>
    </>
  )
}

export default BrowsePage
