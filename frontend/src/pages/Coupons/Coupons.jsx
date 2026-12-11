import { useMemo, useState } from "react";
import {
  BadgePercent,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Gift,
  MessageSquareText,
  Plus,
  Search,
  Store,
  Ticket,
  Wallet,
  Flame,
  Landmark,
} from "lucide-react";
import { PageHeading, Stat } from "../Astrologers/components/ui";
import { couponRecords } from "./data/couponsData";

const PAGE_SIZE = 6;
const FILTERS = [
  { label: "All Coupons & Offers", key: "All" },
  { label: "Active", key: "Active" },
  { label: "Puja & Temples", key: "Puja & Temples" },
  { label: "Astro Consults", key: "Astro Consults" },
  { label: "Store Products", key: "Store Products" },
  { label: "Expired", key: "Expired" },
];
const serviceIcons = {
  consult: MessageSquareText,
  puja: Flame,
  temple: Landmark,
  store: Store,
  wallet: Wallet,
};
const formatNumber = (value) => new Intl.NumberFormat("en-IN").format(value);

function exportCoupons(rows) {
  const headers = [
    "Coupon Code",
    "Title",
    "Service",
    "Discount",
    "Minimum Order",
    "Usage",
    "Usage Cap",
    "Valid Until",
    "Status",
  ];
  const csv = [
    headers,
    ...rows.map((item) => [
      item.code,
      item.title,
      item.service,
      item.discount,
      item.minimum,
      item.used,
      item.cap,
      item.validUntil,
      item.status,
    ]),
  ]
    .map((row) =>
      row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(","),
    )
    .join("\n");
  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "astromul-coupons.csv";
  anchor.click();
  URL.revokeObjectURL(url);
}

