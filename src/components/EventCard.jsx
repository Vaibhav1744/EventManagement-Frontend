const EventCard = ({ event }) => {
  return (
    <div className="event-card">
      <img src={event.image} alt={event.title} />

      <div className="event-info">
        <h3>{event.title}</h3>
        <p>📅 {event.date} ⏰ {event.time}</p>
        <p>📍 {event.venue}</p>

        <div className="event-actions">
          <button className="btn primary">View</button>
          <button className="btn secondary">Book</button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
