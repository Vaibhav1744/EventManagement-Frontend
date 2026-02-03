import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Upcoming from "./pages/Upcoming";
import MyEvents from "./pages/MyEvents";
import Contact from "./pages/Contact";
import AdminPanel from "./pages/AdminPanel";
import "./css/dashboard.css";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/upcoming" element={<Upcoming />} />
        <Route path="/my-events" element={<MyEvents />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
