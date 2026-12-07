import { NavLink, Outlet } from "react-router-dom";

function Layout({ savedCount }) {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="nav-wrap">
          <NavLink className="brand" to="/" aria-label="Gatherly home">
            Gather<span>ly</span>
          </NavLink>

          <nav className="main-nav" aria-label="Main navigation">
            <NavLink to="/events">Explore</NavLink>
            <NavLink to="/saved">
              Saved
              {savedCount > 0 && (
                <span
                  className="saved-count"
                  aria-label={`${savedCount} saved events`}
                >
                  {savedCount}
                </span>
              )}
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="page-content">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div>
          <NavLink className="brand footer-brand" to="/">
            Gather<span>ly</span>
          </NavLink>
          <small>
            Made for curious people who want to find their next experience.
          </small>
          <span className="footer-note"></span>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
