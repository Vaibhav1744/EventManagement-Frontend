const EventCard = ({ event }) => {
  return (
    <div className="event-card">
      <img src={event.image} alt={event.title} />

      <div className="event-info">
        <h3>{event.title}</h3>
        <p className="event-meta">
          📅 {event.date} &nbsp; ⏰ {event.time}
        </p>
        <p className="event-meta">📍 {event.venue}</p>

        <div className="event-actions">
          <button className="btn primary">Book Now</button>
          <button className="btn secondary">View More</button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
