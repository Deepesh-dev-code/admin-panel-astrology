import { createContext, useContext, useMemo, useState } from "react";
import { initialAstrologers, initialCategories } from "./data/mockData";
const AstroContext = createContext(null);
export function AstrologersProvider({ children }) {
  const [astrologers, setAstrologers] = useState(initialAstrologers);
  const [categories, setCategories] = useState(initialCategories);
  const updateAstrologer = (id, patch) =>
    setAstrologers((items) =>
      items.map((a) => (a.id === id ? { ...a, ...patch } : a)),
    );
  const addAstrologer = (data) =>
    setAstrologers((items) => [
      {
        ...data,
        id: `AST-${2100 + items.length}`,
        avatar: (data.name || "NA")
          .split(/\s+/)
          .slice(0, 2)
          .map((x) => x[0])
          .join("")
          .toUpperCase(),
        status: "Offline",
        application: data.application || "Approved",
        rating: 0,
        reviews: 0,
        consultations: 0,
        earnings: 0,
        joined: "Today",
        kyc: "Pending",
        intro: "Pending Review",
      },
      ...items,
    ]);
  const updateCategory = (id, patch) =>
    setCategories((items) =>
      items.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    );
  const addCategory = (data) =>
    setCategories((items) => [
      ...items,
      { ...data, id: `CAT-NEW-${String(items.length + 1).padStart(2, "0")}` },
    ]);
  const value = useMemo(
    () => ({
      astrologers,
      categories,
      updateAstrologer,
      addAstrologer,
      updateCategory,
      addCategory,
    }),
    [astrologers, categories],
  );
  return (
    <AstroContext.Provider value={value}>{children}</AstroContext.Provider>
  );
}
export const useAstro = () => useContext(AstroContext);
