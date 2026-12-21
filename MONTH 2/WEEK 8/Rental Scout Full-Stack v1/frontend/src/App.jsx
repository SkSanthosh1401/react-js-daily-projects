import { useEffect, useState } from "react";
import { Link, Navigate, Route, Routes } from "react-router-dom";
import ListingsPage from "./pages/ListingsPage";
import ListingDetailsPage from "./pages/ListingDetailsPage";
import SignupPage from "./pages/SignupPage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";

const CURRENT_USER_URL = "http://localhost:5000/api/auth/me";
const LOGOUT_URL = "http://localhost:5000/api/auth/logout";

function App() {
  const [user, setUser] = useState(null);
  const [isCheckingUser, setIsCheckingUser] = useState(true);
  const [navigationError, setNavigationError] = useState("");

  useEffect(() => {
    async function checkCurrentUser() {
      try {
        const response = await fetch(CURRENT_USER_URL, {
          credentials: "include",
        });

        if (response.status === 401) {
          setUser(null);
          return;
        }

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to check login status");
        }

        setUser(data.user);
      } catch (requestError) {
        setNavigationError(requestError.message);
      } finally {
        setIsCheckingUser(false);
      }
    }

    checkCurrentUser();
  }, []);

  async function handleLogout() {
    try {
      setNavigationError("");

      const response = await fetch(LOGOUT_URL, {
        method: "POST",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to log out");
      }

      setUser(null);
    } catch (requestError) {
      setNavigationError(requestError.message);
    }
  }

  return (
    <>
      <header>
        <nav>
          <Link to="/">Rental Scout</Link>{" "}
          {isCheckingUser && <span>Checking session...</span>}
          {!isCheckingUser && !user && (
            <>
              <Link to="/signup">Sign up</Link> <Link to="/login">Log in</Link>
            </>
          )}
          {!isCheckingUser && user && (
            <>
              <Link to="/dashboard">My dashboard</Link>{" "}
              <span>Welcome, {user.name}</span>{" "}
              <button type="button" onClick={handleLogout}>
                Log out
              </button>
            </>
          )}
        </nav>

        {navigationError && <p>{navigationError}</p>}
      </header>

      <Routes>
        <Route path="/" element={<ListingsPage />} />
        <Route
          path="/listings/:id"
          element={<ListingDetailsPage user={user} />}
        />{" "}
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage onLogin={setUser} />} />
        <Route
          path="/dashboard"
          element={
            isCheckingUser ? (
              <main>
                <p>Checking session...</p>
              </main>
            ) : user ? (
              <DashboardPage />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="*"
          element={
            <main>
              <h1>Page not found</h1>
              <Link to="/">Return to listings</Link>
            </main>
          }
        />
      </Routes>
    </>
  );
}

export default App;
