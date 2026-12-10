import { useEffect, useState } from "react";
import InquirySection from "../components/InquirySection.jsx";

function DashboardPage({ user, onLogout }) {
  const [listings, setListings] = useState([]);
  const [savedListings, setSavedListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);
  const [message, setMessage] = useState("");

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
          saved_at: new Date().toISOString(),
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

  if (loading) {
    return <p>Loading dashboard...</p>;
  }

  return (
    <>
      <header>
        <nav>
          <strong>Private Listings</strong>

          <div>
            <span>{user.fullName}</span>
            <button type="button" onClick={onLogout}>
              Log out
            </button>
          </div>
        </nav>
      </header>

      <main>
        <h1>Private Dashboard</h1>
        <p>Welcome, {user.fullName}.</p>

        {message && <p role="status">{message}</p>}

        <section>
          <h2>Available Listings</h2>

          {listings.map((listing) => {
            const isSaved = savedListings.some(
              (savedListing) => savedListing.id === listing.id,
            );

            return (
              <article key={listing.id}>
                <h3>{listing.title}</h3>
                <p>{listing.location}</p>
                <p>₹{Number(listing.price).toLocaleString("en-IN")}</p>

                <button
                  type="button"
                  onClick={() => handleSave(listing)}
                  disabled={isSaved || savingId === listing.id}
                >
                  {isSaved
                    ? "Saved"
                    : savingId === listing.id
                      ? "Saving..."
                      : "Save listing"}
                </button>
              </article>
            );
          })}
        </section>

        <section>
          <h2>My Saved Listings</h2>

          {savedListings.length === 0 ? (
            <p>You have not saved any listings yet.</p>
          ) : (
            savedListings.map((listing) => (
              <article key={listing.id}>
                <h3>{listing.title}</h3>
                <p>{listing.location}</p>
                <p>₹{Number(listing.price).toLocaleString("en-IN")}</p>
              </article>
            ))
          )}
        </section>
        <InquirySection listings={listings} />
      </main>
    </>
  );
}

export default DashboardPage;
