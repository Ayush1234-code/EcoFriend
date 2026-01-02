import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-500 via-emerald-600 to-cyan-600 flex items-center justify-center px-6">

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-4xl text-center bg-white/10 backdrop-blur-2xl p-14 rounded-3xl shadow-2xl"
      >
        <h1 className="text-6xl font-extrabold mb-6">
          Eco<span className="text-green-300">Track</span>
        </h1>

        <p className="text-xl text-green-100 mb-10 leading-relaxed">
          Track your daily carbon footprint, visualize your impact  
          and take real steps towards a sustainable future 🌍
        </p>

        <div className="flex justify-center gap-6">
          <Link to="/register">
            <button className="px-8 py-4 rounded-full bg-green-400 text-black font-bold hover:scale-110 transition">
              Get Started
            </button>
          </Link>

          <Link to="/login">
            <button className="px-8 py-4 rounded-full border border-white hover:bg-white hover:text-black transition">
              Login
            </button>
          </Link>
        </div>
      </motion.div>

    </div>
  );
}
