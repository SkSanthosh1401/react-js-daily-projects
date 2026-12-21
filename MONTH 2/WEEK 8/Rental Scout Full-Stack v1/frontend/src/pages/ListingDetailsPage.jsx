import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const LISTINGS_URL = "http://localhost:5000/api/listings";
const SAVED_LISTINGS_URL = "http://localhost:5000/api/saved-listings";

function ListingDetailsPage({ user }) {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [saveMessage, setSaveMessage] = useState("");
  const [saveError, setSaveError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    async function fetchListing() {
      try {
        setIsLoading(true);
        setError("");
        setSaveMessage("");
        setSaveError("");

        const response = await fetch(`${LISTINGS_URL}/${id}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load rental details");
        }

        setListing(data);
      } catch (requestError) {
        setListing(null);
        setError(requestError.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchListing();
  }, [id]);

  async function handleSave() {
    try {
      setIsSaving(true);
      setSaveMessage("");
      setSaveError("");

      const response = await fetch(`${SAVED_LISTINGS_URL}/${listing.id}`, {
        method: "POST",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save rental");
      }

      setSaveMessage(data.message);
    } catch (requestError) {
      setSaveError(requestError.message);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main>
      <Link to="/">← Back to listings</Link>

      {isLoading && <p>Loading rental details...</p>}

      {!isLoading && error && <p>{error}</p>}

      {!isLoading && !error && listing && (
        <article>
          <h1>{listing.title}</h1>
          <p>{listing.description}</p>
          <p>Location: {listing.location}</p>
          <p>
            Monthly rent: ₹
            {Number(listing.monthly_rent).toLocaleString("en-IN")}
          </p>
          <p>Bedrooms: {listing.bedrooms}</p>

          {user ? (
            <button type="button" onClick={handleSave} disabled={isSaving}>
              {isSaving ? "Saving..." : "Save rental"}
            </button>
          ) : (
            <p>
              <Link to="/login">Log in</Link> to save this rental.
            </p>
          )}

          {saveMessage && <p>{saveMessage}</p>}
          {saveError && <p>{saveError}</p>}
        </article>
      )}
    </main>
  );
}

export default ListingDetailsPage;
