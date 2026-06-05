import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { isAuthenticated, removeToken } from "../api/auth";

const Navbar = () => {
  const navigate = useNavigate();
  const loggedIn = isAuthenticated();

  const handleLogout = () => {
    removeToken();
    navigate("/login");
  };

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold">⚡ Workforce AI Pro</h1>
      <div className="flex items-center space-x-6 text-sm">
        {loggedIn ? (
          <>
            <Link to="/dashboard" className="hover:text-yellow-300">Dashboard</Link>
            <Link to="/employees" className="hover:text-yellow-300">Employees</Link>
            <Link to="/departments" className="hover:text-yellow-300">Departments</Link>
            <Link to="/attendance" className="hover:text-yellow-300">Attendance</Link>
            <button
              onClick={handleLogout}
              className="bg-white text-indigo-700 px-3 py-1 rounded-lg font-semibold hover:bg-yellow-100 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-yellow-300">Login</Link>
            <Link to="/register" className="hover:text-yellow-300">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
