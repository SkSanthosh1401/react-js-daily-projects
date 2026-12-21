import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = "http://localhost:5000/api/listings";

function ListingsPage() {
  const [listings, setListings] = useState([]);
  const [location, setLocation] = useState("");
  const [maxRent, setMaxRent] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({
    location: "",
    maxRent: "",
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchListings() {
      const query = new URLSearchParams();

      if (appliedFilters.location) {
        query.set("location", appliedFilters.location);
      }

      if (appliedFilters.maxRent) {
        query.set("maxRent", appliedFilters.maxRent);
      }

      const requestUrl = query.toString()
        ? `${API_URL}?${query.toString()}`
        : API_URL;

      try {
        setIsLoading(true);
        setError("");

        const response = await fetch(requestUrl);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load rental listings");
        }

        setListings(data);
      } catch (requestError) {
        setListings([]);
        setError(requestError.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchListings();
  }, [appliedFilters]);

  function handleFilterSubmit(event) {
    event.preventDefault();

    setAppliedFilters({
      location: location.trim(),
      maxRent,
    });
  }

  function handleClearFilters() {
    setLocation("");
    setMaxRent("");
    setAppliedFilters({
      location: "",
      maxRent: "",
    });
  }

  return (
    <main>
      <h1>Rental Scout</h1>
      <p>Find a rental property that matches your needs.</p>

      <section>
        <h2>Search rentals</h2>

        <form onSubmit={handleFilterSubmit}>
          <div>
            <label htmlFor="location">Location</label>
            <input
              id="location"
              type="text"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="Example: Chennai"
            />
          </div>

          <div>
            <label htmlFor="maxRent">Maximum monthly rent</label>
            <input
              id="maxRent"
              type="number"
              min="1"
              value={maxRent}
              onChange={(event) => setMaxRent(event.target.value)}
              placeholder="Example: 20000"
            />
          </div>

          <button type="submit">Apply filters</button>
          <button type="button" onClick={handleClearFilters}>
            Clear filters
          </button>
        </form>
      </section>

      <section>
        <h2>Available rentals</h2>

        {isLoading && <p>Loading rentals...</p>}

        {!isLoading && error && <p>{error}</p>}

        {!isLoading && !error && listings.length === 0 && (
          <p>No rentals match your filters.</p>
        )}

        {!isLoading && !error && listings.length > 0 && (
          <div>
            {listings.map((listing) => (
              <article key={listing.id}>
                <h3>{listing.title}</h3>
                <p>{listing.description}</p>
                <p>Location: {listing.location}</p>
                <p>
                  Monthly rent: ₹
                  {Number(listing.monthly_rent).toLocaleString("en-IN")}
                </p>
                <p>Bedrooms: {listing.bedrooms}</p>

                <Link to={`/listings/${listing.id}`}>View rental details</Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default ListingsPage;
