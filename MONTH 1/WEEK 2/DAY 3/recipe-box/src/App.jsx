import { useEffect, useState } from "react";
import "./App.css";
import RecipeCard from "./components/RecipeCard";
import RecipeForm from "./components/RecipeForm";
import RecipeFilters from "./components/RecipeFilters";

const initialRecipes = [
  {
    id: 1,
    name: "Vegetable Pasta",
    category: "Dinner",
    ingredients: "Pasta, tomato, onion",
    favorite: false,
  },
  {
    id: 2,
    name: "Fruit Salad",
    category: "Snack",
    ingredients: "Apple, banana, grapes",
    favorite: true,
  },
];
function App() {
  const [recipes, setRecipes] = useState(() => {
    const savedRecipes = localStorage.getItem("recipe-box-recipes");

    return savedRecipes ? JSON.parse(savedRecipes) : initialRecipes;
  });

  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    localStorage.setItem("recipe-box-recipes", JSON.stringify(recipes));
  }, [recipes]);

  function handleAddRecipe(recipeDetails) {
    const newRecipe = {
      id: Date.now(),
      ...recipeDetails,
      favorite: false,
    };

    setRecipes((currentRecipes) => [...currentRecipes, newRecipe]);
  }

  function handleDeleteRecipe(recipeId) {
    setRecipes((currentRecipes) =>
      currentRecipes.filter((recipe) => recipe.id !== recipeId),
    );
  }

  function handleToggleFavorite(recipeId) {
    setRecipes((currentRecipes) =>
      currentRecipes.map((recipe) =>
        recipe.id === recipeId
          ? { ...recipe, favorite: !recipe.favorite }
          : recipe,
      ),
    );
  }

  function handleResetRecipes() {
    setRecipes(initialRecipes);
    setSelectedCategory("All");
  }

  const visibleRecipes =
    selectedCategory === "All"
      ? recipes
      : recipes.filter((recipe) => recipe.category === selectedCategory);
  return (
    <main className="app">
      <header className="header">
        <h1>Recipe Box</h1>
        <p>Save and organize your favourite recipes.</p>
      </header>

      <RecipeForm onAddRecipe={handleAddRecipe} />
      <RecipeFilters
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        onReset={handleResetRecipes}
      />

      <section className="recipe-section">
        <h2>My Recipes</h2>

        <div className="recipe-list">
          {visibleRecipes.length === 0 ? (
            <p>No recipes found in this category.</p>
          ) : (
            visibleRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onDelete={handleDeleteRecipe}
                onToggleFavorite={handleToggleFavorite}
              />
            ))
          )}
        </div>
      </section>
    </main>
  );
}

export default App;
