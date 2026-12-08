import { useState } from "react";
import { BrowserRouter, Route, Routes, useParams } from "react-router-dom";

import AdminLayout from "../layout/AdminLayout";

// Dashboard & Users
import Dashboard from "../pages/Dashboard/Dashboard";
import Users from "../pages/Users/Users";
import UserProfile from "../pages/Users/UserProfile";

// Astrologers
import {
  initialAstrologers,
  initialCategories,
} from "../pages/Astrologers/data/mockData";
import Astrologers from "../pages/Astrologers/Astrologers";
import AstrologerProfile from "../pages/Astrologers/AstrologerProfile";
import ReviewApplication from "../pages/Astrologers/ReviewApplication";
import AddAstrologer from "../pages/Astrologers/AddAstrologer";
import Categories from "../pages/AstrologerCategories/Categories";
import CategoryForm from "../pages/AstrologerCategories/CategoryForm";

// Pandits
import { initialPandits } from "../pages/Pandits/data/mockData";
import Pandits from "../pages/Pandits/Pandits";
import AddPandit from "../pages/Pandits/AddPandit";
import PanditProfile from "../pages/Pandits/PanditProfile";

// Temples
import { initialTemples } from "../pages/Temples/data/templesData";
import Temples from "../pages/Temples/Temples";
import AddTemple from "../pages/Temples/AddTemple";
import TempleProfile from "../pages/Temples/TempleProfile";

function CategoryFormRoute(props) {
  const { categoryId } = useParams();
  return (
    <CategoryForm
      key={categoryId || "new"}
      {...props}
      categoryId={categoryId}
    />
  );
}

function AppRoutes() {
  const [astrologers, setAstrologers] = useState(initialAstrologers);
  const [categories, setCategories] = useState(initialCategories);
  const [pandits, setPandits] = useState(initialPandits);
  const [temples, setTemples] = useState(initialTemples);

  function updateAstrologer(id, updates) {
    setAstrologers((current) =>
      current.map((astrologer) =>
        astrologer.id === id ? { ...astrologer, ...updates } : astrologer,
      ),
    );
  }

  function addAstrologer(data) {
    setAstrologers((current) => [
      {
        ...data,
        id: `AST-${2100 + current.length}`,
        avatar: (data.name || "NA")
          .split(/\s+/)
          .slice(0, 2)
          .map((part) => part[0])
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
      ...current,
    ]);
  }

  function updateCategory(id, updates) {
    setCategories((current) =>
      current.map((category) =>
        category.id === id ? { ...category, ...updates } : category,
      ),
    );
  }

  function addCategory(data) {
    setCategories((current) => [
      ...current,
      {
        ...data,
        id: `CAT-NEW-${String(current.length + 1).padStart(2, "0")}`,
      },
    ]);
  }

  function addPandit(pandit) {
    setPandits((current) => [pandit, ...current]);
  }

  function updatePandit(id, updates) {
    setPandits((current) =>
      current.map((pandit) =>
        pandit.id === id ? { ...pandit, ...updates } : pandit,
      ),
    );
  }

  function addTemple(temple) {
    setTemples((current) => [
      ...current,
      {
        ...temple,
        id: `TMP-${301 + current.length}`,
        initials: temple.name
          .split(/\s+/)
          .slice(0, 2)
          .map((part) => part[0])
          .join("")
          .toUpperCase(),
        status: temple.active ? "Active Partner" : "Draft",
        kyc: temple.verified ? "Verified" : "Pending",
      },
    ]);
  }

  function updateTemple(id, updates) {
    setTemples((current) =>
      current.map((temple) =>
        temple.id === id ? { ...temple, ...updates } : temple,
      ),
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AdminLayout />}>
          <Route index element={<Dashboard />} />

          <Route path="users" element={<Users />} />
          <Route path="users/:userId" element={<UserProfile />} />

          <Route
            path="astrologers"
            element={<Astrologers astrologers={astrologers} />}
          />
          <Route
            path="astrologers/new"
            element={
              <AddAstrologer
                categories={categories}
                addAstrologer={addAstrologer}
              />
            }
          />
          <Route
            path="astrologers/:astrologerId/review"
            element={
              <ReviewApplication
                astrologers={astrologers}
                updateAstrologer={updateAstrologer}
              />
            }
          />
          <Route
            path="astrologers/:astrologerId"
            element={
              <AstrologerProfile
                astrologers={astrologers}
                categories={categories}
                updateAstrologer={updateAstrologer}
              />
            }
          />

          <Route
            path="astrologer-categories"
            element={
              <Categories
                categories={categories}
                astrologers={astrologers}
                updateCategory={updateCategory}
              />
            }
          />
          <Route
            path="astrologer-categories/new"
            element={
              <CategoryFormRoute
                categories={categories}
                addCategory={addCategory}
                updateCategory={updateCategory}
              />
            }
          />
          <Route
            path="astrologer-categories/:categoryId/edit"
            element={
              <CategoryFormRoute
                categories={categories}
                addCategory={addCategory}
                updateCategory={updateCategory}
              />
            }
          />

          <Route
            path="pandits"
            element={<Pandits pandits={pandits} />}
          />
          <Route
            path="pandits/new"
            element={<AddPandit addPandit={addPandit} />}
          />
          <Route
            path="pandits/:panditId"
            element={
              <PanditProfile
                pandits={pandits}
                updatePandit={updatePandit}
              />
            }
          />

          <Route
            path="temples"
            element={<Temples temples={temples} />}
          />
          <Route
            path="temples/new"
            element={<AddTemple addTemple={addTemple} />}
          />
          <Route
            path="temples/:templeId"
            element={
              <TempleProfile
                temples={temples}
                updateTemple={updateTemple}
              />
            }
          />
          <Route path="*" element={<Dashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
