import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { LogOut, BarChart2, Activity, Lightbulb } from "lucide-react";

export default function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="h-screen w-64 bg-black/70 backdrop-blur-xl text-white fixed left-0 top-0 flex flex-col justify-between border-r border-white/10">
      
      {/* Logo */}
      <div className="p-6">
        <h1 className="text-2xl font-bold text-green-400">
          🌱 EcoTrack
        </h1>

        {/* Nav */}
        <nav className="mt-10 space-y-3">
          <SideLink to="/dashboard" icon={<BarChart2 />} label="Dashboard" />
          <SideLink to="/log" icon={<Activity />} label="Log Activity" />
          <SideLink to="/insights" icon={<Lightbulb />} label="Insights" />
        </nav>
      </div>

      {/* Logout */}
      <button
        onClick={logout}
        className="m-4 flex items-center gap-3 px-4 py-3 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-xl transition"
      >
        <LogOut size={20} />
        Logout
      </button>
    </div>
  );
}

function SideLink({ to, icon, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
          isActive
            ? "bg-green-500/20 text-green-400"
            : "hover:bg-white/10 text-gray-300"
        }`
      }
    >
      {icon}
      {label}
    </NavLink>
  );
}
