import { Link, useParams } from "react-router-dom";
import { freelancers } from "../data/freelancers";

function FreelancerDetailPage() {
  const { id } = useParams();

  const freelancer = freelancers.find((person) => person.id === Number(id));

  if (!freelancer) {
    return (
      <section>
        <h2>Freelancer not found</h2>
        <Link to="/">Return to browse</Link>
      </section>
    );
  }

  return (
    <section className="freelancer-details">
      <Link to="/">Back to freelancers</Link>
      <h2>{freelancer.name}</h2>
      <h3>{freelancer.title}</h3>
      <p>Location: {freelancer.location}</p>
      <p>Rate: ${freelancer.hourlyRate} per hour</p>
      <p>Rating: {freelancer.rating}</p>
      <div className="skills">
        {freelancer.skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
      <Link to={`/inquiry/${freelancer.id}`}>Send inquiry</Link>
    </section>
  );
}

export default FreelancerDetailPage;
