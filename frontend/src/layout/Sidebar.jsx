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
  LayoutGrid,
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
} from "lucide-react";
import { NavLink } from "react-router-dom";

const groups = [
  {
    label: "OVERVIEW",
    items: [{ label: "Dashboard", icon: LayoutDashboard, to: "/" }],
  },
  {
    label: "USER & SERVICE MANAGEMENT",
    items: [
      { label: "Users", icon: Users, to: "/users" },
      { label: "Astrologers", icon: Sparkles },
      { label: "Astrologer Categories", icon: LayoutGrid },
      { label: "Pandits", icon: UserRound },
      { label: "Temples", icon: Landmark },
      { label: "Puja", icon: Flame },
    ],
  },
  {
    label: "STORE & ORDERS",
    items: [
      { label: "Products", icon: Boxes },
      { label: "Orders", icon: ShoppingBag },
    ],
  },
  {
    label: "FINANCE & PAYMENTS",
    items: [
      { label: "Payments", icon: CreditCard },
      { label: "Wallet", icon: Wallet },
      { label: "Refund", icon: RotateCcw },
      { label: "Commission", icon: Percent },
      { label: "Payout", icon: ArrowUpRight },
    ],
  },
  {
    label: "MARKETING & ENGAGEMENT",
    items: [
      { label: "Coupons", icon: Ticket },
      { label: "Offers", icon: Tag },
      { label: "Birthday Wishes", icon: Cake },
      { label: "Banners", icon: PanelsTopLeft },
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

function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-[5] flex w-[286px] flex-col overflow-y-auto border-r border-[#eeeae2] bg-white px-[23px] pt-[27px] pb-6 max-[1100px]:w-[245px] max-[1100px]:px-4 max-[820px]:static max-[820px]:h-auto max-[820px]:max-h-none max-[820px]:w-full max-[820px]:overflow-visible max-[820px]:border-r-0 max-[820px]:border-b max-[820px]:p-3 max-[820px]:px-[17px]">
      <a className="mx-[10px] mb-7 flex items-center gap-[13px] text-[#242321] no-underline max-[820px]:m-0" href="/" aria-label="AstroMul Admin Controller">
        <span className="grid size-[42px] flex-[0_0_42px] place-items-center rounded-full border border-[#f3bb4d] text-[31px] leading-none text-[#e8a21b] max-[820px]:size-[35px] max-[820px]:flex-[0_0_35px] max-[820px]:text-[26px]">☼</span>
        <span className="grid gap-px">
          <strong className="text-[19px] tracking-[-.5px] max-[820px]:text-base">AstroMul</strong>
          <small className="text-[13px] text-[#88847d]">Admin Controller</small>
        </span>
      </a>
      <nav className="flex flex-col gap-[19px] max-[820px]:hidden" aria-label="Main navigation">
        {groups.map((group) => (
          <div className="nav-group" key={group.label}>
            <p className="mb-[7px] ml-[14px] text-[10px] font-bold tracking-[.045em] text-[#99958e]">{group.label}</p>
            {group.items.map(({ label, icon: Icon, to }) => (
              to ? (
                <NavLink
                  className={({ isActive }) => `flex min-h-[39px] items-center gap-[14px] rounded-[13px] px-[14px] text-[14px] text-[#77736c] no-underline transition-colors duration-150 hover:bg-[#f7f5f0] hover:text-[#292722]${isActive ? " bg-[#f3ad1d] font-semibold text-[#17140e] hover:bg-[#f3ad1d] hover:text-[#17140e]" : ""}`}
                  to={to}
                  key={label}
                  end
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
              )
            ))}
          </div>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
