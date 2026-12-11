import { useEffect, useState } from "react";
import InquirySection from "../components/InquirySection.jsx";
import { getListingVisual } from "../data/listingVisuals.js";

function DashboardPage({ user, onLogout, onAuthFailure }) {
  const [listings, setListings] = useState([]);
  const [savedListings, setSavedListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);
  const [message, setMessage] = useState("");
  const [removingSavedId, setRemovingSavedId] = useState(null);

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const listingsResponse = await fetch(
          "http://localhost:5000/api/listings",
        );

        const savedResponse = await fetch(
          "http://localhost:5000/api/saved-listings",
          {
            credentials: "include",
          },
        );

        if (!listingsResponse.ok || !savedResponse.ok) {
          throw new Error("Could not load dashboard data");
        }

        const listingsData = await listingsResponse.json();
        const savedData = await savedResponse.json();

        setListings(listingsData.listings);
        setSavedListings(savedData.savedListings);
      } catch (error) {
        console.error(error);
        setMessage("Could not load listings");
      } finally {
        setLoading(false);
      }
    }

    loadDashboardData();
  }, []);

  async function handleSave(listing) {
    setSavingId(listing.id);
    setMessage("");

    try {
      const response = await fetch(
        `http://localhost:5000/api/saved-listings/${listing.id}`,
        {
          method: "POST",
          credentials: "include",
        },
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Could not save listing");
        return;
      }

      setSavedListings((currentListings) => [
        {
          ...listing,
          saved_id: data.savedListing.id,
          listing_id: listing.id,
          saved_at: data.savedListing.created_at,
        },
        ...currentListings,
      ]);

      setMessage("Listing saved successfully");
    } catch (error) {
      console.error(error);
      setMessage("Could not connect to the server");
    } finally {
      setSavingId(null);
    }
  }

  async function handleRemoveSaved(savedListing) {
    setRemovingSavedId(savedListing.saved_id);
    setMessage("");

    try {
      const response = await fetch(
        `http://localhost:5000/api/saved-listings/${savedListing.saved_id}`,
        {
          method: "DELETE",
          credentials: "include",
        },
      );

      const data = await response.json();

      if (response.status === 401) {
        onAuthFailure();
        return;
      }

      if (!response.ok) {
        setMessage(data.message || "Could not remove listing");
        return;
      }

      setSavedListings((currentListings) =>
        currentListings.filter(
          (listing) => listing.saved_id !== savedListing.saved_id,
        ),
      );

      setMessage("Saved listing removed");
    } catch (error) {
      console.error(error);
      setMessage("Could not connect to the server");
    } finally {
      setRemovingSavedId(null);
    }
  }

  if (loading) {
    return (
      <main className="app-loading" aria-live="polite">
        <div className="loading-spinner" aria-hidden="true" />
        <p>Loading your property workspace...</p>
      </main>
    );
  }

  return (
    <div className="app-frame">
      <header className="app-header">
        <nav className="topbar">
          <a className="wordmark" href="#top" aria-label="Private Listings home">
            <span className="brand-mark">PL</span>
            <span>
              <strong>Private Listings</strong>
              <small>Property workspace</small>
            </span>
          </a>

          <div className="user-actions">
            <div className="user-chip">
              <span className="avatar" aria-hidden="true">
                {user.fullName.charAt(0).toUpperCase()}
              </span>
              <span>
                <small>Signed in as</small>
                <strong>{user.fullName}</strong>
              </span>
            </div>
            <button className="button button-ghost" type="button" onClick={onLogout}>
              Log out
            </button>
          </div>
        </nav>
      </header>

      <main id="top" className="dashboard-shell">
        <section className="dashboard-hero">
          <div>
            <span className="eyebrow eyebrow-light">Your private shortlist</span>
            <h1>Good homes deserve<br />a second look.</h1>
            <p>
              Welcome back, {user.fullName}. Browse available homes, keep your
              favourites together, and manage every inquiry in one place.
            </p>
          </div>
          <div className="summary-grid" aria-label="Dashboard summary">
            <div className="summary-card">
              <strong>{listings.length}</strong>
              <span>Homes available</span>
            </div>
            <div className="summary-card summary-card-accent">
              <strong>{savedListings.length}</strong>
              <span>Homes saved</span>
            </div>
          </div>
        </section>

        {message && <p className="notice" role="status">{message}</p>}

        <section className="content-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Explore the collection</span>
              <h2>Available homes</h2>
            </div>
            <p>{listings.length} thoughtfully selected properties</p>
          </div>

          <div className="property-grid">
            {listings.map((listing) => {
              const isSaved = savedListings.some(
                (savedListing) => savedListing.id === listing.id,
              );

              return (
                <article className="property-card" key={listing.id}>
                  <div className="property-image-wrap">
                    <img
                      className="property-image"
                      src={getListingVisual(listing.id)}
                      alt={`${listing.title} in ${listing.location}`}
                    />
                    <span className="property-tag">For rent</span>
                    {isSaved && <span className="saved-badge">Saved</span>}
                  </div>
                  <div className="property-card-body">
                    <div className="property-location">
                      <span aria-hidden="true">●</span> {listing.location}
                    </div>
                    <h3>{listing.title}</h3>
                    <div className="property-footer">
                      <p className="price">
                        &#8377;{Number(listing.price).toLocaleString("en-IN")}
                        <small>/ month</small>
                      </p>
                      <button
                        className={isSaved ? "button button-saved" : "button button-primary"}
                        type="button"
                        onClick={() => handleSave(listing)}
                        disabled={isSaved || savingId === listing.id}
                      >
                        {isSaved
                          ? "Saved"
                          : savingId === listing.id
                            ? "Saving..."
                            : "Save home"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="content-section saved-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Your private collection</span>
              <h2>Saved homes</h2>
            </div>
            <p>Only visible to you</p>
          </div>

          {savedListings.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon" aria-hidden="true">♡</span>
              <h3>Your shortlist is ready when you are</h3>
              <p>Save a home above and it will appear here for easy comparison.</p>
            </div>
          ) : (
            <div className="saved-list">
              {savedListings.map((listing) => (
                <article className="saved-home" key={listing.saved_id}>
                  <img
                    src={getListingVisual(listing.id)}
                    alt=""
                    aria-hidden="true"
                  />
                  <div className="saved-home-copy">
                    <span>{listing.location}</span>
                    <h3>{listing.title}</h3>
                    <p>&#8377;{Number(listing.price).toLocaleString("en-IN")} / month</p>
                  </div>
                  <button
                    className="button button-danger-ghost"
                    type="button"
                    onClick={() => handleRemoveSaved(listing)}
                    disabled={removingSavedId === listing.saved_id}
                  >
                    {removingSavedId === listing.saved_id
                      ? "Removing..."
                      : "Remove"}
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>

        <InquirySection listings={listings} onAuthFailure={onAuthFailure} />
      </main>

      <footer className="app-footer">
        <div>
          <span className="brand-mark brand-mark-small">PL</span>
          <p>Private Listings · Your property search, thoughtfully organised.</p>
        </div>
        <span>Secure session · Private workspace</span>
      </footer>
    </div>
  );
}

export default DashboardPage;
