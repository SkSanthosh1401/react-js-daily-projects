function RecipeCard({ recipe, onDelete, onToggleFavorite }) {
  return (
    <article className="recipe-card">
      <h3>{recipe.name}</h3>
      <p>Category: {recipe.category}</p>
      <p>Ingredients: {recipe.ingredients}</p>
      <div className="recipe-actions">
        <button
          type="button"
          className={
            recipe.favorite ? "favorite-button active" : "favorite-button"
          }
          onClick={() => onToggleFavorite(recipe.id)}
        >
          {recipe.favorite ? "★ Favourite" : "☆ Add to favourites"}
        </button>
        <button
          type="button"
          className="delete-button"
          onClick={() => onDelete(recipe.id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default RecipeCard;
