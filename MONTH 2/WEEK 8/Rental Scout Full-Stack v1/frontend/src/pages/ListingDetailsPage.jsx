import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const API_URL = "http://localhost:5000/api/listings";

function ListingDetailsPage() {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchListing() {
      try {
        setIsLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/${id}`);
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
        </article>
      )}
    </main>
  );
}

export default ListingDetailsPage;
