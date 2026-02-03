import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">EM</div>

      <div className="nav-links">
        <NavLink to="/dashboard" className="nav-item">Home</NavLink>
        <NavLink to="/upcoming" className="nav-item">Upcoming</NavLink>
        <NavLink to="/my-events" className="nav-item">My Events</NavLink>
        <NavLink to="/contact" className="nav-item">Contact</NavLink>
        <NavLink to="/admin" className="nav-item">Admin</NavLink>
      </div>

      <button className="login-btn">Logout</button>
    </nav>
  );
};

export default Navbar;
