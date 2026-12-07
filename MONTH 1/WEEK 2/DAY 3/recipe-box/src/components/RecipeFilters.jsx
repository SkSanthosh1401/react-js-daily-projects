const categories = ["All", "Breakfast", "Lunch", "Dinner", "Snack"];

function RecipeFilters({ selectedCategory, onCategoryChange, onReset }) {
  return (
    <section className="recipe-filters">
      <label htmlFor="category-filter">Filter by category</label>

      <select
        id="category-filter"
        value={selectedCategory}
        onChange={(event) => onCategoryChange(event.target.value)}
      >
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
      <button type="button" className="reset-button" onClick={onReset}>
        Reset Recipe Box
      </button>
    </section>
  );
}

export default RecipeFilters;
