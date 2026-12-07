import { useState } from "react";
import FreelancerCard from "../components/FreelancerCard";
import { freelancers } from "../data/freelancers";

function BrowsePage({ savedIds, onToggleSave }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredFreelancers = freelancers.filter((freelancer) => {
    const searchText = searchTerm.toLowerCase();

    const matchesSearch =
      freelancer.name.toLowerCase().includes(searchText) ||
      freelancer.title.toLowerCase().includes(searchText) ||
      freelancer.skills.some((skill) =>
        skill.toLowerCase().includes(searchText),
      );

    const matchesCategory =
      selectedCategory === "All" || freelancer.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <section>
      <h2>Find the right freelancer</h2>
      <p>Browse talented professionals for your next project.</p>

      <label htmlFor="freelancer-search">Search freelancers</label>

      <input
        id="freelancer-search"
        type="search"
        placeholder="Search by name, title, or skill"
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
      />
      <label htmlFor="category-filter">Filter by category</label>

      <select
        id="category-filter"
        value={selectedCategory}
        onChange={(event) => setSelectedCategory(event.target.value)}
      >
        <option value="All">All categories</option>
        <option value="Development">Development</option>
        <option value="Design">Design</option>
        <option value="Writing">Writing</option>
      </select>
      <button
        type="button"
        onClick={() => {
          setSearchTerm("");
          setSelectedCategory("All");
        }}
      >
        Reset filters
      </button>
      {filteredFreelancers.length > 0 ? (
        <div className="freelancer-grid">
          {filteredFreelancers.map((freelancer) => (
            <FreelancerCard
              key={freelancer.id}
              freelancer={freelancer}
              isSaved={savedIds.includes(freelancer.id)}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      ) : (
        <p>No freelancers match your search.</p>
      )}
    </section>
  );
}

export default BrowsePage;
