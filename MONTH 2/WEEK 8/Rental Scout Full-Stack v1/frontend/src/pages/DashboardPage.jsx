import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const SAVED_LISTINGS_URL =
  "http://localhost:5000/api/saved-listings";

function DashboardPage() {
  const [savedListings, setSavedListings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState(null);

  useEffect(() => {
    async function fetchSavedListings() {
      try {
        setIsLoading(true);
        setError("");

        const response = await fetch(SAVED_LISTINGS_URL, {
          credentials: "include",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Unable to load saved rentals",
          );
        }

        setSavedListings(data);
      } catch (requestError) {
        setError(requestError.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchSavedListings();
  }, []);

  async function handleRemove(listingId) {
    try {
      setRemovingId(listingId);
      setError("");

      const response = await fetch(
        `${SAVED_LISTINGS_URL}/${listingId}`,
        {
          method: "DELETE",
          credentials: "include",
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to remove saved rental",
        );
      }

      setSavedListings((currentListings) =>
        currentListings.filter(
          (listing) => listing.id !== listingId,
        ),
      );
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setRemovingId(null);
    }
  }

  return (
    <main>
      <h1>My saved rentals</h1>

      {isLoading && <p>Loading saved rentals...</p>}

      {!isLoading && error && <p>{error}</p>}

      {!isLoading &&
        !error &&
        savedListings.length === 0 && (
          <p>You have not saved any rentals yet.</p>
        )}

      {!isLoading &&
        !error &&
        savedListings.length > 0 && (
          <div>
            {savedListings.map((listing) => (
              <article key={listing.saved_id}>
                <h2>{listing.title}</h2>
                <p>{listing.description}</p>
                <p>Location: {listing.location}</p>
                <p>
                  Monthly rent: ₹
                  {Number(
                    listing.monthly_rent,
                  ).toLocaleString("en-IN")}
                </p>
                <p>Bedrooms: {listing.bedrooms}</p>

                <Link to={`/listings/${listing.id}`}>
                  View details
                </Link>{" "}

                <button
                  type="button"
                  onClick={() => handleRemove(listing.id)}
                  disabled={removingId === listing.id}
                >
                  {removingId === listing.id
                    ? "Removing..."
                    : "Remove"}
                </button>
              </article>
            ))}
          </div>
        )}
    </main>
  );
}

export default DashboardPage;