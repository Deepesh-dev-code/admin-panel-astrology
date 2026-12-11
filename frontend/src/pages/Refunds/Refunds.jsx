import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Search,
  WalletCards,
  ClipboardClock,
  BadgeCheck,
  CreditCard,
} from "lucide-react";
import { PageHeading, Stat } from "../Astrologers/components/ui";
import { initialRefunds } from "./data/refundsData";

const FILTERS = [
  { label: "All Requests", key: "all" },
  { label: "Pending Review", key: "pending" },
  { label: "Approved / Settled", key: "approved" },
  { label: "Wallet Reversals", key: "wallet" },
  { label: "Rejected", key: "rejected" },
];

const PAGE_SIZE = 6;
const TOTAL_REQUESTS = 344;
const formatNumber = (value) => new Intl.NumberFormat("en-IN").format(value);
const formatPrice = (value) => `₹${formatNumber(value)}`;

const STATUS_STYLES = {
  "Pending Review": "border-[#f4dfad] bg-[#fff3d8] text-[#8a6900]",
  Processed: "border-[#e5e2da] bg-[#efeee9] text-[#625d55]",
  Rejected: "border-[#f2c9c5] bg-[#fff0ef] text-[#bd2929]",
};

const ACTION_LABELS = {
  Review: "Review",
  Receipt: "Receipt",
  Details: "Details",
};

function exportRefunds(refunds) {
  const headers = [
    "Refund ID",
    "Order ID",
    "Date",
    "Customer",
    "User ID",
    "Service",
    "Reason",
    "Amount",
    "Refund Mode",
    "Status",
  ];
  const rows = refunds.map((item) => [
    item.id,
    item.orderId,
    item.date,
    item.customer,
    item.userId,
    item.service,
    item.reason,
    item.amount,
    item.mode,
    item.status,
  ]);
  const csv = [headers, ...rows]
    .map((row) =>
      row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(","),
    )
    .join("\n");
  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "astromul-refund-requests.csv";
  link.click();
  URL.revokeObjectURL(url);
}

