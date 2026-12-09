import { Route, Routes, useParams } from "react-router-dom";

import AdminLayout from "../layout/AdminLayout";

// Dashboard & Users
import Dashboard from "../pages/Dashboard/Dashboard";
import Users from "../pages/Users/Users";
import UserProfile from "../pages/Users/UserProfile";

// Astrologers
import Astrologers from "../pages/Astrologers/Astrologers";
import AstrologerProfile from "../pages/Astrologers/AstrologerProfile";
import ReviewApplication from "../pages/Astrologers/ReviewApplication";
import AddAstrologer from "../pages/Astrologers/AddAstrologer";
import Categories from "../pages/AstrologerCategories/Categories";
import CategoryForm from "../pages/AstrologerCategories/CategoryForm";

// Pandits
import Pandits from "../pages/Pandits/Pandits";
import AddPandit from "../pages/Pandits/AddPandit";
import PanditProfile from "../pages/Pandits/PanditProfile";

// Temples
import Temples from "../pages/Temples/Temples";
import AddTemple from "../pages/Temples/AddTemple";
import TempleProfile from "../pages/Temples/TempleProfile";

// Reuse the category form for add and edit URLs by forwarding the route ID.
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

function AppRoutes({
  astrologers,
  setAstrologers,
  categories,
  setCategories,
  pandits,
  setPandits,
  temples,
  setTemples,
}) {
  return (
    <Routes>
      {/* Keep all admin pages inside the shared shell and preserve their URLs. */}
        <Route element={<AdminLayout />}>
          {/* Dashboard and user pages */}
          <Route index element={<Dashboard />} />

          <Route path="users" element={<Users />} />
          <Route path="users/:userId" element={<UserProfile />} />

          {/* Astrologer profiles and application review */}
          <Route
            path="astrologers"
            element={<Astrologers astrologers={astrologers} />}
          />
          <Route
            path="astrologers/new"
            element={
              <AddAstrologer
                categories={categories}
                setAstrologers={setAstrologers}
              />
            }
          />
          <Route
            path="astrologers/:astrologerId/review"
            element={
              <ReviewApplication
                astrologers={astrologers}
                setAstrologers={setAstrologers}
              />
            }
          />
          <Route
            path="astrologers/:astrologerId"
            element={
              <AstrologerProfile
                astrologers={astrologers}
                categories={categories}
                setAstrologers={setAstrologers}
              />
            }
          />

          {/* Categories share the same state as astrologer profiles. */}
          <Route
            path="astrologer-categories"
            element={
              <Categories
                categories={categories}
                astrologers={astrologers}
                setCategories={setCategories}
              />
            }
          />
          <Route
            path="astrologer-categories/new"
            element={
              <CategoryFormRoute
                categories={categories}
                setCategories={setCategories}
              />
            }
          />
          <Route
            path="astrologer-categories/:categoryId/edit"
            element={
              <CategoryFormRoute
                categories={categories}
                setCategories={setCategories}
              />
            }
          />

          {/* Pandit records are managed independently. */}
          <Route
            path="pandits"
            element={<Pandits pandits={pandits} />}
          />
          <Route
            path="pandits/new"
            element={<AddPandit setPandits={setPandits} />}
          />
          <Route
            path="pandits/:panditId"
            element={
              <PanditProfile
                pandits={pandits}
                setPandits={setPandits}
              />
            }
          />

          {/* Temple records are managed independently. */}
          <Route
            path="temples"
            element={<Temples temples={temples} />}
          />
          <Route
            path="temples/new"
            element={<AddTemple setTemples={setTemples} />}
          />
          <Route
            path="temples/:templeId"
            element={
              <TempleProfile
                temples={temples}
                setTemples={setTemples}
              />
            }
          />
          <Route path="*" element={<Dashboard />} />
        </Route>
    </Routes>
  );
}

export default AppRoutes;
