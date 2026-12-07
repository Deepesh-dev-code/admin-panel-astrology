import Header from "./Header";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#f8f6f2]">
      <Sidebar />
      <div className="min-h-screen ml-[286px] max-[1100px]:ml-[245px] max-[820px]:ml-0">
        <Header />
        {children ?? <Outlet />}
      </div>
    </div>
  );
}

export default AdminLayout;
