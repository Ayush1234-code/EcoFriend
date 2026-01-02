import React from "react";
import { motion } from "framer-motion";

export default function StatCard({ title, value, unit }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl shadow-lg"
    >
      <h3 className="text-gray-400 mb-2">{title}</h3>
      <p className="text-4xl font-extrabold text-green-400">
        {value}
        <span className="text-lg text-gray-400 ml-1">{unit}</span>
      </p>
    </motion.div>
  );
}
