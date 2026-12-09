import { useState } from "react";
import AppRoutes from "./routes/AppRoutes";
import {
  initialAstrologers,
  initialCategories,
} from "./pages/Astrologers/data/mockData";
import { initialPandits } from "./pages/Pandits/data/mockData";
import { initialTemples } from "./pages/Temples/data/templesData";
import "./App.css";

function App() {
  // Shared records live here; page components own their add and update handlers.
  const [astrologers, setAstrologers] = useState(initialAstrologers);
  const [categories, setCategories] = useState(initialCategories);
  const [pandits, setPandits] = useState(initialPandits);
  const [temples, setTemples] = useState(initialTemples);

  // Supply each route with only the collection and setter it needs.
  return (
    <AppRoutes
      astrologers={astrologers}
      setAstrologers={setAstrologers}
      categories={categories}
      setCategories={setCategories}
      pandits={pandits}
      setPandits={setPandits}
      temples={temples}
      setTemples={setTemples}
    />
  );
}

export default App;