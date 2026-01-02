import React from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // ✅ auth save
    localStorage.setItem("isAuth", "true");

    // ✅ dashboard redirect
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-emerald-900 to-green-900 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white/10 backdrop-blur-xl p-10 rounded-3xl shadow-2xl w-full max-w-md"
      >
        <h2 className="text-4xl font-bold text-green-400 text-center mb-6">
          Welcome Back 🌿
        </h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <input type="email" placeholder="Email" required
            className="w-full px-4 py-3 rounded-xl bg-slate-900 text-white" />

          <input type="password" placeholder="Password" required
            className="w-full px-4 py-3 rounded-xl bg-slate-900 text-white" />

          <button
            type="submit"
            className="w-full py-3 bg-green-500 rounded-xl font-semibold"
          >
            Login
          </button>
        </form>

        <p className="text-gray-300 text-sm text-center mt-6">
          Don’t have an account?{" "}
          <Link to="/register" className="text-green-400 hover:underline">
            Create one
          </Link>
        </p>
      </motion.div>
    </div>
  );
}


// import React from "react";
// import { motion } from "framer-motion";
// import { Link, useNavigate } from "react-router-dom";

// export default function Login() {
//   const navigate = useNavigate();

//   const handleLogin = (e) => {
//     e.preventDefault(); // ❗ page reload stop

//     // 🔐 Abhi dummy login (backend later)
//     navigate("/dashboard"); // ✅ redirect
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-black via-emerald-900 to-green-900 flex items-center justify-center">
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="bg-white/10 backdrop-blur-xl p-10 rounded-3xl shadow-2xl w-full max-w-md"
//       >
//         <h2 className="text-4xl font-bold text-green-400 text-center mb-6">
//           Welcome Back 🌿
//         </h2>

//         <form onSubmit={handleLogin} className="space-y-4">
//           <input
//             type="email"
//             placeholder="Email"
//             className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white"
//             required
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white"
//             required
//           />

//           <button
//             type="submit"
//             className="w-full py-3 rounded-xl bg-green-500 hover:bg-green-600 text-black font-semibold"
//           >
//             Login
//           </button>
//         </form>

//         <p className="text-gray-300 text-sm text-center mt-6">
//           Don’t have an account?{" "}
//           <Link to="/register" className="text-green-400 hover:underline">
//             Create one
//           </Link>
//         </p>
//       </motion.div>
//     </div>
//   );
// }
