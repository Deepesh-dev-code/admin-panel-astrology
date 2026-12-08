import { BrowserRouter, Route, Routes } from "react-router-dom";
import AdminLayout from "../layout/AdminLayout";
import Dashboard from "../pages/Dashboard/Dashboard";
import Users from "../pages/Users/Users";
import UserProfile from "../pages/Users/UserProfile";
import { AstrologersProvider } from "../pages/Astrologers/AstrologersContext";
import Astrologers from "../pages/Astrologers/Astrologers";
import AstrologerProfile from "../pages/Astrologers/AstrologerProfile";
import ReviewApplication from "../pages/Astrologers/ReviewApplication";
import AddAstrologer from "../pages/Astrologers/AddAstrologer";
import Categories from "../pages/AstrologerCategories/Categories";
import CategoryForm from "../pages/AstrologerCategories/CategoryForm";
function AppRoutes(){return <BrowserRouter><AstrologersProvider><Routes><Route element={<AdminLayout/>}><Route index element={<Dashboard/>}/><Route path="users" element={<Users/>}/><Route path="users/:userId" element={<UserProfile/>}/><Route path="astrologers" element={<Astrologers/>}/><Route path="astrologers/new" element={<AddAstrologer/>}/><Route path="astrologers/:astrologerId/review" element={<ReviewApplication/>}/><Route path="astrologers/:astrologerId" element={<AstrologerProfile/>}/><Route path="astrologer-categories" element={<Categories/>}/><Route path="astrologer-categories/new" element={<CategoryForm/>}/><Route path="astrologer-categories/:categoryId/edit" element={<CategoryForm/>}/><Route path="*" element={<Dashboard/>}/></Route></Routes></AstrologersProvider></BrowserRouter>}
export default AppRoutes;
