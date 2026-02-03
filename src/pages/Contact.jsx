import Layout from "../components/Layout";

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Event request sent to admin.");
  };

  return (
    <Layout>
      <div className="page-container">
        <h2>Request New Event</h2>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input placeholder="Your Name" required />
          <input type="email" placeholder="Email" required />
          <input placeholder="Phone" required />
          <input placeholder="Event Title" required />
          <textarea placeholder="Event Description" rows="4" required />
          <input type="date" required />
          <input type="time" required />
          <input placeholder="Venue" required />

          <button className="btn primary">Submit Request</button>
        </form>
      </div>
    </Layout>
  );
};

export default Contact;
