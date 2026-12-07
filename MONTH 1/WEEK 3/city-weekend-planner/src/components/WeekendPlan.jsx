function WeekendPlan({ items, onRemove, onDayChange, onNoteChange, onClear }) {
  return (
    <section className="weekend-plan" aria-labelledby="plan-heading">
      <div className="plan-heading-row">
        <h2 id="plan-heading">My Weekend Plan</h2>

        {items.length > 0 && (
          <button className="clear-plan-button" type="button" onClick={onClear}>
            Clear plan
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <p className="plan-empty">
          Your plan is empty. Add a place to get started.
        </p>
      ) : (
        <div className="plan-list">
          {items.map((item) => (
            <article className="plan-item" key={item.placeId}>
              <div>
                <div className="day-control">
                  <label htmlFor={`day-${item.placeId}`}>Plan for</label>

                  <select
                    id={`day-${item.placeId}`}
                    value={item.day}
                    onChange={(event) =>
                      onDayChange(item.placeId, event.target.value)
                    }
                  >
                    <option value="Saturday">Saturday</option>
                    <option value="Sunday">Sunday</option>
                  </select>
                </div>
                <h3>{item.place.name}</h3>
                <div className="note-control">
                  <label htmlFor={`note-${item.placeId}`}>Note</label>

                  <textarea
                    id={`note-${item.placeId}`}
                    rows="2"
                    maxLength="120"
                    placeholder="Example: Reach before 10 AM"
                    value={item.note}
                    onChange={(event) =>
                      onNoteChange(item.placeId, event.target.value)
                    }
                  />
                </div>
              </div>

              <p>
                {item.place.duration} hours -{" "}
                {item.place.cost === 0 ? "Free" : `Rs. ${item.place.cost}`}
              </p>
              <button
                type="button"
                onClick={() => onRemove(item.placeId)}
                aria-label={`Remove ${item.place.name} from plan`}
              >
                Remove
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default WeekendPlan;
