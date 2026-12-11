import { useMemo, useState } from "react";
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Download,
  IndianRupee,
  Search,
  TriangleAlert,
} from "lucide-react";
import { PageHeading, Stat } from "../Astrologers/components/ui";
import { initialTransactions } from "./data/paymentsData";

const filters = [
  { label: "All Transactions", key: "all" },
  { label: "Captured", key: "Captured" },
  { label: "Puja & Temples", key: "Puja & Temples" },
  { label: "Astro Consults", key: "Astro Consults" },
  { label: "Store Orders", key: "Store Orders" },
  { label: "Failed", key: "Failed" },
];
const formatNumber = (value) => new Intl.NumberFormat("en-IN").format(value);
const formatPrice = (value) => `₹${formatNumber(value)}`;

function statusStyle(status) {
  if (status === "Captured")
    return "border-[#e5e5d9] bg-[#f1f1e9] text-[#8a6900]";
  if (status === "Processing")
    return "border-[#f5d89b] bg-[#ffe4ad] text-[#76500b]";
  return "border-[#f2c9c5] bg-[#ffe1de] text-[#bd2929]";
}

export default function Payments() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const filteredTransactions = useMemo(() => {
    const term = search.trim().toLowerCase();
    return initialTransactions.filter((transaction) => {
      const matchesFilter =
        activeFilter === "all" ||
        (activeFilter === "Captured" || activeFilter === "Failed"
          ? transaction.status === activeFilter
          : transaction.category === activeFilter);
      const searchable =
        `${transaction.id} ${transaction.orderId} ${transaction.customer} ${transaction.phone} ${transaction.service} ${transaction.method} ${transaction.status}`.toLowerCase();
      return matchesFilter && searchable.includes(term);
    });
  }, [activeFilter, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTransactions.length / pageSize),
  );
  const currentPage = Math.min(page, totalPages);
  const visibleTransactions = filteredTransactions.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );
  const firstItem = filteredTransactions.length
    ? (currentPage - 1) * pageSize + 1
    : 0;
  const lastItem = Math.min(
    currentPage * pageSize,
    filteredTransactions.length,
  );

  function exportTransactions() {
    const headers = [
      "Transaction ID",
      "Order ID",
      "Date",
      "Customer",
      "Phone",
      "Service Category",
      "Service",
      "Payment Method",
      "Amount",
      "Status",
    ];
    const rows = filteredTransactions.map((item) => [
      item.id,
      item.orderId,
      item.date,
      item.customer,
      item.phone,
      item.category,
      item.service,
      item.method,
      item.amount,
      item.status,
    ]);
    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replaceAll('"', '""')}"`)
          .join(","),
      )
      .join("\n");
    const blob = new Blob([`\uFEFF${csv}`], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "astromul-payments-transactions.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  function changeFilter(value) {
    setActiveFilter(value);
    setPage(1);
  }

  function changeSearch(value) {
    setSearch(value);
    setPage(1);
  }

  return (
    <main className="min-h-[calc(100vh-61px)] bg-[#f8f6f2] px-[26px] pt-[24px] pb-8 max-[1100px]:px-[18px] max-[820px]:px-[17px] max-[560px]:px-3 max-[560px]:pt-4 [&_button:not(:disabled)]:cursor-pointer">
      <PageHeading
        title="Payments & Transaction Ledger"
        description="Monitor incoming customer payments, gateway settlements, UPI/card logs, and service-wise revenue across AstroMul."
      />

      <div className="mb-5 grid grid-cols-4 gap-3 max-[760px]:grid-cols-2">
        <Stat
          label="Gross Volume (MTD)"
          value="₹48,92,400"
          icon={IndianRupee}
        />
        <Stat
          label="Successful Payments"
          value="14,320"
          icon={BadgeCheck}
          tone="green"
        />
        <Stat
          label="Pending / Processing"
          value="38"
          icon={Clock3}
          tone="purple"
        />
        <Stat
          label="Failed / Dropped"
          value="112"
          icon={TriangleAlert}
          tone="rose"
        />
      </div>

      <section className="overflow-hidden rounded-[16px] border border-[#e8e2d8] bg-white shadow-[0_2px_6px_rgb(0_0_0_/_6%)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eee9e1] px-5 py-4 max-[560px]:px-3">
          <div
            className="flex max-w-full gap-2 overflow-x-auto pb-0.5"
            role="tablist"
            aria-label="Transaction filters"
          >
            {filters.map((filter) => (
              <button
                key={filter.key}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter.key}
                onClick={() => changeFilter(filter.key)}
                className={`shrink-0 rounded-[12px] border px-3.5 py-[9px] text-[12px] font-medium transition-colors ${activeFilter === filter.key ? "border-[#f3ad1d] bg-[#f3ad1d] font-semibold text-[#21190a]" : "border-[#eee9e1] bg-[#faf9f6] text-[#625d55] hover:bg-[#f1eee7]"}`}
              >
                {filter.label}
                {filter.key === "all"
                  ? ` (${formatNumber(initialTransactions.length)})`
                  : ""}
              </button>
            ))}
          </div>
          <div className="flex min-w-0 flex-1 items-center justify-end gap-2 max-[900px]:w-full max-[900px]:flex-auto">
            <label className="flex min-w-[210px] max-w-[320px] flex-1 items-center gap-2 rounded-[10px] border border-[#e8e2d8] bg-[#faf9f6] px-3 py-[9px] text-[#8a857c] focus-within:border-[#e5ad2b]">
              <Search size={16} aria-hidden="true" />
              <input
                value={search}
                onChange={(event) => changeSearch(event.target.value)}
                placeholder="Search Txn ID, Order ID, or customer..."
                className="w-full min-w-0 bg-transparent text-[12px] text-[#302e2a] outline-none placeholder:text-[#969087]"
              />
            </label>
            <button
              type="button"
              onClick={exportTransactions}
              className="inline-flex shrink-0 items-center gap-2 rounded-[10px] border border-[#e5ded2] bg-white px-3 py-[9px] text-[12px] font-semibold text-[#302e2a] transition-colors hover:bg-[#f8f6f2]"
            >
              <Download size={14} /> Export CSV
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1120px] text-left">
            <thead className="bg-[#faf9f6] text-[10px] font-bold uppercase tracking-[.04em] text-[#77736c]">
              <tr>
                {[
                  "Transaction & Order",
                  "Devotee / Customer",
                  "Service Category",
                  "Payment Method",
                  "Amount",
                  "Status",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="border-b border-[#eee9e1] px-5 py-3"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eee9e1]">
              {visibleTransactions.length ? (
                visibleTransactions.map((transaction) => (
                  <tr
                    key={transaction.id}
                    className="h-[73px] transition-colors hover:bg-[#fffdf9]"
                  >
                    <td className="px-5 py-2.5">
                      <p className="m-0 text-[13px] font-semibold text-[#302e2a]">
                        #{transaction.id}
                      </p>
                      <p className="mt-1 max-w-[170px] text-[11px] leading-[1.45] text-[#918b81]">
                        Ref: #{transaction.orderId} • {transaction.date}
                      </p>
                    </td>
                    <td className="px-5 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <span className="grid size-[34px] shrink-0 place-items-center rounded-full bg-[#f8e8c8] text-[11px] font-semibold text-[#302e2a]">
                          {transaction.initials}
                        </span>
                        <div className="min-w-0">
                          <p className="max-w-[155px] truncate text-[13px] font-semibold text-[#302e2a]">
                            {transaction.customer}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#918b81]">
                            {transaction.phone}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-2.5">
                      <span className="inline-flex max-w-[170px] rounded-[9px] bg-[#f1f0eb] px-2.5 py-1.5 text-[11px] leading-[1.35] text-[#302e2a]">
                        {transaction.service}
                      </span>
                    </td>
                    <td className="max-w-[150px] px-5 py-2.5 text-[12px] leading-[1.5] text-[#625d55]">
                      {transaction.method}
                    </td>
                    <td className="whitespace-nowrap px-5 py-2.5 text-[13px] font-semibold text-[#302e2a]">
                      {formatPrice(transaction.amount)}
                    </td>
                    <td className="px-5 py-2.5">
                      <span
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-semibold ${statusStyle(transaction.status)}`}
                      >
                        <span className="size-1.5 rounded-full bg-current" />
                        {transaction.status}
                      </span>
                    </td>
                    <td className="px-5 py-2.5 text-center align-middle">
                      <button
                        type="button"
                        disabled
                        className="inline-flex min-h-[34px] min-w-[90px] items-center justify-center rounded-[9px] border border-[#ded7ca] bg-white px-3 text-[13px] font-medium text-[#302e2a] opacity-70 disabled:cursor-not-allowed"
                        title={`${transaction.action} details are not available yet`}
                      >
                        {transaction.action} ›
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
                    No transactions match this filter or search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#eee9e1] bg-[#faf9f6] px-5 py-3.5 max-[560px]:flex-col max-[560px]:items-start max-[560px]:px-3">
          <span className="text-[12px] text-[#89847c]">
            Showing{" "}
            <strong className="font-semibold text-[#302e2a]">
              {firstItem}–{lastItem}
            </strong>{" "}
            of{" "}
            <strong className="font-semibold text-[#302e2a]">
              {formatNumber(filteredTransactions.length)}
            </strong>{" "}
            recorded transactions
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Previous page"
              disabled={currentPage === 1}
              onClick={() => setPage(currentPage - 1)}
              className="grid size-[32px] place-items-center rounded-[9px] border border-[#e5ded2] text-[#625e57] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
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
                  className={`grid size-[32px] place-items-center rounded-[9px] border text-[12px] transition-colors ${currentPage === number ? "border-[#f3ad1d] bg-[#f3ad1d] font-semibold text-[#21190a]" : "border-[#e5ded2] bg-white text-[#625e57] hover:bg-[#faf8f3]"}`}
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
                  className={`grid size-[32px] place-items-center rounded-[9px] border text-[12px] ${currentPage === totalPages ? "border-[#f3ad1d] bg-[#f3ad1d] font-semibold text-[#21190a]" : "border-[#e5ded2] bg-white text-[#625e57]"}`}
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
              className="grid size-[32px] place-items-center rounded-[9px] border border-[#e5ded2] bg-white text-[#625e57] transition-colors hover:bg-[#faf8f3] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
