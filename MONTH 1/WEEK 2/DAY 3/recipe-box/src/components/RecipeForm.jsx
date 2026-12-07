import { useState } from "react";

function RecipeForm({ onAddRecipe }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Breakfast");
  const [ingredients, setIngredients] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    setError("");

    if (!name.trim()) {
      setError("Please enter a recipe name.");
      return;
    }

    if (!ingredients.trim()) {
      setError("Please enter the ingredients.");
      return;
    }

    onAddRecipe({
      name: name.trim(),
      category,
      ingredients: ingredients.trim(),
    });
    setError("");
    setName("");
    setCategory("Breakfast");
    setIngredients("");
  }

  return (
    <form className="recipe-form" onSubmit={handleSubmit}>
      <h2>Add a Recipe</h2>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <label htmlFor="recipe-name">Recipe name</label>
      <input
        id="recipe-name"
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Example: Vegetable Soup"
      />

      <label htmlFor="recipe-category">Category</label>
      <select
        id="recipe-category"
        value={category}
        onChange={(event) => setCategory(event.target.value)}
      >
        <option value="Breakfast">Breakfast</option>
        <option value="Lunch">Lunch</option>
        <option value="Dinner">Dinner</option>
        <option value="Snack">Snack</option>
      </select>

      <label htmlFor="recipe-ingredients">Ingredients</label>
      <textarea
        id="recipe-ingredients"
        value={ingredients}
        onChange={(event) => setIngredients(event.target.value)}
        placeholder="Enter ingredients"
      />

      <button type="submit">Add Recipe</button>
    </form>
  );
}

export default RecipeForm;
