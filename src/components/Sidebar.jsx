import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    isActive ? "block p-3 bg-blue-100 font-bold" : "block p-3 hover:bg-blue-50";

  const handleLogout = () => {
    localStorage.removeItem("token"); // Remove auth token
    navigate("/login"); // Redirect to login
  };

  return (
    <aside className="w-64 bg-gray-100 min-h-screen p-4 flex flex-col justify-between">
      <nav className="space-y-2">
        <NavLink to="/dashboard" className={linkClass}>
          Dashboard
        </NavLink>
        <NavLink to="/dashboard/create-event" className={linkClass}>
          Create Event
        </NavLink>
        <NavLink to="/dashboard/view-events" className={linkClass}>
          View Events
        </NavLink>
        <NavLink to="/dashboard/profile" className={linkClass}>
          My Profile
        </NavLink>
      </nav>

      {/* Logout button at bottom */}
      <button
        onClick={handleLogout}
        className="mt-4 bg-red-500 text-white p-2 rounded hover:bg-red-600"
      >
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;
