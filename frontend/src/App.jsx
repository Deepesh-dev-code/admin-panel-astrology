import { useState } from "react";
import AppRoutes from "./routes/AppRoutes";
import {
  initialAstrologers,
  initialCategories,
} from "./pages/Astrologers/data/mockData";
import { initialPandits } from "./pages/Pandits/data/mockData";
import { initialTemples } from "./pages/Temples/data/templesData";
import { initialPujas } from "./pages/Puja/data/pujaData";
import "./App.css";

function App() {
  const [astrologers, setAstrologers] = useState(initialAstrologers);
  const [categories, setCategories] = useState(initialCategories);
  const [pandits, setPandits] = useState(initialPandits);
  const [temples, setTemples] = useState(initialTemples);
  const [pujas, setPujas] = useState(initialPujas);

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
      pujas={pujas}
      setPujas={setPujas}
    />
  );
}

export default App;