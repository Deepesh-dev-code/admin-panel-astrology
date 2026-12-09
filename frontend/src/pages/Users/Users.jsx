import { useEffect, useRef, useState } from "react";
import {
  CalendarDays,
  Download,
  Search,
  Shield,
  Sparkles,
  UserRoundPlus,
  Users as UsersIcon,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Badge from "../../components/common/Badge";
import Card from "../../components/common/Card";
import { usersData } from "./data/usersData";

const stats = [
  {
    label: "Total Users",
    value: "1,42,850",
    icon: UsersIcon,
    tone: "bg-[#fff5e2] text-[#eda314]",
  },
  {
    label: "Active Users (30 Days)",
    value: "68,420",
    icon: Sparkles,
    tone: "bg-[#f0efff] text-[#7056f5]",
  },
  {
    label: "New This Month",
    value: "3,240",
    icon: UserRoundPlus,
    tone: "bg-[#e8f7ef] text-[#159d66]",
  },
  {
    label: "Suspended",
    value: "64",
    icon: Shield,
    tone: "bg-[#fff0ec] text-[#e85a3c]",
  },
];

const tabs = ["All Users", "Active", "Suspended"];
const numberFormat = new Intl.NumberFormat("en-IN");
const csvHeaders = [
  "User name",
  "User ID",
  "Mobile",
  "City",
  "Consultations",
  "Pujas / Orders",
  "Wallet balance (INR)",
  "Status",
];
const csvFields = [
  "name",
  "id",
  "mobile",
  "city",
  "consultations",
  "otherActivity",
  "wallet",
  "status",
];

// Convert a user's name to the initials used in the avatar.
function initials(name) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function Users() {
  // List filters, search text, and viewport-measured page size.
  const [statusFilter, setStatusFilter] = useState("All Users");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(1);
  const navigate = useNavigate();
  const pageSizeRef = useRef(1);
  const pageRef = useRef(null);
  const toolbarRef = useRef(null);
  const tableHeadRef = useRef(null);
  const footerRef = useRef(null);
  const rowRef = useRef(null);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredUsers = usersData.filter((user) => {
    const matchesStatus =
      statusFilter === "All Users" || user.status === statusFilter;
    const matchesQuery =
      !normalizedQuery ||
      `${user.name} ${user.mobile} ${user.id}`
        .toLowerCase()
        .includes(normalizedQuery);
    return matchesStatus && matchesQuery;
  });

  useEffect(() => {
    // Fit as many complete user rows as the current viewport allows.
    const recalculatePageSize = () => {
      const panel = pageRef.current;
      const toolbar = toolbarRef.current;
      const tableHead = tableHeadRef.current;
      const footer = footerRef.current;
      const row = rowRef.current;
      if (!panel || !toolbar || !tableHead || !footer || !row) return;

      const panelTop = panel.getBoundingClientRect().top;
      const footerHeight = footer.getBoundingClientRect().height;
      const toolbarHeight = toolbar.getBoundingClientRect().height;
      const tableHeadHeight = tableHead.getBoundingClientRect().height;
      const bottomPadding =
        Number.parseFloat(getComputedStyle(panel).paddingBottom) || 0;
      const availableRowSpace = Math.max(
        0,
        window.innerHeight -
          panelTop -
          toolbarHeight -
          tableHeadHeight -
          footerHeight -
          bottomPadding,
      );
      const measuredRowHeight = row.getBoundingClientRect().height;
      if (!measuredRowHeight) return;

      const nextPageSize = Math.max(
        1,
        Math.floor(availableRowSpace / measuredRowHeight),
      );
      if (pageSizeRef.current !== nextPageSize) {
        pageSizeRef.current = nextPageSize;
        setPageSize(nextPageSize);
        setPage(1);
      }
    };

    recalculatePageSize();
    const nodes = [
      pageRef.current,
      toolbarRef.current,
      tableHeadRef.current,
      footerRef.current,
      rowRef.current,
    ].filter(Boolean);
    const observer = new ResizeObserver(recalculatePageSize);
    nodes.forEach((node) => observer.observe(node));
    window.addEventListener("resize", recalculatePageSize);
    window.visualViewport?.addEventListener("resize", recalculatePageSize);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", recalculatePageSize);
      window.visualViewport?.removeEventListener("resize", recalculatePageSize);
    };
  }, []);

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const visibleUsers = filteredUsers.slice(startIndex, startIndex + pageSize);
  const firstShown = filteredUsers.length ? startIndex + 1 : 0;
  const lastShown = Math.min(startIndex + pageSize, filteredUsers.length);

  // Download the currently filtered user records as CSV.
  function exportCsv() {
    const escapeCsv = (value) => `"${String(value).replaceAll('"', '""')}"`;
    const rows = [
      csvHeaders,
      ...filteredUsers.map((user) => csvFields.map((field) => user[field])),
    ];
    const csv = rows.map((row) => row.map(escapeCsv).join(",")).join("\r\n");
    const blobUrl = URL.createObjectURL(
      new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" }),
    );
    const anchor = document.createElement("a");
    anchor.href = blobUrl;
    anchor.download = "astromul-users.csv";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(blobUrl);
  }

  const pageWindowStart =
    totalPages <= 3 ? 1 : Math.min(Math.max(1, safePage - 1), totalPages - 2);
  const pageNumbers = Array.from(
    { length: Math.min(totalPages, 3) },
    (_, index) => pageWindowStart + index,
  );

  return (
    <main className="flex min-h-[calc(100vh-61px)] flex-col gap-[18px] bg-[#f8f6f2] px-[26px] pt-[25px] pb-[28px] min-[1500px]:gap-5 min-[1500px]:px-8 min-[1500px]:pt-[30px] max-[1100px]:px-[18px] max-[820px]:min-h-[calc(100vh-54px)] max-[820px]:px-[17px] max-[820px]:pt-[21px] max-[560px]:gap-[13px] max-[560px]:px-3 max-[560px]:pt-[18px]">
      {/* Users heading and current date details. */}
      <section className="flex min-h-16 items-center justify-between gap-5 max-[820px]:items-start max-[560px]:flex-col max-[560px]:gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-[9px] max-[560px]:flex-wrap">
            <h1 className="m-0 text-[24px] font-[650] tracking-[-.55px] text-[#302e2a] max-[560px]:text-[20px]">
              Users Management
            </h1>
            <span className="rounded-xl border border-[#f0bd4d] bg-[#fff5dd] px-[10px] py-[4px] text-[10px] font-semibold text-[#a66c00]">
              Admin
            </span>
          </div>
          <p className="mt-[7px] max-w-[700px] text-[14px] leading-[1.5] text-[#77736c] max-[560px]:text-[12px]">
            View and manage registered seekers, customer tiers, wallet balances,
            and consultation activity.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2 rounded-[9px] border border-[#eae5dc] bg-white px-3 py-2 text-[12px] text-[#5b574f] max-[820px]:text-[11px] max-[560px]:text-[10px]">
          <CalendarDays
            size={15}
            className="text-[#8d877d]"
            aria-hidden="true"
          />
          <span>Today: 16 Nov 2026</span>
          <span className="text-[#aaa49a]">•</span>
          <span className="text-[#89847c]">Kartik Shukla Saptami</span>
        </div>
      </section>

      {/* Responsive user statistics cards. */}
      <section
        className="grid grid-cols-4 gap-[13px] max-[820px]:grid-cols-2 max-[560px]:gap-[9px]"
        aria-label="User statistics"
      >
        {stats.map(({ label, value, icon: Icon, tone }) => (
          <Card
            key={label}
            className="flex min-h-[90px] items-center justify-between gap-2 p-[15px_16px] min-[1500px]:min-h-[102px] min-[1500px]:p-[18px_20px] max-[560px]:min-h-[76px] max-[560px]:p-3 max-[560px]:px-[10px]"
          >
            <div>
              <p className="mb-2 text-[9px] font-bold leading-[1.5] text-[#88837a] uppercase max-[560px]:text-[8px]">
                {label}
              </p>
              <strong className="text-[21px] font-[650] tracking-[-.45px] text-[#282724] max-[560px]:text-lg">
                {value}
              </strong>
            </div>
            <span
              className={`grid size-[38px] shrink-0 place-items-center rounded-[12px] max-[560px]:size-[30px] ${tone}`}
            >
              <Icon size={20} strokeWidth={2} />
            </span>
          </Card>
        ))}
      </section>

      <section
        ref={pageRef}
        className="overflow-hidden rounded-[14px] border border-[#e8e2d8] bg-white shadow-[0_2px_6px_rgb(0_0_0_/_7%)]"
      >
        {/* Status tabs, search field, and CSV export action. */}
        <div
          ref={toolbarRef}
          className="flex min-h-[68px] items-center justify-between gap-4 border-b border-[#eee9e1] px-5 py-3 max-[820px]:flex-wrap max-[820px]:gap-3 max-[560px]:px-3"
        >
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter users by status"
          >
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={statusFilter === tab}
                onClick={() => {
                  setStatusFilter(tab);
                  setPage(1);
                }}
                className={`rounded-[12px] px-[17px] py-[10px] text-[13px] transition-colors max-[560px]:px-3 max-[560px]:py-2 max-[560px]:text-[11px] ${statusFilter === tab ? "bg-[#f3ad1d] font-semibold text-[#201a0d]" : "bg-[#f8f6f2] text-[#625e57] hover:bg-[#f1eee7]"}`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex min-w-0 flex-1 justify-end gap-2 max-[820px]:w-full max-[820px]:flex-none">
            <label className="flex min-w-0 w-full max-w-[360px] items-center gap-2 rounded-[11px] border border-[#e8e2d8] bg-[#faf9f6] px-3 py-[10px] text-[#8a857c] max-[820px]:max-w-none">
              <Search size={17} aria-hidden="true" />
              <span className="sr-only">
                Search by name, mobile, or user ID
              </span>
              <input
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setPage(1);
                }}
                className="w-full min-w-0 bg-transparent text-[12px] text-[#302e2a] outline-none placeholder:text-[#8a857c]"
                placeholder="Search name, mobile, or ID..."
              />
            </label>
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex shrink-0 items-center gap-2 rounded-[11px] border border-[#ded7ca] bg-white px-4 py-[10px] text-[12px] font-semibold text-[#292722] transition-colors hover:bg-[#faf8f3] max-[560px]:px-3"
            >
              <Download size={16} />
              Export List
            </button>
          </div>
        </div>

        {/* Scrollable user records and profile navigation. */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] table-fixed border-collapse text-left">
            <colgroup>
              <col className="w-[24%]" />
              <col className="w-[18%]" />
              <col className="w-[20%]" />
              <col className="w-[11%]" />
              <col className="w-[14%]" />
              <col className="w-[13%]" />
            </colgroup>
            <thead
              ref={tableHeadRef}
              className="bg-[#fbfaf8] text-[10px] font-bold tracking-[.04em] text-[#858077] uppercase"
            >
              <tr>
                <th className="px-5 py-[14px]">User</th>
                <th className="px-4 py-[14px]">Mobile &amp; City</th>
                <th className="px-4 py-[14px]">Bookings &amp; Orders</th>
                <th className="px-4 py-[14px]">Wallet</th>
                <th className="px-4 py-[14px]">Status</th>
                <th className="px-4 py-[14px] text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eee9e1]">
              {visibleUsers.length ? (
                visibleUsers.map((user, index) => (
                  <tr
                    key={user.id}
                    ref={index === 0 ? rowRef : undefined}
                    className="h-[69px]"
                  >
                    <td className="px-5 py-[10px]">
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`grid size-[38px] shrink-0 place-items-center rounded-full text-[12px] font-bold ${["bg-[#fff3d8] text-[#b77a00]", "bg-[#f0efff] text-[#654af0]", "bg-[#e6f7f2] text-[#008f7e]", "bg-[#fbe8f3] text-[#c51c67]"][index % 4]}`}
                        >
                          {initials(user.name)}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-semibold text-[#292722]">
                            {user.name}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#89847c]">
                            {user.id}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-[10px]">
                      <p className="text-[12px] text-[#302e2a]">
                        {user.mobile}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-[#89847c]">
                        {user.city}
                      </p>
                    </td>
                    <td className="px-4 py-[10px] text-[11px] text-[#5f5a52]">
                      {user.consultations}{" "}
                      {user.consultations === 1 ? "Consult" : "Consults"}{" "}
                      <span className="text-[#aaa49a]">•</span>{" "}
                      {user.otherActivity}
                    </td>
                    <td className="px-4 py-[10px] text-[13px] font-semibold text-[#292722]">
                      ₹{numberFormat.format(user.wallet)}
                    </td>
                    <td className="px-4 py-[10px]">
                      <Badge
                        tone={user.status === "Active" ? "green" : "rose"}
                        compact
                      >
                        {user.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-[10px] text-right">
                      <button
                        type="button"
                        onClick={() =>
                          navigate(
                            `/users/${encodeURIComponent(user.id.slice(1))}`,
                          )
                        }
                        className="rounded-[9px] border border-[#ded7ca] px-3 py-[7px] text-[11px] font-semibold text-[#514d46] transition-colors hover:bg-[#faf8f3]"
                      >
                        View <span aria-hidden="true">&gt;</span>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-5 py-12 text-center">
                    <p className="text-[14px] font-semibold text-[#45413b]">
                      No users found
                    </p>
                    <p className="mt-1 text-[12px] text-[#858077]">
                      Try a different name, mobile number, or user ID.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Result range and user list pagination. */}
        <div
          ref={footerRef}
          className="flex min-h-[58px] items-center justify-between gap-3 border-t border-[#eee9e1] px-5 py-3 max-[560px]:flex-col max-[560px]:items-start max-[560px]:px-3"
        >
          <p className="text-[11px] text-[#89847c]">
            Showing{" "}
            <strong className="font-semibold text-[#302e2a]">
              {firstShown}–{lastShown}
            </strong>{" "}
            of{" "}
            <strong className="font-semibold text-[#302e2a]">
              {numberFormat.format(filteredUsers.length)}
            </strong>{" "}
            registered users
          </p>
          <nav
            className="flex items-center gap-1.5"
            aria-label="User list pages"
          >
            <button
              type="button"
              aria-label="Previous page"
              disabled={safePage <= 1}
              onClick={() => setPage((value) => Math.max(1, value - 1))}
              className="grid size-8 place-items-center rounded-[9px] border border-[#e5ded2] text-[12px] text-[#625e57] disabled:cursor-not-allowed disabled:opacity-40"
            >
              ‹
            </button>
            {pageNumbers.map((pageNumber) => (
              <button
                key={pageNumber}
                type="button"
                aria-current={safePage === pageNumber ? "page" : undefined}
                onClick={() => setPage(pageNumber)}
                className={`grid size-8 place-items-center rounded-[9px] border text-[12px] ${safePage === pageNumber ? "border-[#f3ad1d] bg-[#f3ad1d] font-semibold text-[#21190a]" : "border-[#e5ded2] text-[#625e57] hover:bg-[#faf8f3]"}`}
              >
                {pageNumber}
              </button>
            ))}
            {pageWindowStart > 1 && (
              <span className="px-1 text-[12px] text-[#89847c]">…</span>
            )}
            {pageWindowStart + 2 < totalPages && (
              <>
                <span className="px-1 text-[12px] text-[#89847c]">…</span>
                <button
                  type="button"
                  onClick={() => setPage(totalPages)}
                  aria-current={safePage === totalPages ? "page" : undefined}
                  className={`grid h-8 min-w-8 place-items-center rounded-[9px] border px-1 text-[11px] ${safePage === totalPages ? "border-[#f3ad1d] bg-[#f3ad1d] font-semibold" : "border-[#e5ded2] text-[#625e57]"}`}
                >
                  {totalPages}
                </button>
              </>
            )}
            <button
              type="button"
              aria-label="Next page"
              disabled={safePage >= totalPages}
              onClick={() =>
                setPage((value) => Math.min(totalPages, value + 1))
              }
              className="grid size-8 place-items-center rounded-[9px] border border-[#e5ded2] text-[12px] text-[#625e57] disabled:cursor-not-allowed disabled:opacity-40"
            >
              ›
            </button>
          </nav>
        </div>
      </section>
    </main>
  );
}

export default Users;
