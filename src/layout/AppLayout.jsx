import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaPlusCircle,
  FaLeaf,
  FaUserCircle,
  FaChartLine,
  FaBars,
  FaSignOutAlt,
} from "react-icons/fa";

export default function AppLayout({ children }) {
  const [open, setOpen] = useState(true);
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  const navigate = useNavigate();

  /* ---------------- THEME ---------------- */
  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  /* ---------------- LOGOUT ---------------- */
  const handleLogout = () => {
    localStorage.removeItem("isAuth");
    navigate("/"); // Landing page
  };

  return (
    <div
      className={`min-h-screen flex transition-all ${
        theme === "dark"
          ? "bg-gradient-to-br from-black to-emerald-950 text-white"
          : "bg-gradient-to-br from-emerald-100 to-white text-black"
      }`}
    >
      {/* ================= SIDEBAR ================= */}
      <aside
        className={`${
          open ? "w-64" : "w-20"
        } transition-all duration-300 bg-white/10 backdrop-blur-xl p-4 flex flex-col justify-between`}
      >
        {/* ---------- TOP ---------- */}
        <div>
          {/* LOGO + TOGGLE */}
          <div className="flex items-center justify-between mb-10">
            {open && (
              <h1 className="text-2xl font-extrabold text-green-400">
                🌍 EcoTrack
              </h1>
            )}
            <button
              onClick={() => setOpen(!open)}
              className="text-green-400 text-xl"
            >
              <FaBars />
            </button>
          </div>

          {/* MINI PROFILE */}
          <div className="flex items-center gap-3 mb-8 px-2">
            <FaUserCircle className="text-4xl text-green-400" />
            {open && (
              <div>
                <p className="font-semibold">Eco User</p>
                <p className="text-sm text-gray-400">
                  Green Warrior 🌱
                </p>
              </div>
            )}
          </div>

          {/* NAV LINKS */}
          <nav className="space-y-3">
            <SidebarLink
              to="/dashboard"
              icon={<FaHome />}
              text="Dashboard"
              open={open}
            />

            <SidebarLink
              to="/log"
              icon={<FaPlusCircle />}
              text="Log Activity"
              open={open}
            />

            <SidebarLink
              to="/insights"
              icon={<FaLeaf />}
              text="Insights"
              open={open}
            />

            <SidebarLink
              to="/history"
              icon={<FaChartLine />}
              text="7 Days History"
              open={open}
            />

            <SidebarLink
              to="/profile"
              icon={<FaUserCircle />}
              text="Profile"
              open={open}
            />
          </nav>
        </div>

        {/* ---------- BOTTOM ---------- */}
        <div className="space-y-3">
          {/* THEME TOGGLE */}
          <button
            onClick={toggleTheme}
            className="w-full px-3 py-2 rounded-xl bg-green-500/20 text-green-400 hover:bg-green-500 hover:text-black transition"
          >
            {theme === "dark" ? "🌞 Light Mode" : "🌙 Dark Mode"}
          </button>

          {/* LOGOUT */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-xl bg-red-500 text-black font-semibold hover:bg-red-600 transition"
          >
            <FaSignOutAlt />
            {open && "Logout"}
          </button>
        </div>
      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <main className="flex-1 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}

/* ================= SIDEBAR LINK COMPONENT ================= */
function SidebarLink({ to, icon, text, open }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 px-3 py-3 rounded-xl transition
        ${isActive ? "bg-green-500 text-black" : "hover:bg-white/10"}`
      }
    >
      <span className="text-lg">{icon}</span>
      {open && <span>{text}</span>}
    </NavLink>
  );
}
