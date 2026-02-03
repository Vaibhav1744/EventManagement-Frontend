import { useState } from "react";
import Layout from "../components/Layout";
import Sidebar from "../components/Sidebar";
import EventCard from "../components/EventCard";

const Dashboard = () => {
  const [events] = useState([
    {
      id: 1,
      title: "Srushti's Birthday",
      date: "2026-04-14",
      time: "6:00 PM",
      venue: "Sonegao Lake",
      image: "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac",
    },
    {
      id: 2,
      title: "Mac Party",
      date: "2026-04-20",
      time: "7:00 PM",
      venue: "City Club",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    },
  ]);

  const [selectedDate, setSelectedDate] = useState(null);
  const [month, setMonth] = useState(3);
  const [year, setYear] = useState(2026);

  const filteredEvents = selectedDate
    ? events.filter(e => e.date === selectedDate)
    : events;

  return (
    <Layout>
      <div className="dashboard">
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
          {filteredEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
