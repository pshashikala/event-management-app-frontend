// frontend/src/pages/ViewEvents.jsx
import { useState, useEffect } from "react";

const ViewEvents = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const dummyEvents = [
      { id: 1, title: "Birthday Party", date: "2026-02-15", description: "My friend birthday celebration" },
      { id: 2, title: "Workshop", date: "2026-03-01", description: "React workshop" },
      { id: 3, title: "Conference", date: "2026-03-10", description: "Tech conference" },
    ];
    setEvents(dummyEvents);
  }, []);

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-4">📋 All Events</h2>
      {events.length === 0 ? (
        <p>No events available.</p>
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {events.map((event) => (
            <li key={event.id} className="bg-white p-4 rounded shadow hover:shadow-lg transition">
              <h3 className="text-xl font-bold mb-2">{event.title}</h3>
              <p className="mb-1">Date: {event.date}</p>
              <p>{event.description}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ViewEvents;