export default function Refunds() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filteredRefunds = useMemo(() => {
    const term = search.trim().toLowerCase();
    return initialRefunds.filter((refund) => {
      const matchesFilter =
        activeFilter === "all" || refund.category === activeFilter;
      const searchable = [
        refund.id,
        refund.orderId,
        refund.customer,
        refund.userId,
        refund.service,
        refund.reason,
        refund.mode,
        refund.status,
      ]
        .join(" ")
        .toLowerCase();
      return matchesFilter && searchable.includes(term);
    });
  }, [activeFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filteredRefunds.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visibleRefunds = filteredRefunds.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );
  const firstItem = filteredRefunds.length
    ? (currentPage - 1) * PAGE_SIZE + 1
    : 0;
  const lastItem = Math.min(currentPage * PAGE_SIZE, filteredRefunds.length);

  function updateFilter(value) {
    setActiveFilter(value);
    setPage(1);
  }

  function updateSearch(value) {
    setSearch(value);
    setPage(1);
  }

  return (
    <main className="min-h-[calc(100vh-61px)] bg-[#f8f6f2] px-[26px] pt-[24px] pb-8 max-[1100px]:px-[18px] max-[820px]:px-[17px] max-[560px]:px-3 max-[560px]:pt-4 [&_button:not(:disabled)]:cursor-pointer">
      <PageHeading
        title="Refunds"
        description="Review customer refund claims, approve original-source bank reversals or instant wallet credits, and audit cancelled bookings."
      />

      <div className="mb-5 grid grid-cols-4 gap-3 max-[900px]:grid-cols-2">
        <Stat
          label="Total Refunds (MTD)"
          value="₹1,84,600"
          icon={WalletCards}
        />
        <Stat
          label="Pending Approval"
          value="18"
          icon={ClipboardClock}
          tone="amber"
        />
        <Stat
          label="Processed & Settled"
          value="312"
          icon={BadgeCheck}
          tone="purple"
        />
        <Stat
          label="Rejected Claims"
          value="14"
          icon={CreditCard}
          tone="amber"
        />
      </div>

      <section className="overflow-hidden rounded-[16px] border border-[#dcd5c8] bg-white shadow-[0_2px_6px_rgb(0_0_0_/_5%)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eee9e1] px-5 py-4 max-[560px]:px-3">
          <div
            className="flex max-w-full gap-2 overflow-x-auto pb-0.5"
            role="tablist"
            aria-label="Refund request filters"
          >
            {FILTERS.map((filter) => (
              <button
                key={filter.key}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter.key}
                onClick={() => updateFilter(filter.key)}
                className={`shrink-0 rounded-[12px] border px-3.5 py-[9px] text-[12px] font-medium transition-colors ${
                  activeFilter === filter.key
                    ? "border-[#f3ad1d] bg-[#f3ad1d] font-semibold text-[#21190a]"
                    : "border-[#eee9e1] bg-[#f5f3ed] text-[#625d55] hover:bg-[#efede6]"
                }`}
              >
                {filter.label}
                {filter.key === "all"
                  ? ` (${formatNumber(TOTAL_REQUESTS)})`
                  : ""}
              </button>
            ))}
          </div>

          <div className="flex min-w-0 flex-1 items-center justify-end gap-2 max-[900px]:w-full">
            <label className="flex min-w-[210px] max-w-[330px] flex-1 items-center gap-2 rounded-[10px] border border-[#e8e2d8] bg-[#f5f3ed] px-3 py-[9px] text-[#8a857c] focus-within:border-[#e5ad2b]">
              <Search size={16} aria-hidden="true" />
              <input
                value={search}
                onChange={(event) => updateSearch(event.target.value)}
                placeholder="Search Refund ID, Order ID, or Txn Ref..."
                className="w-full min-w-0 bg-transparent text-[12px] text-[#302e2a] outline-none placeholder:text-[#969087]"
              />
            </label>
            <button
              type="button"
              onClick={() => exportRefunds(filteredRefunds)}
              className="inline-flex shrink-0 items-center gap-2 rounded-[10px] border border-[#e5ded2] bg-[#f5f3ed] px-3 py-[9px] text-[12px] font-semibold text-[#302e2a] transition-colors hover:bg-[#eeeae2]"
            >
              <Download size={14} /> Export
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1120px] text-left">
            <thead className="bg-[#f8f6f1] text-[10px] font-bold uppercase tracking-[.04em] text-[#77736c]">
              <tr>
                {[
                  "Refund & Order ID",
                  "Customer / Seeker",
                  "Service & Reason",
                  "Amount",
                  "Refund Mode",
                  "Status",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="border-b border-[#e8e2d8] px-5 py-3"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eee9e1]">
              {visibleRefunds.length ? (
                visibleRefunds.map((refund) => (
                  <tr
                    key={refund.id}
                    className="h-[79px] transition-colors hover:bg-[#fffdf9]"
                  >
                    <td className="px-5 py-2.5">
                      <p className="m-0 text-[13px] font-semibold text-[#302e2a]">
                        #{refund.id}
                      </p>
                      <p className="mt-1 text-[11px] text-[#918b81]">
                        Ref: #{refund.orderId} • {refund.date}
                      </p>
                    </td>
                    <td className="px-5 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <span className="grid size-[34px] shrink-0 place-items-center rounded-full bg-[#f8e8c8] text-[11px] font-semibold text-[#302e2a]">
                          {refund.initials}
                        </span>
                        <div className="min-w-0">
                          <p className="max-w-[155px] truncate text-[13px] font-semibold text-[#302e2a]">
                            {refund.customer}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#918b81]">
                            #{refund.userId}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-2.5">
                      <p className="m-0 max-w-[210px] truncate text-[13px] text-[#302e2a]">
                        {refund.service}
                      </p>
                      <p className="mt-1 max-w-[210px] truncate text-[11px] text-[#918b81]">
                        {refund.reason}
                      </p>
                    </td>
                    <td
                      className={`whitespace-nowrap px-5 py-2.5 text-[14px] font-semibold ${refund.status === "Rejected" ? "text-[#bd2929]" : "text-[#8a6900]"}`}
                    >
                      {refund.status === "Rejected" ? "−" : "+"}{" "}
                      {formatPrice(refund.amount)}
                    </td>
                    <td className="px-5 py-2.5">
                      <span
                        className={`inline-flex max-w-[190px] rounded-[9px] px-2.5 py-1.5 text-[11px] leading-[1.35] ${refund.mode.startsWith("AstroMul Wallet") ? "bg-[#fff1d5] text-[#6f5200]" : "bg-[#f1f0eb] text-[#514d46]"}`}
                      >
                        {refund.mode}
                      </span>
                    </td>
                    <td className="px-5 py-2.5">
                      <span
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-semibold ${STATUS_STYLES[refund.status]}`}
                      >
                        <span className="size-1.5 rounded-full bg-current" />
                        {refund.status}
                      </span>
                    </td>
                    <td className="px-5 py-2.5 text-right">
                      <button
                        type="button"
                        disabled
                        title={`${ACTION_LABELS[refund.action]} action is not available yet`}
                        className="min-h-[32px] min-w-[76px] rounded-full border border-[#d8d2c6] bg-white px-3 text-[13px] font-medium text-[#514d46] opacity-80 disabled:cursor-not-allowed"
                      >
                        {ACTION_LABELS[refund.action]} ›
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-12 text-center text-[12px] text-[#89847c]"
                  >
                    No refund requests match this filter or search.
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
              {firstItem}–{lastItem}
            </strong>{" "}
            of{" "}
            <strong className="font-semibold text-[#302e2a]">
              {formatNumber(filteredRefunds.length)}
            </strong>{" "}
            refund requests
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Previous page"
              disabled={currentPage === 1}
              onClick={() => setPage(currentPage - 1)}
              className="grid size-[32px] place-items-center rounded-[9px] border border-[#e5ded2] bg-[#f5f3ed] text-[#625e57] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={15} />
            </button>
            {Array.from({ length: Math.min(totalPages, 3) }, (_, index) => {
              const number =
                Math.min(
                  Math.max(1, currentPage - 1),
                  Math.max(1, totalPages - 2),
                ) + index;
              return (
                <button
                  key={number}
                  type="button"
                  aria-current={currentPage === number ? "page" : undefined}
                  onClick={() => setPage(number)}
                  className={`grid size-[32px] place-items-center rounded-[9px] border text-[12px] transition-colors ${currentPage === number ? "border-[#f3ad1d] bg-[#f3ad1d] font-semibold text-[#21190a]" : "border-[#e5ded2] bg-[#f5f3ed] text-[#625e57] hover:bg-white"}`}
                >
                  {number}
                </button>
              );
            })}
            {totalPages > 3 && (
              <>
                <span className="px-1 text-[12px] text-[#89847c]">…</span>
                <button
                  type="button"
                  onClick={() => setPage(totalPages)}
                  className={`grid size-[32px] place-items-center rounded-[9px] border text-[12px] ${currentPage === totalPages ? "border-[#f3ad1d] bg-[#f3ad1d] font-semibold text-[#21190a]" : "border-[#e5ded2] bg-[#f5f3ed] text-[#625e57]"}`}
                >
                  {totalPages}
                </button>
              </>
            )}
            <button
              type="button"
              aria-label="Next page"
              disabled={currentPage === totalPages}
              onClick={() => setPage(currentPage + 1)}
              className="grid size-[32px] place-items-center rounded-[9px] border border-[#e5ded2] bg-[#f5f3ed] text-[#625e57] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
