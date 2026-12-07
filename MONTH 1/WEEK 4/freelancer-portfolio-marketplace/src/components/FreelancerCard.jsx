import { Link } from "react-router-dom";

function FreelancerCard({ freelancer, isSaved, onToggleSave }) {
  return (
    <article className="freelancer-card">
      <h3>{freelancer.name}</h3>

      <p>{freelancer.title}</p>
      <p>{freelancer.location}</p>
      <p>${freelancer.hourlyRate} per hour</p>
      <p>Rating: {freelancer.rating}</p>

      <div className="skills">
        {freelancer.skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
      <button
        type="button"
        className="save-button"
        aria-pressed={isSaved}
        onClick={() => onToggleSave(freelancer.id)}
      >
        {isSaved ? "Remove saved" : "Save freelancer"}
      </button>
      <Link to={`/freelancers/${freelancer.id}`}>View profile</Link>
    </article>
  );
}

export default FreelancerCard;
