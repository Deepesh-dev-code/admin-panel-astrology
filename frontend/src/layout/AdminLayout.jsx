import Header from "./Header";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";
import { useState } from "react";

function AdminLayout({ children }) {
  // Controls the responsive navigation drawer on smaller screens.
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f8f6f2]">
      {/* Backdrop closes the mobile drawer when tapped. */}
      {mobileMenuOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-[19] hidden cursor-pointer border-0 bg-black/40 p-0 max-[820px]:block"
        />
      )}
      <Sidebar
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
      {/* Responsive page column with persistent header and routed content. */}
      <div className="min-h-screen ml-[286px] max-[1100px]:ml-[245px] max-[820px]:ml-0">
        <Header
          mobileMenuOpen={mobileMenuOpen}
          onMenuClick={() => setMobileMenuOpen(true)}
        />
        {children ?? <Outlet />}
      </div>
    </div>
  );
}

export default AdminLayout;
