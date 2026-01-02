import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Link } from "react-router-dom";
import { FaCar, FaBolt, FaLeaf } from "react-icons/fa";
import { useCarbon } from "../context/CarbonContext";

export default function Dashboard() {
  const { data, total } = useCarbon();

  // Safe chartData creation with default values
  const chartData = [
    { name: "Transport", value: (data?.transport || 0) * 0.21 },
    { name: "Electricity", value: (data?.electricity || 0) * 0.82 },
    { name: "Food", value: (data?.food || 0) * 2.5 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-emerald-950 to-green-900 p-8 text-white">
      <h1 className="text-4xl font-bold text-green-400 mb-8">
        Dashboard 🌍
      </h1>

      {/* STAT CARDS */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <Stat
          icon={<FaCar />}
          title="Transport"
          value={`${((data?.transport || 0) * 0.21).toFixed(2)} kg`}
        />
        <Stat
          icon={<FaBolt />}
          title="Electricity"
          value={`${((data?.electricity || 0) * 0.82).toFixed(2)} kg`}
        />
        <Stat
          icon={<FaLeaf />}
          title="Food"
          value={`${((data?.food || 0) * 2.5).toFixed(2)} kg`}
        />
      </div>

      {/* CHART */}
      <div className="bg-white/10 backdrop-blur-xl p-6 rounded-3xl shadow-xl mb-10">
        <h2 className="text-xl font-semibold text-green-300 mb-4">
          Carbon Breakdown
        </h2>

        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={chartData}>
            <XAxis dataKey="name" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#22c55e"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>

        <p className="mt-4 text-xl font-bold">
          Total CO₂:
          <span className="text-green-400 ml-2">
            {(total || 0).toFixed(2)} kg/day
          </span>
        </p>
      </div>

      {/* ACTIONS */}
      <div className="flex gap-4">
        <Link
          to="/log"
          className="px-6 py-3 bg-green-500 hover:bg-green-600 text-black rounded-xl font-semibold"
        >
          Log Activity
        </Link>

        <Link
          to="/insights"
          className="px-6 py-3 border border-green-400 text-green-400 rounded-xl hover:bg-green-400 hover:text-black"
        >
          View Insights
        </Link>
      </div>
    </div>
  );
}

// STAT COMPONENT
function Stat({ icon, title, value }) {
  return (
    <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl shadow-lg flex items-center gap-4">
      <div className="text-green-400 text-3xl">{icon}</div>
      <div>
        <p className="text-gray-300">{title}</p>
        <p className="text-xl font-bold">{value}</p>
      </div>
    </div>
  );
}
