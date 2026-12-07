function PlaceCard({ place, onAdd, isPlanned }) {
  return (
    <article className="place-card" data-category={place.category}>
      <img
        className="place-image"
        src={place.image}
        alt={place.imageAlt}
        width="600"
        height="360"
        loading="lazy"
      />

      <span className="place-category">{place.category}</span>

      <h2>{place.name}</h2>

      <p>Area: {place.area}</p>
      <p>Duration: {place.duration} hours</p>
      <p>Rating: {place.rating}</p>

      <p className="place-cost">
        {place.cost === 0 ? "Free" : `Rs. ${place.cost}`}
      </p>
      <button
        type="button"
        onClick={() => onAdd(place.id)}
        disabled={isPlanned}
      >
        {isPlanned ? "Added to plan" : "Add to plan"}
      </button>
    </article>
  );
}

export default PlaceCard;
