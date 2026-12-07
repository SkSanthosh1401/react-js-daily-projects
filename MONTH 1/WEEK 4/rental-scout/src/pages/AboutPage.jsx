import { Link } from 'react-router-dom'

function AboutPage() {
  return (
    <section className="about-page">
      <div className="about-hero">
        <div>
          <span className="eyebrow">About Rental Scout</span>
          <h1>Finding a rental should feel simple.</h1>
        </div>
        <p>Rental Scout is a frontend capstone that turns a busy rental search into a calm, focused experience. Browse local homes, compare useful details, save favourites, and send an inquiry through one responsive interface.</p>
      </div>

      <div className="about-values">
        <article><span>01</span><h2>Useful discovery</h2><p>Search and filters help renters reach relevant options without unnecessary steps.</p></article>
        <article><span>02</span><h2>Clear decisions</h2><p>Every property page keeps the important details, monthly rent, and amenities easy to compare.</p></article>
        <article><span>03</span><h2>Simple follow-up</h2><p>Saved homes and the inquiry flow make it easier to move from browsing to action.</p></article>
      </div>

      <div className="about-note">
        <div><span className="eyebrow">Frontend demonstration</span><h2>Built with React and local data</h2></div>
        <div><p>This project does not use authentication, payments, or a real property backend. Saved homes stay in the current browser using localStorage, and inquiries show a confirmation without sending data.</p><Link className="primary-link" to="/">Explore the rentals</Link></div>
      </div>
    </section>
  )
}

export default AboutPage
