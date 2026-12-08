import { createContext, useContext, useMemo, useState } from "react";
import { initialTemples } from "./data/templesData";

const TempleContext = createContext(null);
export function TemplesProvider({ children }) {
  const [temples, setTemples] = useState(initialTemples);
  const value = useMemo(
    () => ({
      temples,
      addTemple: (t) =>
        setTemples((p) => [
          ...p,
          {
            ...t,
            id: `TMP-${301 + p.length}`,
            initials: t.name
              .split(/\s+/)
              .slice(0, 2)
              .map((x) => x[0])
              .join("")
              .toUpperCase(),
            status: t.active ? "Active Partner" : "Draft",
            kyc: t.verified ? "Verified" : "Pending",
          },
        ]),
      updateTemple: (id, patch) =>
        setTemples((p) => p.map((t) => (t.id === id ? { ...t, ...patch } : t))),
    }),
    [temples],
  );
  return (
    <TempleContext.Provider value={value}>{children}</TempleContext.Provider>
  );
}
export const useTemples = () => useContext(TempleContext);
