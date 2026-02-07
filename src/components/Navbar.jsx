import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ROLES } from "../utils/roles";

const Navbar = () => {
  const { user } = useAuth();

  return (
    <nav className="navbar">
      <div className="logo">EM</div>

      <div className="nav-links">
        <NavLink to="/dashboard" className="nav-item">Home</NavLink>
        <NavLink to="/upcoming" className="nav-item">Upcoming</NavLink>

        {user.role === ROLES.ATTENDEE && (
          <NavLink to="/my-events" className="nav-item">My Events</NavLink>
        )}

        {user.role === ROLES.ORGANIZER && (
          <NavLink to="/contact" className="nav-item">Add Event</NavLink>
        )}

        {user.role === ROLES.ADMIN && (
          <NavLink to="/admin" className="nav-item">Admin</NavLink>
        )}
      </div>

      <span className="role-badge">{user.role}</span>
    </nav>
  );
};

export default Navbar;
