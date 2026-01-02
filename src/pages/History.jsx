import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { motion } from "framer-motion";

export default function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("eco-history")) || [];

    const last7Days = [...Array(7)].map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));

      const dateStr = d.toISOString().split("T")[0];
      const found = stored.find((x) => x.date === dateStr);

      return {
        date: d.toLocaleDateString("en-IN", {
          weekday: "short",
        }),
        value: found ? found.total : 0,
      };
    });

    setHistory(last7Days);
  }, []);

  return (
    <div className="min-h-screen p-8 text-white">
      <h1 className="text-4xl font-bold text-green-400 mb-8">
        7 Days Carbon History 📊
      </h1>

      {/* SUMMARY CARDS */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <Stat title="Best Day 🌱" value={`${Math.min(...history.map(h => h.value))} kg`} />
        <Stat title="Worst Day 🔥" value={`${Math.max(...history.map(h => h.value))} kg`} />
        <Stat title="Average ⚖️" value={`${(history.reduce((a,b)=>a+b.value,0)/7).toFixed(2)} kg`} />
      </div>

      {/* CHART */}
      <div className="bg-white/10 backdrop-blur-xl p-6 rounded-3xl shadow-xl">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={history}>
            <XAxis dataKey="date" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#22c55e"
              strokeWidth={4}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function Stat({ title, value }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl shadow-lg"
    >
      <p className="text-gray-300">{title}</p>
      <p className="text-2xl font-bold text-green-400">{value}</p>
    </motion.div>
  );
}
