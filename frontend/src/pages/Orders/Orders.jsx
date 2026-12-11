import { useMemo, useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Download,
  Search,
  ShoppingBag,
  Truck,
  XCircle,
} from "lucide-react";
import { PageHeading, Stat } from "../Astrologers/components/ui";
import { initialOrders } from "./data/ordersData";

const filters = [
  { label: "All Orders", key: "all" },
  { label: "Pending Dispatch", key: "Pending Dispatch" },
  { label: "Puja Bookings", key: "Puja Booking" },
  { label: "Store Products", key: "Store Product" },
  { label: "Completed", key: "Completed" },
];
const formatNumber = (value) => new Intl.NumberFormat("en-IN").format(value);
const formatPrice = (value) => `₹${formatNumber(value)}`;

function statusStyle(status) {
  if (
    ["Confirmed / Assigned", "Scheduled", "Delivered", "Dispatched"].includes(
      status,
    )
  ) {
    return "border-[#d5e8d5] bg-[#edf6eb] text-[#376d3c]";
  }
  if (["Packed / Ready", "Pending Dispatch"].includes(status)) {
    return "border-[#f2dfc4] bg-[#fff4e7] text-[#a96808]";
  }
  return "border-[#f1d4d1] bg-[#fff0ef] text-[#bd4038]";
}

