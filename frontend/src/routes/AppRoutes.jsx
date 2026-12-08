
import { BrowserRouter, Route, Routes } from "react-router-dom";

import AdminLayout from "../layout/AdminLayout";

// Dashboard & Users
import Dashboard from "../pages/Dashboard/Dashboard";
import Users from "../pages/Users/Users";
import UserProfile from "../pages/Users/UserProfile";

// Astrologers
import { AstrologersProvider } from "../pages/Astrologers/AstrologersContext";
import Astrologers from "../pages/Astrologers/Astrologers";
import AstrologerProfile from "../pages/Astrologers/AstrologerProfile";
import ReviewApplication from "../pages/Astrologers/ReviewApplication";
import AddAstrologer from "../pages/Astrologers/AddAstrologer";
import Categories from "../pages/AstrologerCategories/Categories";
import CategoryForm from "../pages/AstrologerCategories/CategoryForm";

// Pandits
import { PanditsProvider } from "../pages/Pandits/PanditsContext";
import Pandits from "../pages/Pandits/Pandits";
import AddPandit from "../pages/Pandits/AddPandit";
import PanditProfile from "../pages/Pandits/PanditProfile";

// Temples
import { TemplesProvider } from "../pages/Temples/TemplesContext";
import Temples from "../pages/Temples/Temples";
import AddTemple from "../pages/Temples/AddTemple";
import TempleProfile from "../pages/Temples/TempleProfile";

function AppRoutes() {
  return (
    <BrowserRouter>
      <AstrologersProvider>
        <PanditsProvider>
          <TemplesProvider>
            <Routes>
              <Route element={<AdminLayout />}>
                {/* Dashboard */}
                <Route index element={<Dashboard />} />

                {/* Users */}
                <Route path="users" element={<Users />} />
                <Route path="users/:userId" element={<UserProfile />} />

                {/* Astrologers */}
                <Route path="astrologers" element={<Astrologers />} />
                <Route path="astrologers/new" element={<AddAstrologer />} />
                <Route
                  path="astrologers/:astrologerId/review"
                  element={<ReviewApplication />}
                />
                <Route
                  path="astrologers/:astrologerId"
                  element={<AstrologerProfile />}
                />

                {/* Astrologer Categories */}
                <Route
                  path="astrologer-categories"
                  element={<Categories />}
                />
                <Route
                  path="astrologer-categories/new"
                  element={<CategoryForm />}
                />
                <Route
                  path="astrologer-categories/:categoryId/edit"
                  element={<CategoryForm />}
                />

                {/* Pandits */}
                <Route path="pandits" element={<Pandits />} />
                <Route path="pandits/new" element={<AddPandit />} />
                <Route
                  path="pandits/:panditId"
                  element={<PanditProfile />}
                />

                {/* Temples */}
                <Route path="temples" element={<Temples />} />
                <Route path="temples/new" element={<AddTemple />} />
                <Route
                  path="temples/:templeId"
                  element={<TempleProfile />}
                />
                {/* Fallback */}
                <Route path="*" element={<Dashboard />} />
              </Route>
            </Routes>
          </TemplesProvider>
        </PanditsProvider>
      </AstrologersProvider>
    </BrowserRouter>
  );
}

export default AppRoutes;
