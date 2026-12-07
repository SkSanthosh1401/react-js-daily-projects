import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import listings from '../data/listings'

const initialForm = { name: '', email: '', phone: '', moveIn: '', message: '' }

function InquiryPage() {
  const { rentalId } = useParams()
  const rental = listings.find((listing) => listing.id === Number(rentalId))
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  if (!rental) {
    return (
      <section className="page-message">
        <span className="eyebrow">Rental unavailable</span>
        <h1>We cannot send this inquiry.</h1>
        <Link className="primary-link" to="/">Browse available homes</Link>
      </section>
    )
  }

  function updateField(event) {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.moveIn) {
      setError('Please complete your name, email, and move-in date.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section className="confirmation-card">
        <span className="confirmation-icon">✓</span>
        <span className="eyebrow">Inquiry sent</span>
        <h1>Thanks, {form.name}!</h1>
        <p>Your interest in <strong>{rental.title}</strong> has been recorded. This is a frontend demo, so no message was sent to a real property owner.</p>
        <div className="confirmation-actions">
          <Link className="primary-link" to={`/rentals/${rental.id}`}>Return to property</Link>
          <Link className="text-link" to="/">Browse more homes</Link>
        </div>
      </section>
    )
  }

  return (
    <section className="inquiry-page">
      <Link className="back-link" to={`/rentals/${rental.id}`}>← Back to property</Link>
      <div className="inquiry-layout">
        <aside className="inquiry-property">
          <img src={rental.image} alt={rental.title} />
          <div>
            <span className="eyebrow">You are asking about</span>
            <h1>{rental.title}</h1>
            <p>{rental.location}</p>
            <strong>₹{rental.price.toLocaleString('en-IN')} per month</strong>
          </div>
        </aside>

        <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
          <div>
            <span className="eyebrow">Request a viewing</span>
            <h2>Tell us about yourself</h2>
            <p>Complete the form and we will record your interest.</p>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <label>Full name *<input name="name" value={form.name} onChange={updateField} placeholder="Your full name" /></label>
          <div className="form-row">
            <label>Email address *<input type="email" name="email" value={form.email} onChange={updateField} placeholder="you@example.com" /></label>
            <label>Phone number<input type="tel" name="phone" value={form.phone} onChange={updateField} placeholder="98765 43210" /></label>
          </div>
          <label>Preferred move-in date *<input type="date" name="moveIn" value={form.moveIn} onChange={updateField} /></label>
          <label>Message<textarea name="message" value={form.message} onChange={updateField} rows="4" placeholder="Ask a question or share your preferred viewing time." /></label>
          <button className="submit-inquiry" type="submit">Send inquiry</button>
        </form>
      </div>
    </section>
  )
}

export default InquiryPage