export default function Orders() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const filteredOrders = useMemo(() => {
    const term = search.trim().toLowerCase();
    return initialOrders.filter((order) => {
      const matchesFilter =
        activeFilter === "all" ||
        (activeFilter === "Completed"
          ? order.status === "Delivered"
          : activeFilter === "Pending Dispatch"
            ? ["Pending Dispatch", "Packed / Ready", "Dispatched"].includes(
                order.status,
              )
            : order.kind === activeFilter);
      const searchable =
        `${order.id} ${order.customer} ${order.item} ${order.type} ${order.status} ${order.payment}`.toLowerCase();
      return matchesFilter && searchable.includes(term);
    });
  }, [activeFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const visibleOrders = filteredOrders.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );
  const firstItem = filteredOrders.length
    ? (currentPage - 1) * pageSize + 1
    : 0;
  const lastItem = Math.min(currentPage * pageSize, filteredOrders.length);

  function exportOrders() {
    const headers = [
      "Order ID",
      "Customer",
      "Item",
      "Type & Mode",
      "Amount",
      "Payment",
      "Status",
    ];
    const rows = filteredOrders.map((order) => [
      order.id,
      order.customer,
      order.item,
      order.type,
      order.amount,
      order.payment,
      order.status,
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
    link.download = "astromul-orders.csv";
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
        title="Orders & Booking"
        description="Track e-commerce product deliveries, offline puja team assignments, and online e-puja session orders."
      />

      <div className="mb-5 grid grid-cols-4 gap-3 max-[760px]:grid-cols-2">
        <Stat label="Total Orders" value="14,890" icon={ShoppingBag} />
        <Stat label="Pending Dispatch" value="142" icon={Truck} tone="amber" />
        <Stat
          label="Completed"
          value="14,210"
          icon={CheckCircle2}
          tone="green"
        />
        <Stat
          label="Cancelled / Returned"
          value="538"
          icon={Clock3}
          tone="rose"
        />
      </div>

      <section className="overflow-hidden rounded-[16px] border border-[#e8e2d8] bg-white shadow-[0_2px_6px_rgb(0_0_0_/_6%)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eee9e1] px-5 py-4 max-[560px]:px-3">
          <div
            className="flex max-w-full gap-2 overflow-x-auto pb-0.5"
            role="tablist"
            aria-label="Order filters"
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
                  ? ` (${formatNumber(initialOrders.length)})`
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
                placeholder="Search order ID, customer name, or item..."
                className="w-full min-w-0 bg-transparent text-[12px] text-[#302e2a] outline-none placeholder:text-[#969087]"
              />
            </label>
            <button
              type="button"
              onClick={exportOrders}
              className="inline-flex shrink-0 items-center gap-2 rounded-[10px] border border-[#e5ded2] bg-white px-3 py-[9px] text-[12px] font-semibold text-[#302e2a] transition-colors hover:bg-[#f8f6f2]"
            >
              <Download size={14} /> Export Orders
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left">
            <thead className="bg-white text-[10px] font-bold uppercase tracking-[.04em] text-[#77736c]">
              <tr>
                {[
                  "Order ID",
                  "Customer & Items",
                  "Type & Mode",
                  "Amount",
                  "Payment",
                  "Status",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    className={`border-b border-[#eee9e1] px-5 py-3 ${heading === "Action" ? "text-center" : ""}`}
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eee9e1]">
              {visibleOrders.length ? (
                visibleOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="h-[73px] transition-colors hover:bg-[#fffdf9]"
                  >
                    <td className="whitespace-nowrap px-5 py-2.5 text-[13px] font-semibold text-[#302e2a]">
                      #{order.id}
                    </td>
                    <td className="px-5 py-2.5">
                      <div className="flex items-center gap-3">
                        <span className="grid size-[38px] shrink-0 place-items-center rounded-full bg-[#f8f1df] text-[11px] font-semibold text-[#a77d19]">
                          {order.initials}
                        </span>
                        <div className="min-w-0">
                          <p className="max-w-[220px] truncate text-[13px] font-semibold text-[#302e2a]">
                            {order.customer}
                          </p>
                          <p className="mt-0.5 max-w-[220px] truncate text-[11px] text-[#918b81]">
                            {order.item}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-2.5">
                      <span className="inline-flex whitespace-nowrap rounded-[9px] border border-[#e8e2d8] bg-[#faf9f6] px-2.5 py-1.5 text-[11px] text-[#625d55]">
                        {order.type}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-2.5 text-[13px] font-semibold text-[#302e2a]">
                      {formatPrice(order.amount)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-2.5 text-[12px] text-[#77736c]">
                      {order.payment}
                    </td>
                    <td className="px-5 py-2.5">
                      <span
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-semibold ${statusStyle(order.status)}`}
                      >
                        <span className="size-1.5 rounded-full bg-current" />
                        {order.status}
                      </span>
                    </td>
                    <td className="px-5 py-2.5 text-center align-middle">
                      <button
                        type="button"
                        disabled
                        className="inline-flex min-h-[34px] min-w-[90px] items-center justify-center rounded-[9px] border border-[#ded7ca] bg-white px-3 text-[13px] font-medium text-[#302e2a] opacity-70 disabled:cursor-not-allowed"
                      >
                        {order.status === "Delivered" ||
                        order.status === "Cancelled"
                          ? "View ›"
                          : "Manage ›"}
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
                    No orders match this filter or search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#eee9e1] px-5 py-4 max-[560px]:flex-col max-[560px]:items-start max-[560px]:px-3">
          <span className="text-[12px] text-[#89847c]">
            Showing{" "}
            <strong className="font-semibold text-[#302e2a]">
              {firstItem}–{lastItem}
            </strong>{" "}
            of{" "}
            <strong className="font-semibold text-[#302e2a]">
              {formatNumber(filteredOrders.length)}
            </strong>{" "}
            registered orders
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Previous page"
              disabled={currentPage === 1}
              onClick={() => setPage(currentPage - 1)}
              className="grid size-[34px] place-items-center rounded-lg border border-[#e5ded2] text-[13px] text-[#625d55] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={15} />
            </button>
            {Array.from(
              { length: Math.min(totalPages, 3) },
              (_, index) => index + 1,
            ).map((number) => (
              <button
                type="button"
                key={number}
                onClick={() => setPage(number)}
                aria-current={currentPage === number ? "page" : undefined}
                className={`grid size-[34px] place-items-center rounded-lg border text-[12px] ${currentPage === number ? "border-[#f3ad1d] bg-[#f3ad1d] font-bold text-[#21190a]" : "border-[#e5ded2] text-[#625d55] hover:bg-[#faf8f3]"}`}
              >
                {number}
              </button>
            ))}
            {totalPages > 4 && (
              <>
                <span className="px-1 text-[12px] text-[#89847c]">...</span>
                <button
                  type="button"
                  onClick={() => setPage(totalPages)}
                  className="grid size-[34px] place-items-center rounded-lg border border-[#e5ded2] text-[12px] text-[#625d55]"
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
              className="grid size-[34px] place-items-center rounded-lg border border-[#e5ded2] text-[13px] text-[#625d55] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
