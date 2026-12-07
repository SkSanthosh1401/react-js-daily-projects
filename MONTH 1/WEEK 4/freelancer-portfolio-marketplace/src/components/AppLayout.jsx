import { NavLink, Outlet } from "react-router-dom";

function AppLayout() {
  return (
    <div>
      <header className="navbar">
        <h1>TalentHub</h1>

        <nav>
          <NavLink to="/">Browse</NavLink>
          <NavLink to="/saved">Saved</NavLink>
        </nav>
      </header>

      <main className="page-container">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
