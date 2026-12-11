import {
  ArrowUpRight,
  BarChart3,
  Bell,
  BookOpenText,
  Cake,
  ChartNoAxesColumn,
  Compass,
  CreditCard,
  FileText,
  Flame,
  LayoutDashboard,
  Landmark,
  Percent,
  RotateCcw,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Tag,
  Ticket,
  TriangleAlert,
  Users,
  UserRound,
  Wallet,
  Boxes,
  CalendarDays,
  Headphones,
  PanelsTopLeft,
  BadgeCheck,
  X,
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";

// Sidebar groups define labels, icons, and the existing navigable destinations.
const groups = [
  {
    label: "OVERVIEW",
    items: [{ label: "Dashboard", icon: LayoutDashboard, to: "/" }],
  },
  {
    label: "USER & SERVICE MANAGEMENT",
    items: [
      { label: "Users", icon: Users, to: "/users" },
      { label: "Astrologers", icon: Sparkles, to: "/astrologers" },
      { label: "Pandits", icon: UserRound, to: "/pandits" },
      { label: "Temples", icon: Landmark, to: "/temples" },
      { label: "Puja", icon: Flame, to: "/puja" },
    ],
  },
  {
    label: "STORE & ORDERS",
    items: [
      { label: "Products", icon: Boxes, to: "/products" },
      { label: "Orders", icon: ShoppingBag, to: "/orders" },
    ],
  },
  {
    label: "FINANCE & PAYMENTS",
    items: [
      { label: "Payments", icon: CreditCard, to: "/payments" },
      { label: "Wallet", icon: Wallet, to: "/wallet" },
      { label: "Refund", icon: RotateCcw, to: "/refunds" },
      { label: "Commission", icon: Percent, to: "/commission" },
      { label: "Payout", icon: ArrowUpRight, to: "/payouts" },
    ],
  },
  {
    label: "MARKETING & ENGAGEMENT",
    items: [
      { label: "Coupons & Offers", icon: Ticket, to: "/coupons" },
      //{ label: "Offers", icon: Tag },
      { label: "Birthday Wishes", icon: Cake, to: "/birthday-wishes" },
      { label: "Banners", icon: PanelsTopLeft, to: "/banners" },
    ],
  },
  {
    label: "CONTENT MANAGEMENT",
    items: [
      { label: "Content", icon: FileText },
      { label: "Blogs", icon: BookOpenText },
      { label: "Horoscope", icon: Compass },
      { label: "Panchang", icon: CalendarDays },
    ],
  },
  {
    label: "COMMUNICATION & SUPPORT",
    items: [
      { label: "Notifications", icon: Bell },
      { label: "Reviews", icon: Star },
      { label: "Complaints", icon: TriangleAlert },
      { label: "Support", icon: Headphones },
    ],
  },
  {
    label: "VERIFICATION & INSIGHTS",
    items: [
      { label: "KYC", icon: BadgeCheck },
      { label: "Verification", icon: ShieldCheck },
      { label: "Reports", icon: ChartNoAxesColumn },
      { label: "Analytics", icon: BarChart3 },
    ],
  },
  { label: "SETTINGS", items: [{ label: "Settings", icon: Settings }] },
];

function Sidebar({ isOpen, onClose }) {
  const { pathname } = useLocation();
  // Keep the Astrologers navigation item active across its category management routes.
  // Drawer visibility changes only at the mobile breakpoint.
  const drawerState = isOpen
    ? "max-[820px]:translate-x-0 max-[820px]:visible"
    : "max-[820px]:-translate-x-full max-[820px]:invisible";

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-[5] flex w-[286px] flex-col overflow-y-auto border-r border-[#eeeae2] bg-white px-[23px] pt-[27px] pb-6 transition-transform duration-300 ease-in-out max-[1100px]:w-[245px] max-[1100px]:px-4 max-[820px]:z-20 max-[820px]:h-full max-[820px]:max-h-none max-[820px]:w-[286px] max-[820px]:max-w-[85vw] max-[820px]:border-b-0 max-[820px]:px-[17px] ${drawerState}`}
    >
      {/* Brand header and drawer close control. */}
      <a
        onClick={onClose}
        className="mx-[10px] mb-7 flex items-center gap-[13px] text-[#242321] no-underline max-[820px]:m-0 max-[820px]:mb-6"
        href="/"
        aria-label="AstroMul Admin Controller"
      >
        <img
          className="size-[42px] flex-[0_0_42px] rounded-full border border-[#f3bb4d] object-contain max-[820px]:size-[35px] max-[820px]:flex-[0_0_35px]"
          src="/images/astromul-logo.webp"
          alt="AstroMul zodiac logo"
        />
        <span className="grid gap-px">
          <strong className="text-[19px] tracking-[-.5px] max-[820px]:text-base">
            AstroMul
          </strong>
          <small className="text-[13px] text-[#88847d]">Admin</small>
        </span>
      </a>
      <button
        type="button"
        aria-label="Close navigation menu"
        onClick={onClose}
        className="absolute top-5 right-4 hidden size-9 cursor-pointer place-items-center rounded-[10px] border border-[#eae6df] bg-white text-[#504c45] transition-colors hover:bg-[#f7f5f0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0ad20] max-[820px]:grid"
      >
        <X size={18} aria-hidden="true" />
      </button>
      <nav
        id="mobile-primary-navigation"
        className="flex flex-col gap-[19px]"
        aria-label="Main navigation"
      >
        {/* Route links and non-routed placeholder items share the same groups. */}
        {groups.map((group) => (
          <div className="nav-group" key={group.label}>
            <p className="mb-[7px] ml-[14px] text-[10px] font-bold tracking-[.045em] text-[#99958e]">
              {group.label}
            </p>
            {group.items.map(({ label, icon: Icon, to }) =>
              to ? (
                <NavLink
                  className={({ isActive }) => {
                    const sectionActive =
                      isActive ||
                      (to === "/astrologers" &&
                        pathname.startsWith("/astrologer-categories"));

                    const baseClasses =
                      "flex min-h-[39px] items-center gap-[14px] rounded-[13px] px-[14px] text-[14px] no-underline transition-colors duration-150";

                    // Active items retain their yellow background even while hovered.
                    return sectionActive
                      ? `${baseClasses} bg-[#f3ad1d] font-semibold text-[#17140e] hover:bg-[#f3ad1d] hover:text-[#17140e]`
                      : `${baseClasses} text-[#77736c] hover:bg-[#f7f5f0] hover:text-[#292722]`;
                  }}
                  to={to}
                  key={label}
                  end={to === "/"}
                  onClick={onClose}
                >
                  <Icon size={18} strokeWidth={2} aria-hidden="true" />
                  <span>{label}</span>
                </NavLink>
              ) : (
                <div
                  className="flex min-h-[39px] items-center gap-[14px] rounded-[13px] px-[14px] text-[14px] text-[#77736c] transition-colors duration-150 hover:bg-[#f7f5f0] hover:text-[#292722]"
                  key={label}
                >
                  <Icon size={18} strokeWidth={2} aria-hidden="true" />
                  <span>{label}</span>
                </div>
              ),
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
