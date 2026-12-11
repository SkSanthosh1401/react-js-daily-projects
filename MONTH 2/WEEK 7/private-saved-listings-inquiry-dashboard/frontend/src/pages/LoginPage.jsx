import { useState } from "react";
import { useNavigate } from "react-router-dom";
import loginVisual from "../assets/listings/modern-city-apartment.jpg";

function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Login failed");
        return;
      }

      onLogin(data.user);
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      setError("Could not connect to the server");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      <div className="login-shell">
        <section className="login-visual" aria-label="Featured Chennai home">
          <img src={loginVisual} alt="Sunlit modern apartment in Chennai" />
          <div className="login-visual-overlay" />
          <div className="login-brand">
            <span className="brand-mark">PL</span>
            <span>Private Listings</span>
          </div>
          <div className="login-story">
            <span className="eyebrow eyebrow-light">A space that feels yours</span>
            <h2>Save the homes you love. Keep every conversation private.</h2>
            <p>
              One calm workspace for shortlisting properties and managing your
              rental inquiries.
            </p>
          </div>
          <div className="visual-location">
            <span aria-hidden="true">●</span> Featured home · Chennai
          </div>
        </section>

        <section className="login-panel">
          <div className="mobile-brand">
            <span className="brand-mark">PL</span>
            <span>Private Listings</span>
          </div>

          <div className="login-copy">
            <span className="eyebrow">Member access</span>
            <h1>Welcome back</h1>
            <p>Sign in to continue to your private property workspace.</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="field-group">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />
            </div>

            {error && <p role="alert">{error}</p>}

            <button className="button button-primary button-block" type="submit" disabled={loading}>
              {loading ? "Signing you in..." : "Enter your dashboard"}
            </button>
          </form>

          <div className="trust-row" aria-label="Security features">
            <span>Session protected</span>
            <span>Private by design</span>
          </div>
        </section>
      </div>
    </main>
  );
}

export default LoginPage;
