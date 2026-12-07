function PlanSummary({
  totalPlaces,
  totalDuration,
  totalCost,
  saturdayCount,
  sundayCount,
}) {
  return (
    <section className="plan-summary" aria-labelledby="summary-heading">
      <h2 id="summary-heading">Plan Summary</h2>

      <div className="summary-grid">
        <div className="summary-item">
          <strong>{totalPlaces}</strong>
          <span>Places</span>
        </div>

        <div className="summary-item">
          <strong>{totalDuration}</strong>
          <span>Total hours</span>
        </div>

        <div className="summary-item">
          <strong>Rs. {totalCost}</strong>
          <span>Estimated cost</span>
        </div>

        <div className="summary-item">
          <strong>{saturdayCount}</strong>
          <span>Saturday</span>
        </div>

        <div className="summary-item">
          <strong>{sundayCount}</strong>
          <span>Sunday</span>
        </div>
      </div>
    </section>
  );
}

export default PlanSummary;
