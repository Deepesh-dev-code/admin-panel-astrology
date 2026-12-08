import { createContext, useContext, useMemo, useState } from "react";
import { initialPandits } from "./data/mockData";

const PanditsContext = createContext(null);
export function PanditsProvider({ children }) {
  const [pandits, setPandits] = useState(initialPandits);
  const addPandit = (pandit) => setPandits((current) => [pandit, ...current]);
  const updatePandit = (id, updates) =>
    setPandits((current) =>
      current.map((pandit) =>
        pandit.id === id ? { ...pandit, ...updates } : pandit,
      ),
    );
  const value = useMemo(
    () => ({ pandits, addPandit, updatePandit }),
    [pandits],
  );
  return (
    <PanditsContext.Provider value={value}>{children}</PanditsContext.Provider>
  );
}
export function usePandits() {
  const context = useContext(PanditsContext);
  if (!context)
    throw new Error("usePandits must be used inside PanditsProvider");
  return context;
}
