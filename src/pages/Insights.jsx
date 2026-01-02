import React, { useEffect, useState } from "react";
import { useCarbon } from "../context/CarbonContext";
import { motion } from "framer-motion";


export default function Insights() {
  const { data } = useCarbon();
  const [weeklyStars, setWeeklyStars] = useState(1);

  // 🌍 Emission calculation
  const transport = (data.transport || 0) * 0.21;
  const electricity = (data.electricity || 0) * 0.82;
  const food = (data.food || 0) * 2.5;

  const totalEmission = transport + electricity + food;

  // 🌱 Eco Score
  const ecoScore = Math.max(
    0,
    Math.min(100, Math.round(100 - totalEmission * 2))
  );

  // 🎨 Status & color
  let strokeColor = "#ef4444";
  let status = "Needs Attention 🚨";

  if (ecoScore >= 80) {
    strokeColor = "#22c55e";
    status = "Green Hero 🌟";
  } else if (ecoScore >= 50) {
    strokeColor = "#eab308";
    status = "Improving 👍";
  }

  // 🔵 Circle math
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (ecoScore / 100) * circumference;

  // 💾 Save daily eco score (for weekly stars)
  useEffect(() => {
    const today = new Date().toDateString();
    const history = JSON.parse(localStorage.getItem("ecoHistory")) || [];

    const filtered = history.filter(h => h.date !== today);
    filtered.push({ date: today, score: ecoScore });

    localStorage.setItem("ecoHistory", JSON.stringify(filtered.slice(-7)));
  }, [ecoScore]);

  // ⭐ Calculate weekly stars
  useEffect(() => {
    const history = JSON.parse(localStorage.getItem("ecoHistory")) || [];
    if (history.length === 0) return;

    const avg =
      history.reduce((sum, d) => sum + d.score, 0) / history.length;

    if (avg >= 75) setWeeklyStars(3);
    else if (avg >= 50) setWeeklyStars(2);
    else setWeeklyStars(1);
  }, [ecoScore]);

  // 💡 Insights
  const insights = [];

  if (transport > electricity && transport > food) {
    insights.push("🚗 Transport is your highest emission source. Try carpooling or public transport.");
  }
  if (electricity > transport && electricity > food) {
    insights.push("⚡ Electricity usage is high. Switching to LEDs can reduce emissions.");
  }
  if (food > transport && food > electricity) {
    insights.push("🥗 Food contributes most. Reducing meat meals helps a lot.");
  }
  if (ecoScore >= 80) {
    insights.push("🌱 Excellent! You’re living an eco-friendly lifestyle.");
  }
  if (insights.length === 0) {
    insights.push("Log activities regularly to get better insights.");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 to-black p-8 text-white">
      <h1 className="text-4xl font-bold text-green-400 mb-10">
        Personalized Insights 🌍
      </h1>

      {/* 🌍 PERMANENT BRAND BADGE */}
      <div className="mb-8 flex justify-center">
        <div className="px-6 py-3 bg-green-500/20 border border-green-400 rounded-full font-semibold">
          🌱 EcoTrack Member
        </div>
      </div>

      {/* ECO SCORE */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-white/10 backdrop-blur-xl p-10 rounded-3xl shadow-2xl text-center mb-12"
      >
        <h2 className="text-2xl font-semibold text-green-300 mb-6">
          Your Eco Score
        </h2>

        <div className="relative w-48 h-48 mx-auto">
          <svg className="w-full h-full -rotate-90">
            <circle
              cx="96"
              cy="96"
              r={radius}
              stroke="#1f2937"
              strokeWidth="14"
              fill="none"
            />
            <motion.circle
              cx="96"
              cy="96"
              r={radius}
              stroke={strokeColor}
              strokeWidth="14"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1 }}
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-extrabold">{ecoScore}</span>
            <span className="text-gray-400 text-sm">/ 100</span>
          </div>
        </div>

        <p className="mt-4 text-xl font-semibold">{status}</p>

        <p className="mt-2 text-gray-300">
          Total CO₂:
          <span className="text-green-400 font-bold ml-2">
            {totalEmission.toFixed(2)} kg/day
          </span>
        </p>
      </motion.div>

      {/* ⭐ WEEKLY STARS */}
      <div className="text-center mb-12">
        <h2 className="text-2xl font-semibold text-green-300 mb-4">
          Weekly Performance ⭐
        </h2>
        <div className="text-4xl">
          {"⭐".repeat(weeklyStars)}
        </div>
        <p className="text-gray-300 mt-2">
          Based on your last 7 days eco score
        </p>
      </div>

      {/* INSIGHTS */}
      <div className="grid md:grid-cols-2 gap-6">
        {insights.map((tip, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl shadow-lg"
          >
            <p className="text-gray-200">{tip}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
