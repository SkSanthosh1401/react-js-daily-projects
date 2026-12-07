import { Link, NavLink, Outlet } from 'react-router-dom'

function AppLayout() {
  return (
    <>
      <header className="site-header">
        <Link className="brand" to="/"><span className="brand-mark">R</span>Rental Scout</Link>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" end>Browse</NavLink>
          <NavLink to="/saved">Saved</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
        <a className="header-cta" href="#listings">Explore homes</a>
      </header>
      <main><Outlet /></main>
      <footer className="site-footer"><span>© 2026 Rental Scout</span><span>Find a place that feels like yours.</span></footer>
    </>
  )
}

export default AppLayout
