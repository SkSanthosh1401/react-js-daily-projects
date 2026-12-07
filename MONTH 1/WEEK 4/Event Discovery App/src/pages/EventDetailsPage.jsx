import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import events from '../data/events'

function EventDetailsPage({ savedEventIds, onToggleSaved }) {
  const { eventId } = useParams()
  const event = events.find((item) => item.id === eventId)
  const [formData, setFormData] = useState({ name: '', email: '', tickets: '1' })
  const [formError, setFormError] = useState('')
  const [registration, setRegistration] = useState(null)

  function handleInputChange(changeEvent) {
    const { name, value } = changeEvent.target
    setFormData((currentData) => ({ ...currentData, [name]: value }))
    setFormError('')
  }

  function handleRegistration(submitEvent) {
    submitEvent.preventDefault()

    if (!formData.name.trim() || !formData.email.trim()) {
      setFormError('Please enter your name and email address.')
      return
    }

    if (!formData.email.includes('@')) {
      setFormError('Please enter a valid email address.')
      return
    }

    setRegistration({ ...formData, reference: `GTH-${Date.now().toString().slice(-6)}` })
    setFormError('')
  }

  function resetRegistration() {
    setFormData({ name: '', email: '', tickets: '1' })
    setRegistration(null)
  }

  if (!event) {
    return (
      <section className="page-section">
        <p className="eyebrow">Event not found</p>
        <h1>This event is unavailable</h1>
        <p>It may have been removed or the address may be incorrect.</p>
        <Link className="primary-button" to="/events">Browse all events</Link>
      </section>
    )
  }

  const isSaved = savedEventIds.includes(event.id)

  return (
    <>
      <section className="detail-hero">
        <div className="detail-hero-inner">
          <Link className="back-link" to="/events">← Back to events</Link>
          <div className="detail-grid">
            <div className="detail-art" style={{ backgroundColor: event.accent }} aria-hidden="true">
              <span>{event.emoji}</span>
            </div>
            <div className="detail-copy">
              <span className="category-badge">{event.category}</span>
              <h1>{event.title}</h1>
              <p className="detail-description">{event.description}</p>
              <div className="detail-actions">
                <a className="primary-button" href="#event-information">View information</a>
                <button
                  className={`secondary-button ${isSaved ? 'is-saved' : ''}`}
                  type="button"
                  aria-pressed={isSaved}
                  onClick={() => onToggleSaved(event.id)}
                >
                  <span aria-hidden="true">{isSaved ? '♥' : '♡'}</span>
                  {isSaved ? 'Saved' : 'Save event'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="detail-info" id="event-information">
        <div className="info-card">
          <span aria-hidden="true">📅</span>
          <div><small>Date and time</small><strong>{event.date} at {event.time}</strong></div>
        </div>
        <div className="info-card">
          <span aria-hidden="true">📍</span>
          <div><small>Location</small><strong>{event.location}</strong></div>
        </div>
        <div className="info-card">
          <span aria-hidden="true">🎫</span>
          <div><small>Entry</small><strong>{event.price}</strong></div>
        </div>
      </section>

      <section className="registration-section" aria-labelledby="registration-heading">
        <div className="registration-intro">
          <p className="eyebrow">Reserve your place</p>
          <h2 id="registration-heading">Ready to join?</h2>
          <p>
            Complete this quick form to reserve your spot. This portfolio demo stores no personal data.
          </p>
        </div>

        {registration ? (
          <div className="confirmation-card" role="status">
            <div className="confirmation-icon" aria-hidden="true">✓</div>
            <p className="eyebrow">Registration confirmed</p>
            <h2>See you there, {registration.name}!</h2>
            <p>
              {registration.tickets} {registration.tickets === '1' ? 'ticket' : 'tickets'} reserved for{' '}
              <strong>{event.title}</strong>. A confirmation would be sent to {registration.email}.
            </p>
            <div className="confirmation-reference">
              <span>Reference</span>
              <strong>{registration.reference}</strong>
            </div>
            <button className="text-button" type="button" onClick={resetRegistration}>
              Make another registration
            </button>
          </div>
        ) : (
          <form className="registration-form" onSubmit={handleRegistration} noValidate>
            <label>
              Full name
              <input
                name="name"
                type="text"
                placeholder="Your full name"
                autoComplete="name"
                value={formData.name}
                onChange={handleInputChange}
              />
            </label>

            <label>
              Email address
              <input
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                value={formData.email}
                onChange={handleInputChange}
              />
            </label>

            <label>
              Number of tickets
              <select name="tickets" value={formData.tickets} onChange={handleInputChange}>
                <option value="1">1 ticket</option>
                <option value="2">2 tickets</option>
                <option value="3">3 tickets</option>
                <option value="4">4 tickets</option>
              </select>
            </label>

            {formError && <p className="form-error" role="alert">{formError}</p>}

            <button className="primary-button registration-submit" type="submit">
              Confirm registration
            </button>
          </form>
        )}
      </section>
    </>
  )
}

export default EventDetailsPage
