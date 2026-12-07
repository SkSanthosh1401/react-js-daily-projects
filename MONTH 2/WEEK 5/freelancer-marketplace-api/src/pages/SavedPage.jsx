import { Link } from "react-router-dom";
import FreelancerCard from "../components/FreelancerCard";
import { freelancers } from "../data/freelancers";

function SavedPage({ savedIds, onToggleSave }) {
  const savedFreelancers = freelancers.filter((freelancer) =>
    savedIds.includes(freelancer.id),
  );

  if (savedFreelancers.length === 0) {
    return (
      <section>
        <h2>Saved freelancers</h2>
        <p>You have not saved any freelancers yet.</p>
        <Link to="/">Browse freelancers</Link>
      </section>
    );
  }

  return (
    <section>
      <h2>Saved freelancers</h2>
      <p>You saved {savedFreelancers.length} freelancer(s).</p>

      <div className="freelancer-grid">
        {savedFreelancers.map((freelancer) => (
          <FreelancerCard
            key={freelancer.id}
            freelancer={freelancer}
            isSaved={true}
            onToggleSave={onToggleSave}
          />
        ))}
      </div>
    </section>
  );
}

export default SavedPage;
