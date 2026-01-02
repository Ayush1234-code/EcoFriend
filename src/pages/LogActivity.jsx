import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useCarbon } from "../context/CarbonContext";

export default function LogActivity() {
  const navigate = useNavigate();
  const { data, setData } = useCarbon();

  const transportCO2 = data.transport * 0.21;
  const electricityCO2 = data.electricity * 0.82;
  const foodCO2 = data.food * 2.5;

  const totalCO2 = transportCO2 + electricityCO2 + foodCO2;

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-emerald-950 to-green-900 p-8 text-white">
      <h1 className="text-4xl font-bold text-green-400 mb-8">
        Log Your Activity 🌍
      </h1>

      <div className="grid md:grid-cols-2 gap-8">
        {/* INPUTS */}
        <motion.div className="bg-white/10 backdrop-blur-xl p-6 rounded-3xl">
          <Section title="🚗 Transport (km/day)">
            <input
              type="range"
              min="0"
              max="100"
              value={data.transport}
              onChange={(e) =>
                setData({ ...data, transport: Number(e.target.value) })
              }
              className="w-full accent-green-500"
            />
            <p>{data.transport} km</p>
          </Section>

          <Section title="⚡ Electricity (units/day)">
            <input
              type="range"
              min="0"
              max="50"
              value={data.electricity}
              onChange={(e) =>
                setData({ ...data, electricity: Number(e.target.value) })
              }
              className="w-full accent-green-500"
            />
            <p>{data.electricity} units</p>
          </Section>

          <Section title="🍔 Meals (high carbon)">
            <input
              type="range"
              min="0"
              max="10"
              value={data.food}
              onChange={(e) =>
                setData({ ...data, food: Number(e.target.value) })
              }
              className="w-full accent-green-500"
            />
            <p>{data.food} meals</p>
          </Section>
        </motion.div>

        {/* SUMMARY */}
        <motion.div className="bg-white/10 backdrop-blur-xl p-6 rounded-3xl">
          <h2 className="text-2xl text-green-300 mb-4">
            Emission Summary
          </h2>

          <Summary label="🚗 Transport" value={transportCO2} />
          <Summary label="⚡ Electricity" value={electricityCO2} />
          <Summary label="🍔 Food" value={foodCO2} />

          <div className="border-t border-white/20 mt-4 pt-4">
            <p className="text-xl font-bold">
              Total:
              <span className="text-green-400 ml-2">
                {totalCO2.toFixed(2)} kg/day
              </span>
            </p>
          </div>

          <button
            onClick={() => navigate("/dashboard")}
            className="mt-6 w-full py-3 bg-green-500 hover:bg-green-600 text-black rounded-xl font-semibold"
          >
            Save & Go to Dashboard
          </button>
        </motion.div>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="mb-6">
      <h3 className="text-green-300 font-semibold mb-2">
        {title}
      </h3>
      {children}
    </div>
  );
}

function Summary({ label, value }) {
  return (
    <p className="text-gray-200 mb-2">
      {label}:
      <span className="text-green-400 ml-2">
        {value.toFixed(2)} kg
      </span>
    </p>
  );
}