function CouponStatus({ value }) {
  const tone =
    value === "Active"
      ? "bg-[#eeeee8] text-[#6f5700]"
      : value === "Expired"
        ? "bg-[#fbdedb] text-[#b42318]"
        : "bg-[#e8e6e1] text-[#625e57]";
  const dot =
    value === "Expired"
      ? "bg-[#c52b23]"
      : value === "Limit Reached"
        ? "bg-[#e6a51b]"
        : "bg-[#947000]";
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ${tone}`}
    >
      <span className={`size-1.5 rounded-full ${dot}`} />
      {value}
    </span>
  );
}

export default function Coupons() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filteredCoupons = useMemo(() => {
    const term = search.trim().toLowerCase();
    return couponRecords.filter((coupon) => {
      const matchesFilter =
        activeFilter === "All" ||
        coupon.status === activeFilter ||
        coupon.serviceKey === activeFilter;
      const searchable = [
        coupon.code,
        coupon.title,
        coupon.service,
        coupon.discount,
        coupon.status,
      ]
        .join(" ")
        .toLowerCase();
      return matchesFilter && searchable.includes(term);
    });
  }, [activeFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filteredCoupons.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const rows = filteredCoupons.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );
  const first = filteredCoupons.length ? (currentPage - 1) * PAGE_SIZE + 1 : 0;
  const last = Math.min(currentPage * PAGE_SIZE, filteredCoupons.length);
  const activeCount = couponRecords.filter(
    (coupon) => coupon.status === "Active",
  ).length;
  const redemptionCount = couponRecords.reduce(
    (sum, coupon) => sum + coupon.used,
    0,
  );
  const setFilter = (key) => {
    setActiveFilter(key);
    setPage(1);
  };
  const setQuery = (value) => {
    setSearch(value);
    setPage(1);
  };

  return (
    <main className="min-h-[calc(100vh-61px)] bg-[#f8f6f2] px-[26px] pt-[24px] pb-8 max-[1100px]:px-[18px] max-[560px]:px-3 max-[560px]:pt-4 [&_button:not(:disabled)]:cursor-pointer">
      <PageHeading
        title="Coupons & Offers"
        description="Create and manage service-specific promo codes, wallet cashback coupons, usage caps, and validity periods across AstroMul."
        actions={
          <button
            type="button"
            disabled
            title="Coupon creation is not available yet"
            className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-[10px] border border-[#f0ad20] bg-[#f3ad1d] px-4 text-[12px] font-semibold text-[#21190a] opacity-75 disabled:cursor-not-allowed"
          >
            <Plus size={16} strokeWidth={2.5} /> Create New Coupon
          </button>
        }
      />

      <div className="mb-5 grid grid-cols-4 gap-3 max-[900px]:grid-cols-2">
        <Stat
          label="Total Coupons"
          value={formatNumber(couponRecords.length)}
          icon={Ticket}
        />
        <Stat
          label="Active Campaigns"
          value={formatNumber(activeCount)}
          icon={BadgePercent}
          tone="green"
        />
        <Stat
          label="Total Redemptions (MTD)"
          value={formatNumber(redemptionCount)}
          icon={CheckCircle2}
          tone="neutral"
        />
        <Stat
          label="Discount Value Issued"
          value="₹3,42,500"
          icon={Gift}
          tone="amber"
        />
      </div>

      <section className="overflow-hidden rounded-[14px] border border-[#eee9e1] bg-white shadow-[0_2px_6px_rgb(0_0_0_/_4%)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eee9e1] px-5 py-3.5 max-[560px]:px-3">
          <div
            className="flex max-w-full gap-1.5 overflow-x-auto pb-0.5"
            role="tablist"
            aria-label="Coupon filters"
          >
            {FILTERS.map((filter) => (
              <button
                key={filter.key}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter.key}
                onClick={() => setFilter(filter.key)}
                className={`shrink-0 rounded-[10px] border px-3.5 py-[9px] text-[12px] font-medium transition-colors ${activeFilter === filter.key ? "border-[#f3ad1d] bg-[#f3ad1d] font-semibold text-[#21190a]" : "border-transparent bg-[#f5f3ed] text-[#625d55] hover:bg-[#efede6]"}`}
              >
                {filter.label}
                {filter.key === "All"
                  ? ` (${couponRecords.length})`
                  : filter.key === "Active"
                    ? ` (${activeCount})`
                    : ""}
              </button>
            ))}
          </div>
          <div className="flex min-w-0 flex-1 items-center justify-end gap-2 max-[900px]:w-full">
            <label className="flex min-w-[190px] max-w-[310px] flex-1 items-center gap-2 rounded-[10px] border border-[#e8e2d8] bg-[#faf9f6] px-3 py-[9px] text-[#8a857c] focus-within:border-[#e5ad2b]">
              <Search size={15} aria-hidden="true" />
              <input
                value={search}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search coupon code or service..."
                className="w-full min-w-0 bg-transparent text-[12px] text-[#302e2a] outline-none placeholder:text-[#969087]"
              />
            </label>
            <button
              type="button"
              onClick={() => exportCoupons(filteredCoupons)}
              className="inline-flex shrink-0 items-center gap-2 rounded-[10px] border border-[#e5ded2] bg-white px-3 py-[9px] text-[12px] font-semibold text-[#302e2a] transition-colors hover:bg-[#faf8f3]"
            >
              <Download size={14} /> Export Coupons
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1080px] text-left">
            <thead className="bg-[#f8f6f1] text-[11px] font-bold uppercase tracking-[.035em] text-[#77736c]">
              <tr>
                {[
                  "Coupon Code & Title",
                  "Service Applicability",
                  "Discount & Min Order",
                  "Usage / Cap",
                  "Valid Until",
                  "Status",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    className={`border-b border-[#eee9e1] px-4 py-3 ${heading === "Action" ? "text-center" : ""}`}
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eee9e1]">
              {rows.length ? (
                rows.map((coupon) => {
                  const ServiceIcon = serviceIcons[coupon.icon] || Store;
                  const usagePercent = Math.min(
                    100,
                    Math.round((coupon.used / coupon.cap) * 100),
                  );
                  return (
                    <tr
                      key={coupon.id}
                      className="transition-colors hover:bg-[#fffdf9]"
                    >
                      <td className="px-4 py-3.5">
                        <span className="inline-flex rounded-[4px] bg-[#eeeee8] px-2.5 py-1 text-[10px] font-bold tracking-[.02em] text-[#302e2a]">
                          {coupon.code}
                        </span>
                        <p className="mt-1.5 text-[11px] text-[#89847c]">
                          {coupon.title}
                        </p>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2 text-[13px] font-medium text-[#302e2a]">
                          <ServiceIcon
                            size={17}
                            className="shrink-0 text-[#8a6800]"
                            strokeWidth={2}
                          />
                          {coupon.service}
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="m-0 whitespace-nowrap text-[13px] font-semibold text-[#302e2a]">
                          {coupon.discount}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#89847c]">
                          {coupon.minimum}
                        </p>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="w-[126px]">
                          <div className="mb-1 flex items-center justify-between gap-2 text-[11px]">
                            <span className="font-semibold text-[#302e2a]">
                              {formatNumber(coupon.used)}
                            </span>
                            <span className="text-[#77736c]">
                              / {formatNumber(coupon.cap)}
                            </span>
                          </div>
                          <div className="h-[6px] overflow-hidden rounded-full bg-[#eeece6]">
                            <div
                              className={`h-full rounded-full ${coupon.status === "Limit Reached" ? "bg-[#8b6500]" : coupon.status === "Expired" ? "bg-[#c8c5be]" : "bg-[#f0ad20]"}`}
                              style={{ width: `${usagePercent}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-[12px] text-[#504c45]">
                        {coupon.validUntil}
                      </td>
                      <td className="px-4 py-3.5">
                        <CouponStatus value={coupon.status} />
                      </td>
                      <td className="px-4 py-3.5 text-center align-middle">
                        <button
                          type="button"
                          disabled
                          title={`${coupon.status === "Active" ? "Editing" : "Viewing"} coupon details is not available yet`}
                          className="inline-flex min-h-[34px] min-w-[76px] items-center justify-center gap-1 rounded-[8px] border border-transparent bg-[#f7f5ef] px-3 text-[13px] font-medium text-[#302e2a] opacity-75 disabled:cursor-not-allowed"
                        >
                          {coupon.status === "Active" ? "Edit" : "View"}{" "}
                          <ChevronRight size={15} strokeWidth={2.5} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-12 text-center text-[12px] text-[#89847c]"
                  >
                    No coupons match this filter or search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#eee9e1] bg-white px-5 py-3.5 max-[560px]:flex-col max-[560px]:items-start max-[560px]:px-3">
          <span className="text-[12px] text-[#89847c]">
            Showing{" "}
            <strong className="font-semibold text-[#302e2a]">
              {first}–{last}
            </strong>{" "}
            of{" "}
            <strong className="font-semibold text-[#302e2a]">
              {filteredCoupons.length}
            </strong>{" "}
            promotional coupons
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Previous page"
              disabled={currentPage === 1}
              onClick={() => setPage(currentPage - 1)}
              className="grid size-[34px] place-items-center rounded-[9px] bg-[#f5f3ed] text-[#625e57] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (number) => (
                <button
                  key={number}
                  type="button"
                  aria-current={currentPage === number ? "page" : undefined}
                  onClick={() => setPage(number)}
                  className={`grid size-[34px] place-items-center rounded-[9px] border text-[12px] ${currentPage === number ? "border-[#f3ad1d] bg-[#f3ad1d] font-semibold text-[#21190a]" : "border-transparent bg-[#f5f3ed] text-[#625e57] hover:bg-[#efede6]"}`}
                >
                  {number}
                </button>
              ),
            )}
            <button
              type="button"
              aria-label="Next page"
              disabled={currentPage === totalPages}
              onClick={() => setPage(currentPage + 1)}
              className="grid size-[34px] place-items-center rounded-[9px] bg-[#f5f3ed] text-[#625e57] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
