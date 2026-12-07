import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="page-message">
      <span className="eyebrow">404 · Page not found</span>
      <h1>Looks like this address moved.</h1>
      <p>The page you requested does not exist. Return to the browse page to continue your search.</p>
      <Link className="primary-link" to="/">Browse rental homes</Link>
    </section>
  )
}

export default NotFoundPage
