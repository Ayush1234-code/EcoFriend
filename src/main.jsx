import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { CarbonProvider } from "./context/CarbonContext";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CarbonProvider>
      <App />
    </CarbonProvider>
  </React.StrictMode>
);
