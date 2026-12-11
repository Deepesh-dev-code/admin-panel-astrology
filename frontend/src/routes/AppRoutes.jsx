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

// Puja & rituals
import Puja from "../pages/Puja/Puja";
import AddPuja from "../pages/Puja/AddPuja";

// Store & orders
import Products from "../pages/Products/Products";
import Orders from "../pages/Orders/Orders";
import Payments from "../pages/Payments/Payments";
import Wallet from "../pages/Wallet/Wallet";
import Refunds from "../pages/Refunds/Refunds";
import Commission from "../pages/Commission/Commission";
import Payouts from "../pages/Payouts/Payouts";
import Banners from "../pages/Banners/Banners";
import Coupons from "../pages/Coupons/Coupons";
import BirthdayWishes from "../pages/BirthdayWishes/BirthdayWishes";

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
  pujas,
  setPujas,
}) {
  return (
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

        <Route path="pandits" element={<Pandits pandits={pandits} />} />
        <Route
          path="pandits/new"
          element={<AddPandit setPandits={setPandits} />}
        />
        <Route
          path="pandits/:panditId"
          element={<PanditProfile pandits={pandits} setPandits={setPandits} />}
        />

        <Route path="temples" element={<Temples temples={temples} />} />
        <Route
          path="temples/new"
          element={<AddTemple setTemples={setTemples} />}
        />
        <Route
          path="temples/:templeId"
          element={<TempleProfile temples={temples} setTemples={setTemples} />}
        />
        <Route path="puja" element={<Puja pujas={pujas} />} />
        <Route path="puja/new" element={<AddPuja setPujas={setPujas} />} />

        <Route path="products" element={<Products />} />
        <Route path="orders" element={<Orders />} />
        <Route path="payments" element={<Payments />} />
        <Route path="wallet" element={<Wallet />} />
        <Route path="refunds" element={<Refunds />} />
        <Route path="commission" element={<Commission />} />
        <Route path="payouts" element={<Payouts />} />
        <Route path="banners" element={<Banners />} />
        <Route path="coupons" element={<Coupons />} />
        <Route path="birthday-wishes" element={<BirthdayWishes />} />
        <Route path="*" element={<Dashboard />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
