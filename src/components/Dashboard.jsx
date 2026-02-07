import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { ROLES } from "../utils/roles";
import Layout from "../components/Layout";
import Sidebar from "../components/Sidebar";
import EventCard from "../components/EventCard";

const Dashboard = () => {
  const { user } = useAuth();

  // ✅ EVENTS DATA (must exist for calendar dots & filtering)
  const [events] = useState([
    {
      id: 1,
      title: "Tech Meetup",
      date: "2026-02-10",
      time: "6:00 PM",
      venue: "City Hall",
      image: "https://picsum.photos/300/200",
    },
    {
      id: 2,
      title: "Music Night",
      date: "2026-02-20",
      time: "7:30 PM",
      venue: "Open Arena",
      image: "https://picsum.photos/300/201",
    },
  ]);

  // ✅ CALENDAR STATE
  const [selectedDate, setSelectedDate] = useState(null);
  const [month, setMonth] = useState(new Date().getMonth()); // 0–11
  const [year, setYear] = useState(new Date().getFullYear());

  // ✅ FILTER EVENTS BY DATE
  const filteredEvents = selectedDate
    ? events.filter((e) => e.date === selectedDate)
    : events;

  return (
    <Layout>
      <div className="dashboard">
        {/* ✅ SIDEBAR MUST RECEIVE PROPS */}
        <Sidebar
          events={events}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          month={month}
          year={year}
          setMonth={setMonth}
          setYear={setYear}
        />

        <div className="events-grid">
          {/* ✅ ONLY ORGANIZER CAN ADD EVENT */}
          {user.role === ROLES.ORGANIZER && (
            <button className="btn primary">
              + Add New Event
            </button>
          )}

          {/* ✅ EVENTS LIST */}
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))
          ) : (
            <p className="no-events">No events on this date</p>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
