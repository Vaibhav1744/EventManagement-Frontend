import Layout from "../components/Layout";

const MyEvents = () => {
  const bookedEvents = [
    {
      id: 1,
      title: "Srushti's Birthday",
      date: "14 April 2026",
      venue: "Sonegao Lake",
      ticketId: "TCK12345",
    },
  ];

  return (
    <Layout>
      <div className="page-container">
        <h2>My Events</h2>

        {bookedEvents.map(event => (
          <div key={event.id} className="my-event-card">
            <h3>{event.title}</h3>
            <p>📅 {event.date}</p>
            <p>📍 {event.venue}</p>
            <p><strong>Ticket ID:</strong> {event.ticketId}</p>
          </div>
        ))}
      </div>
    </Layout>
  );
};

export default MyEvents;
