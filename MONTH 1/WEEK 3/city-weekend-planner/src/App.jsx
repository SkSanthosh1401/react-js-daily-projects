import "./App.css";
import PlaceCard from "./components/PlaceCard";
import { places } from "./data/places";
import { useEffect, useState } from "react";
import WeekendPlan from "./components/WeekendPlan";
import PlanSummary from "./components/PlanSummary";
import { loadPlan, savePlan } from "./utils/storage";

function App() {
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedArea, setSelectedArea] = useState("All");
  const [sortBy, setSortBy] = useState("rating");
  const [plan, setPlan] = useState(loadPlan);
  const filteredPlaces = places.filter((place) => {
    const matchesSearch = place.name
      .toLowerCase()
      .includes(searchText.trim().toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || place.category === selectedCategory;

    const matchesArea = selectedArea === "All" || place.area === selectedArea;

    return matchesSearch && matchesCategory && matchesArea;
  });

  const sortedPlaces = [...filteredPlaces].sort((firstPlace, secondPlace) => {
    if (sortBy === "cost-low") {
      return firstPlace.cost - secondPlace.cost;
    }

    if (sortBy === "cost-high") {
      return secondPlace.cost - firstPlace.cost;
    }

    if (sortBy === "duration") {
      return firstPlace.duration - secondPlace.duration;
    }

    return secondPlace.rating - firstPlace.rating;
  });

  const plannedItems = plan.map((item) => ({
    ...item,
    place: places.find((place) => place.id === item.placeId),
  }));
  const totalPlaces = plannedItems.length;

  const totalDuration = plannedItems.reduce(
    (total, item) => total + item.place.duration,
    0,
  );

  const totalCost = plannedItems.reduce(
    (total, item) => total + item.place.cost,
    0,
  );

  const saturdayCount = plannedItems.filter(
    (item) => item.day === "Saturday",
  ).length;

  const sundayCount = plannedItems.filter(
    (item) => item.day === "Sunday",
  ).length;

  useEffect(() => {
    savePlan(plan);
  }, [plan]);

  function handleAddToPlan(placeId) {
    setPlan((currentPlan) => {
      const alreadyPlanned = currentPlan.some(
        (item) => item.placeId === placeId,
      );

      if (alreadyPlanned) {
        return currentPlan;
      }

      const newPlanItem = {
        placeId,
        day: "Saturday",
        note: "",
      };

      return [...currentPlan, newPlanItem];
    });
  }

  function handleResetFilters() {
    setSearchText("");
    setSelectedCategory("All");
    setSelectedArea("All");
    setSortBy("rating");
  }
  function handleRemoveFromPlan(placeId) {
    setPlan((currentPlan) =>
      currentPlan.filter((item) => item.placeId !== placeId),
    );
  }

  function handleClearPlan() {
    const shouldClear = window.confirm(
      "Remove every place from your weekend plan?",
    );

    if (shouldClear) {
      setPlan([]);
    }
  }

  function handleDayChange(placeId, newDay) {
    setPlan((currentPlan) =>
      currentPlan.map((item) =>
        item.placeId === placeId ? { ...item, day: newDay } : item,
      ),
    );
  }
  function handleNoteChange(placeId, newNote) {
    setPlan((currentPlan) =>
      currentPlan.map((item) =>
        item.placeId === placeId ? { ...item, note: newNote } : item,
      ),
    );
  }
  return (
    <main className="app">
      <header className="app-header">
        <p className="eyebrow">Plan your perfect weekend</p>
        <h1>City Weekend Planner</h1>
        <p>Explore interesting places around the city.</p>
      </header>

      <section aria-labelledby="places-heading">
        <h2 id="places-heading">Places to explore</h2>

        <div className="search-control">
          <div className="filter-field">
            <label htmlFor="place-search">Search places</label>
            <input
              id="place-search"
              type="search"
              placeholder="Search by place name..."
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
            />
          </div>

          <div className="filter-field">
            <label htmlFor="category-filter">Category</label>
            <select
              id="category-filter"
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
            >
              <option value="All">All categories</option>
              <option value="Culture">Culture</option>
              <option value="Nature">Nature</option>
              <option value="Food">Food</option>
              <option value="Education">Education</option>
              <option value="Shopping">Shopping</option>
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="area-filter">Area</label>
            <select
              id="area-filter"
              value={selectedArea}
              onChange={(event) => setSelectedArea(event.target.value)}
            >
              <option value="All">All areas</option>
              <option value="City Centre">City Centre</option>
              <option value="West End">West End</option>
              <option value="Old Town">Old Town</option>
              <option value="North Zone">North Zone</option>
              <option value="Hill Side">Hill Side</option>
            </select>
          </div>
          <div className="filter-field">
            <label htmlFor="sort-places">Sort by</label>

            <select
              id="sort-places"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
            >
              <option value="rating">Highest rating</option>
              <option value="cost-low">Lowest cost</option>
              <option value="cost-high">Highest cost</option>
              <option value="duration">Shortest duration</option>
            </select>
          </div>

          <button type="button" onClick={handleResetFilters}>
            Reset filters
          </button>
        </div>
        {sortedPlaces.length > 0 ? (
          <div className="places-grid">
            {sortedPlaces.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                onAdd={handleAddToPlan}
                isPlanned={plan.some((item) => item.placeId === place.id)}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No places found</h3>
            <p>Try a different search word.</p>
          </div>
        )}
      </section>
      <PlanSummary
        totalPlaces={totalPlaces}
        totalDuration={totalDuration}
        totalCost={totalCost}
        saturdayCount={saturdayCount}
        sundayCount={sundayCount}
      />

      <WeekendPlan
        items={plannedItems}
        onRemove={handleRemoveFromPlan}
        onDayChange={handleDayChange}
        onNoteChange={handleNoteChange}
        onClear={handleClearPlan}
      />
    </main>
  );
}

export default App;
