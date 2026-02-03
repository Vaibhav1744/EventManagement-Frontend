const Sidebar = ({
  events,
  selectedDate,
  setSelectedDate,
  month,
  year,
  setMonth,
  setYear,
}) => {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay(); // Sun = 0

  const hasEvent = (date) =>
    events.some((e) => e.date === date);

  const changeMonth = (dir) => {
    if (dir === "prev") {
      month === 0 ? (setMonth(11), setYear(year - 1)) : setMonth(month - 1);
    } else {
      month === 11 ? (setMonth(0), setYear(year + 1)) : setMonth(month + 1);
    }
  };

  return (
    <aside className="sidebar">
      <h3>Schedule</h3>

      <div className="calendar">
        <div className="calendar-header">
          <button onClick={() => changeMonth("prev")}>◀</button>
          <span className="calendar-title">
            {new Date(year, month).toLocaleString("default", {
              month: "long",
            })}{" "}
            {year}
          </span>
          <button onClick={() => changeMonth("next")}>▶</button>
        </div>

        {/* Weekdays */}
        <div className="calendar-weekdays">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="calendar-grid">
          {/* Empty slots */}
          {Array.from({ length: firstDayIndex }).map((_, i) => (
            <div key={`empty-${i}`} className="empty-cell" />
          ))}

          {/* Dates */}
          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1;
            const dateValue = `${year}-${String(month + 1).padStart(
              2,
              "0"
            )}-${String(day).padStart(2, "0")}`;

            return (
              <div
                key={day}
                className={`date-cell ${
                  selectedDate === dateValue ? "active-date" : ""
                }`}
                onClick={() => setSelectedDate(dateValue)}
              >
                {day}
                {hasEvent(dateValue) && <span className="dot" />}
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
