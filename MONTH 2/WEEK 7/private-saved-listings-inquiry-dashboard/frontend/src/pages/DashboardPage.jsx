import { useEffect, useState } from "react";
import InquirySection from "../components/InquirySection.jsx";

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
              <article key={listing.saved_id}>
                <h3>{listing.title}</h3>
                <p>{listing.location}</p>
                <p>₹{Number(listing.price).toLocaleString("en-IN")}</p>
                <button
                  type="button"
                  onClick={() => handleRemoveSaved(listing)}
                  disabled={removingSavedId === listing.saved_id}
                >
                  {removingSavedId === listing.saved_id
                    ? "Removing..."
                    : "Remove"}
                </button>
              </article>
            ))
          )}
        </section>
        <InquirySection
          listings={listings}
          onAuthFailure={onAuthFailure}
        />{" "}
      </main>
    </>
  );
}

export default DashboardPage;
