import { Bell, ChevronDown, Menu } from "lucide-react";

function Header({ mobileMenuOpen, onMenuClick }) {
  return (
    <header className="sticky top-0 z-[4] flex h-[61px] items-center justify-between border-b border-[#eae6df] bg-[#fbfaf8] px-[27px] max-[820px]:h-[54px] max-[820px]:px-[17px] max-[560px]:px-3">
      {/* Mobile navigation trigger and ecosystem label. */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Open navigation menu"
          aria-controls="mobile-primary-navigation"
          aria-expanded={mobileMenuOpen}
          onClick={onMenuClick}
          className="hidden size-9 cursor-pointer place-items-center rounded-[10px] border border-[#eae6df] bg-white text-[#504c45] transition-colors hover:bg-[#f7f5f0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0ad20] max-[820px]:grid"
        >
          <Menu size={19} aria-hidden="true" />
        </button>
        <div className="flex items-center gap-2 rounded-[20px] border border-[#eeeae3] bg-white px-[11px] py-1.5 text-[10px] text-[#5e5a54] max-[560px]:gap-[5px] max-[560px]:px-2 max-[560px]:text-[8px]">
          <span className="inline-block size-[6px] rounded-full bg-[#f0ad20]" />
          <span>AstroMul Ecosystem</span>
          <span className="text-[#aaa59d] max-[560px]:hidden">•</span>
          <span className="text-[#96918a] max-[560px]:hidden">
            Centralized Controller
          </span>
        </div>
      </div>
      {/* Admin actions and account identity. */}
      <div className="flex items-center gap-[9px]">
        <button
          className="relative grid size-8 place-items-center rounded-full border border-[#eeeae3] bg-white text-[#504c45]"
          type="button"
          aria-label="Notifications"
        >
          <Bell size={16} />
          <span className="absolute -top-1 -right-[3px] grid size-[14px] place-items-center rounded-full bg-[#f0ad20] text-[8px] font-bold text-white">
            8
          </span>
        </button>
        <div className="grid size-[29px] place-items-center rounded-full bg-[#222] text-[9px] font-bold text-white">
          AD
        </div>
        <div className="grid gap-0.5 text-[10px] text-[#292722] max-[560px]:hidden">
          <strong>Admin</strong>
          <span className="text-[9px] text-[#88847d]">Platform Controller</span>
        </div>
        <ChevronDown className="hidden text-[#858078]" size={14} />
      </div>
    </header>
  );
}

export default Header;
