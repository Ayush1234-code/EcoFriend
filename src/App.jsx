import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from "./layout/AppLayout";
import ProtectedRoute from "./routes/ProtectedRoute";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import LogActivity from "./pages/LogActivity";
import Insights from "./pages/Insights";
import Profile from "./pages/Profile";
import History from "./pages/History";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* 🌍 Public */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 🔐 Protected */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <AppLayout>
                <Dashboard />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/log"
          element={
            <ProtectedRoute>
              <AppLayout>
                <LogActivity />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/insights"
          element={
            <ProtectedRoute>
              <AppLayout>
                <Insights />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
  path="/profile"
  element={
    <AppLayout>
      <Profile />
    </AppLayout>
  }
/> 
        
        
  <Route
  path="/history"
  element={
    <AppLayout>
      <History />
    </AppLayout>
  }
/>


        {/* ❓ Fallback */}
        <Route path="*" element={<Landing />} />

      </Routes>
    </BrowserRouter>
  );
}
