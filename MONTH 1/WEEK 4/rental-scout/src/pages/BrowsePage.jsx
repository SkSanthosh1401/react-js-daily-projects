import { useEffect, useState } from "react";
import ListingCard from "../components/ListingCard";
import listings from "../data/listings";

function BrowsePage({ savedIds, onToggleSaved }) {
  const [location, setLocation] = useState("");
  const [type, setType] = useState("All");
  const [maxPrice, setMaxPrice] = useState("");

  const filteredListings = listings.filter((listing) => {
    const matchesLocation = listing.location
      .toLowerCase()
      .includes(location.toLowerCase());
    const matchesType = type === "All" || listing.type === type;
    const matchesPrice = maxPrice === "" || listing.price <= Number(maxPrice);
    return matchesLocation && matchesType && matchesPrice;
  });

  function handleSearch(event) {
    event.preventDefault();
    document.querySelector("#listings")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <section className="hero-section">
        <div className="hero-content">
          <span className="eyebrow">Rent smarter, live better</span>
          <h1>Your next home is closer than you think.</h1>
          <p>
            Explore thoughtfully selected rentals across Bengaluru and find the
            space that fits your everyday life.
          </p>
          <form className="search-panel" onSubmit={handleSearch}>
            <div className="field">
              <label htmlFor="location">Location</label>
              <input
                id="location"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="Try Indiranagar"
              />
            </div>
            <div className="field">
              <label htmlFor="type">Home type</label>
              <select
                id="type"
                value={type}
                onChange={(event) => setType(event.target.value)}
              >
                <option>All</option>
                <option>Apartment</option>
                <option>Studio</option>
                <option>Townhouse</option>
                <option>Villa</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="price">Max monthly rent</label>
              <select
                id="price"
                value={maxPrice}
                onChange={(event) => setMaxPrice(event.target.value)}
              >
                <option value="">Any price</option>
                <option value="25000">₹25,000</option>
                <option value="40000">₹40,000</option>
                <option value="55000">₹55,000</option>
              </select>
            </div>
            <button className="search-button" type="submit">
              Find homes
            </button>
          </form>
        </div>
      </section>

      <section className="browse-section" id="listings">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Available now</span>
            <h2>Homes worth discovering</h2>
          </div>
          <p className="result-count">
            {filteredListings.length}{" "}
            {filteredListings.length === 1 ? "home" : "homes"} found
          </p>
        </div>
        <div className="listing-grid">
          {filteredListings.length > 0 ? (
            filteredListings.map((listing) => (
              <ListingCard
                key={listing.id}
                listing={listing}
                isSaved={savedIds.includes(listing.id)}
                onToggleSaved={onToggleSaved}
              />
            ))
          ) : (
            <div className="empty-state">
              <h3>No homes match these filters.</h3>
              <p>Try another location, home type, or price.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default BrowsePage;
