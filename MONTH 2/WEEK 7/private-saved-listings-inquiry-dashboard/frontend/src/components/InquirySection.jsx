import { useEffect, useState } from "react";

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
    <section>
      <h2>Send an Inquiry</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="inquiry-listing">Listing</label>
        <select
          id="inquiry-listing"
          value={listingId}
          onChange={(event) => setListingId(event.target.value)}
          required
        >
          {listings.map((listing) => (
            <option key={listing.id} value={listing.id}>
              {listing.title}
            </option>
          ))}
        </select>

        <label htmlFor="inquiry-message">Message</label>
        <textarea
          id="inquiry-message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          minLength={10}
          maxLength={500}
          required
        />

        <p>{message.length}/500 characters</p>

        <button type="submit" disabled={sending}>
          {sending ? "Sending..." : "Send inquiry"}
        </button>
      </form>

      {statusMessage && <p role="status">{statusMessage}</p>}

      <h2>My Inquiries</h2>

      {loading ? (
        <p>Loading inquiries...</p>
      ) : inquiries.length === 0 ? (
        <p>You have not sent any inquiries yet.</p>
      ) : (
        inquiries.map((inquiry) => (
          <article key={inquiry.id}>
            <h3>{inquiry.title}</h3>
            <p>{inquiry.location}</p>
            <p>{inquiry.message}</p>
            <small>
              Sent {new Date(inquiry.created_at).toLocaleDateString("en-IN")}
            </small>
            <button
              type="button"
              onClick={() => handleDelete(inquiry.id)}
              disabled={deletingId === inquiry.id}
            >
              {deletingId === inquiry.id ? "Deleting..." : "Delete inquiry"}
            </button>
          </article>
        ))
      )}
    </section>
  );
}

export default InquirySection;
