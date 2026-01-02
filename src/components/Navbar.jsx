import React from "react";
import { User } from "lucide-react";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center px-8 py-4 bg-white/5 backdrop-blur-xl border-b border-white/10">
      <h2 className="text-xl font-semibold text-gray-200">
        Welcome back 👋
      </h2>

      <div className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-full">
        <User size={18} />
        <span className="text-sm">Ayush</span>
      </div>
    </div>
  );
}
