import React, { createContext, useContext, useState } from "react";

/**
 * CarbonContext
 * Pure global state for carbon data
 */
const CarbonContext = createContext(undefined);

/**
 * Provider
 */
export function CarbonProvider({ children }) {
  const [data, setData] = useState({
    transport: 0,     // km per day
    electricity: 0,   // units per day
    food: 0           // high-carbon meals per day
  });

  // Derived values (realistic emission factors)
  const transportCO2 = data.transport * 0.21;   // kg/km
  const electricityCO2 = data.electricity * 0.82; // kg/unit
  const foodCO2 = data.food * 2.5;              // kg/meal

  const totalCO2 = transportCO2 + electricityCO2 + foodCO2;

  return (
    <CarbonContext.Provider
      value={{
        data,
        setData,
        emissions: {
          transportCO2,
          electricityCO2,
          foodCO2,
          totalCO2
        }
      }}
    >
      {children}
    </CarbonContext.Provider>
  );
}

/**
 * Custom Hook
 */
export function useCarbon() {
  const context = useContext(CarbonContext);

  if (!context) {
    throw new Error(
      "useCarbon must be used inside a CarbonProvider"
    );
  }

  return context;
}
