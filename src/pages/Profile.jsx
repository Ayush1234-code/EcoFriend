import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCarbon } from "../context/CarbonContext";
import { FaLeaf, FaTrophy, FaLock } from "react-icons/fa";

export default function Profile() {
  const { data, total } = useCarbon();
  const [showConfetti, setShowConfetti] = useState(false);

  /* ---------------- ECO SCORE ---------------- */
  const ecoScore = isNaN(total)
    ? 0
    : Math.max(0, Math.min(100, Math.round(100 - total * 2)));

  /* ---------------- ALL POSSIBLE BADGES ---------------- */
  const allBadges = [
    {
      id: "green",
      icon: "🌍",
      title: "Green Champion",
      desc: "Eco score above 80",
      unlocked: ecoScore >= 80,
    },
    {
      id: "energy",
      icon: "⚡",
      title: "Energy Saver",
      desc: "Electricity ≤ 10 units",
      unlocked: data.electricity <= 10,
    },
    {
      id: "transport",
      icon: "🚲",
      title: "Transport Hero",
      desc: "Transport ≤ 15 km",
      unlocked: data.transport <= 15,
    },
    {
      id: "food",
      icon: "🥗",
      title: "Eco Eater",
      desc: "Food score ≤ 2",
      unlocked: data.food <= 2,
    },
  ];

  /* ---------------- CONFETTI TRIGGER ---------------- */
  useEffect(() => {
    if (allBadges.some((b) => b.unlocked)) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2500);
    }
  }, []);

  return (
    <div className="min-h-screen p-8 relative overflow-hidden">
      {/* 🎊 CONFETTI */}
      <AnimatePresence>
        {showConfetti && <Confetti />}
      </AnimatePresence>

      <h1 className="text-4xl font-bold text-green-400 mb-10">
        Your Profile 🌱
      </h1>

      {/* TOP SECTION */}
      <div className="grid md:grid-cols-3 gap-8 mb-12">
        {/* PROFILE */}
        <div className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl text-center">
          <div className="w-28 h-28 mx-auto rounded-full bg-green-500 flex items-center justify-center text-4xl font-bold text-black">
            A
          </div>
          <h2 className="text-2xl font-semibold mt-4">EcoTrack User</h2>

          <div className="mt-6 inline-flex items-center gap-2 bg-green-500/20 px-4 py-2 rounded-full text-green-300">
            <FaLeaf /> EcoTrack Member
          </div>
        </div>

        {/* ECO SCORE */}
        <div className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl flex flex-col items-center justify-center">
          <div className="relative w-44 h-44 rounded-full border-8 border-green-400 flex items-center justify-center">
            <span className="text-5xl font-bold text-green-400">
              {ecoScore}
            </span>
          </div>
          <p className="mt-4 text-gray-300">Monthly Eco Score</p>
        </div>

        {/* SUMMARY */}
        <div className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl">
          <h3 className="text-xl font-semibold text-green-300 mb-4">
            Carbon Summary
          </h3>
          <ul className="space-y-2">
            <li>🚗 Transport: {(data.transport * 0.21).toFixed(2)} kg</li>
            <li>⚡ Electricity: {(data.electricity * 0.82).toFixed(2)} kg</li>
            <li>🥗 Food: {(data.food * 2.5).toFixed(2)} kg</li>
          </ul>
        </div>
      </div>

      {/* BADGES */}
      <h2 className="text-3xl font-bold text-green-400 mb-6 flex items-center gap-2">
        <FaTrophy /> Monthly Achievements
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
        {allBadges.map((badge, index) => (
          <motion.div
            key={badge.id}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.15 }}
            className={`relative p-6 rounded-2xl shadow-lg backdrop-blur-xl
              ${
                badge.unlocked
                  ? "bg-white/10 border border-green-400/40"
                  : "bg-white/5 opacity-60"
              }`}
          >
            {badge.unlocked ? (
              <div className="text-4xl">{badge.icon}</div>
            ) : (
              <FaLock className="text-3xl text-gray-400" />
            )}

            <h3 className="text-lg font-semibold mt-3">
              {badge.title}
            </h3>

            <p className="text-sm text-gray-400 mt-1">
              {badge.desc}
            </p>

            {!badge.unlocked && (
              <span className="absolute top-3 right-3 text-xs bg-black/40 px-2 py-1 rounded-full">
                Locked
              </span>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* 🎊 CONFETTI COMPONENT */
function Confetti() {
  const pieces = Array.from({ length: 30 });

  return (
    <div className="absolute inset-0 pointer-events-none z-50">
      {pieces.map((_, i) => (
        <motion.div
          key={i}
          initial={{
            y: -50,
            x: Math.random() * window.innerWidth,
            rotate: 0,
            opacity: 1,
          }}
          animate={{
            y: window.innerHeight + 100,
            rotate: 360,
            opacity: 0,
          }}
          transition={{
            duration: 2 + Math.random(),
            ease: "easeOut",
          }}
          className="absolute w-3 h-3 bg-green-400 rounded"
        />
      ))}
    </div>
  );
}
