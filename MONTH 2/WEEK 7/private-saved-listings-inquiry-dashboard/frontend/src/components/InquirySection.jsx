import { useEffect, useState } from "react";
import { getListingVisual } from "../data/listingVisuals.js";

function InquirySection({ listings, onAuthFailure }) {
  const [inquiries, setInquiries] = useState([]);
  const [listingId, setListingId] = useState(listings[0]?.id ?? "");
  const [message, setMessage] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    async function loadInquiries() {
      try {
        const response = await fetch("http://localhost:5000/api/inquiries", {
          credentials: "include",
        });

        if (!response.ok) {
          throw new Error("Could not load inquiries");
        }

        const data = await response.json();
        setInquiries(data.inquiries);
      } catch (error) {
        console.error(error);
        setStatusMessage("Could not load inquiries");
      } finally {
        setLoading(false);
      }
    }

    loadInquiries();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setSending(true);
    setStatusMessage("");

    try {
      const response = await fetch("http://localhost:5000/api/inquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          listingId: Number(listingId),
          message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatusMessage(data.message || "Could not send inquiry");
        return;
      }

      const selectedListing = listings.find(
        (listing) => listing.id === Number(listingId),
      );

      setInquiries((currentInquiries) => [
        {
          ...data.inquiry,
          title: selectedListing.title,
          location: selectedListing.location,
          price: selectedListing.price,
        },
        ...currentInquiries,
      ]);

      setMessage("");
      setStatusMessage("Inquiry sent successfully");
    } catch (error) {
      console.error(error);
      setStatusMessage("Could not connect to the server");
    } finally {
      setSending(false);
    }
  }

  async function handleDelete(inquiryId) {
    setDeletingId(inquiryId);
    setStatusMessage("");

    try {
      const response = await fetch(
        `http://localhost:5000/api/inquiries/${inquiryId}`,
        {
          method: "DELETE",
          credentials: "include",
        },
      );

      const data = await response.json();

      if (response.status === 401) {
        onAuthFailure();
        return;
      }

      if (!response.ok) {
        setStatusMessage(data.message || "Could not delete inquiry");
        return;
      }

      setInquiries((currentInquiries) =>
        currentInquiries.filter((inquiry) => inquiry.id !== inquiryId),
      );

      setStatusMessage("Inquiry deleted");
    } catch (error) {
      console.error(error);
      setStatusMessage("Could not connect to the server");
    } finally {
      setDeletingId(null);
    }
  }
  return (
    <section className="content-section inquiry-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Start a conversation</span>
          <h2>Property inquiries</h2>
        </div>
        <p>Reach out while everything is still fresh</p>
      </div>

      <div className="inquiry-layout">
        <form className="inquiry-form-card" onSubmit={handleSubmit}>
          <div className="form-heading">
            <span className="form-icon" aria-hidden="true">↗</span>
            <div>
              <h3>Ask about a home</h3>
              <p>Your message stays connected to the selected property.</p>
            </div>
          </div>

          <div className="field-group">
            <label htmlFor="inquiry-listing">Choose a property</label>
            <select
              id="inquiry-listing"
              value={listingId}
              onChange={(event) => setListingId(event.target.value)}
              required
            >
              {listings.map((listing) => (
                <option key={listing.id} value={listing.id}>
                  {listing.title} · {listing.location}
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <div className="label-row">
              <label htmlFor="inquiry-message">Your message</label>
              <span>{message.length}/500</span>
            </div>
            <textarea
              id="inquiry-message"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              minLength={10}
              maxLength={500}
              placeholder="Hello, I would like to know more about availability and viewing times..."
              required
            />
          </div>

          <button className="button button-primary" type="submit" disabled={sending}>
            {sending ? "Sending your inquiry..." : "Send private inquiry"}
          </button>
        </form>

        <div className="inquiry-benefit">
          <span className="eyebrow eyebrow-light">Private by default</span>
          <h3>Your search stays between you and your dashboard.</h3>
          <p>
            Every inquiry is linked to your account and organised by property,
            so it is easy to return to the conversation later.
          </p>
          <div className="benefit-points">
            <span>✓ Session protected</span>
            <span>✓ Property linked</span>
            <span>✓ Easy to revisit</span>
          </div>
        </div>
      </div>

      {statusMessage && <p className="notice" role="status">{statusMessage}</p>}

      <div className="section-heading section-heading-compact">
        <div>
          <span className="eyebrow">Conversation history</span>
          <h2>My inquiries</h2>
        </div>
        <p>{inquiries.length} active {inquiries.length === 1 ? "inquiry" : "inquiries"}</p>
      </div>

      {loading ? (
        <div className="empty-state"><p>Loading your inquiries...</p></div>
      ) : inquiries.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">✦</span>
          <h3>No inquiries yet</h3>
          <p>Select a property above whenever you are ready to ask a question.</p>
        </div>
      ) : (
        <div className="inquiry-list">
          {inquiries.map((inquiry) => (
            <article className="inquiry-card" key={inquiry.id}>
              <img src={getListingVisual(inquiry.listing_id)} alt="" aria-hidden="true" />
              <div className="inquiry-card-body">
                <div className="inquiry-meta">
                  <span>{inquiry.location}</span>
                  <span>Sent {new Date(inquiry.created_at).toLocaleDateString("en-IN")}</span>
                </div>
                <h3>{inquiry.title}</h3>
                <blockquote>{inquiry.message}</blockquote>
              </div>
              <button
                className="button button-danger-ghost"
                type="button"
                onClick={() => handleDelete(inquiry.id)}
                disabled={deletingId === inquiry.id}
              >
                {deletingId === inquiry.id ? "Deleting..." : "Delete"}
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default InquirySection;
