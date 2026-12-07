import { Link, useParams } from "react-router-dom";
import { freelancers } from "../data/freelancers";
import { useState } from "react";

function InquiryPage() {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const freelancer = freelancers.find((person) => person.id === Number(id));

  if (!freelancer) {
    return (
      <section>
        <h2>Freelancer not found</h2>
        <Link to="/">Return to browse</Link>
      </section>
    );
  }
  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please complete all fields.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (message.trim().length < 20) {
      setError("Project details must contain at least 20 characters.");
      return;
    }

    setError("");
    setIsSubmitted(true);
  }
  if (isSubmitted) {
    return (
      <section>
        <h2>Inquiry sent!</h2>

        <p>
          Thank you, {name}. Your inquiry for {freelancer.name} has been
          recorded.
        </p>

        <Link to={`/freelancers/${freelancer.id}`}>Return to profile</Link>
      </section>
    );
  }
  return (
    <section>
      <Link to={`/freelancers/${freelancer.id}`}>Back to profile</Link>{" "}
      <h2>Send an inquiry to {freelancer.name}</h2>
      <p>Tell {freelancer.name} about your project.</p>
      <form className="inquiry-form" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="client-name">Your name</label>
          <input
            id="client-name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>

        <div>
          <label htmlFor="client-email">Email address</label>
          <input
            id="client-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>

        <div>
          <label htmlFor="project-message">Project details</label>
          <textarea
            id="project-message"
            rows="6"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
        </div>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit">Send inquiry</button>
      </form>
    </section>
  );
}

export default InquiryPage;
