import { useMemo, useState } from "react";
import {
  Archive,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleX,
  Download,
  Plus,
  Search,
  Shapes,
  Star,
  TriangleAlert,
} from "lucide-react";
import { PageHeading, Stat } from "../Astrologers/components/ui";
import { initialProducts } from "./data/productsData";

const filters = [
  { label: "All Products", key: "all", count: "1,245" },
  { label: "Gemstones", key: "Gemstones", count: "412" },
  { label: "Puja Kits", key: "Puja Kits", count: "184" },
  { label: "Rudraksha", key: "Rudraksha", count: "320" },
  { label: "Low Stock", key: "Low Stock", count: "14" },
  { label: "Out of Stock", key: "Out of Stock", count: "5" },
];
const formatNumber = (value) => new Intl.NumberFormat("en-IN").format(value);
const formatPrice = (value) => `₹${formatNumber(value)}`;

function statusClasses(status) {
  if (status === "Active")
    return "border-[#cfe6d3] bg-[#edf7ee] text-[#287b3d]";
  if (status === "Low Stock")
    return "border-[#f6df8c] bg-[#fff8e3] text-[#a77a00]";
  if (status === "Out of Stock")
    return "border-[#f0c4c4] bg-[#fff0f0] text-[#c52f2f]";
  return "border-[#e7e3da] bg-[#f4f2ed] text-[#77736c]";
}

export default function Products() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return initialProducts.filter((product) => {
      const matchesFilter =
        activeFilter === "all" ||
        (activeFilter === "Low Stock" || activeFilter === "Out of Stock"
          ? product.status === activeFilter
          : product.category === activeFilter);
      const searchableText =
        `${product.name} ${product.id} ${product.category} ${product.subtitle}`.toLowerCase();
      return matchesFilter && searchableText.includes(normalizedSearch);
    });
  }, [activeFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const visibleProducts = filteredProducts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );
  const firstItem = filteredProducts.length
    ? (currentPage - 1) * pageSize + 1
    : 0;
  const lastItem = Math.min(currentPage * pageSize, filteredProducts.length);

  function changeFilter(filter) {
    setActiveFilter(filter);
    setPage(1);
  }

  function changeSearch(value) {
    setSearch(value);
    setPage(1);
  }

  function exportList() {
    const headers = [
      "Product ID",
      "Product",
      "Category",
      "Price",
      "Stock",
      "Rating",
      "Reviews",
      "Status",
    ];
    const rows = filteredProducts.map((product) => [
      product.id,
      product.name,
      product.category,
      product.price,
      product.stock,
      product.rating,
      product.reviews,
      product.status,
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
    link.download = "astromul-products.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="min-h-[calc(100vh-61px)] bg-[#f8f6f2] px-[26px] pt-[24px] pb-8 max-[1100px]:px-[18px] max-[820px]:px-[17px] max-[560px]:px-3 max-[560px]:pt-4 [&_button:not(:disabled)]:cursor-pointer">
      <PageHeading
        title="Products & Inventory Catalog"
        description="Manage consecrated gemstones, rudraksha, yantras, puja kits, stock inventory levels, and pricing."
        actions={
          <>
            <button
              type="button"
              disabled
              className="inline-flex min-h-[38px] items-center justify-center gap-2 rounded-[10px] border border-[#e5ded2] bg-white px-4 py-[9px] text-[12px] font-semibold text-[#514d46] opacity-60 shadow-[0_2px_5px_rgb(0_0_0_/_4%)]"
            >
              <Shapes size={15} /> Manage Categories
            </button>
            <button
              type="button"
              disabled
              className="inline-flex min-h-[38px] items-center justify-center gap-2 rounded-[10px] border border-[#f0ad20] bg-[#f3ad1d] px-4 py-[9px] text-[12px] font-semibold text-[#21190a] opacity-60"
            >
              <Plus size={15} /> Add Product
            </button>
          </>
        }
      />

      <div className="mb-4 grid grid-cols-4 gap-3 max-[760px]:grid-cols-2">
        <Stat label="Total Products" value="1,245" icon={Archive} />
        <Stat
          label="Active Listings"
          value="1,180"
          icon={CheckCircle2}
          tone="green"
        />
        <Stat label="Low Stock" value="14" icon={TriangleAlert} tone="purple" />
        <Stat label="Out of Stock" value="5" icon={CircleX} tone="rose" />
      </div>

      <section className="overflow-hidden rounded-[16px] border border-[#e8e2d8] bg-white shadow-[0_2px_6px_rgb(0_0_0_/_6%)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eee9e1] px-5 py-4 max-[560px]:px-3">
          <div
            className="flex max-w-full gap-2 overflow-x-auto pb-0.5"
            role="tablist"
            aria-label="Product filters"
          >
            {filters.map((filter) => (
              <button
                key={filter.key}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter.key}
                onClick={() => changeFilter(filter.key)}
                className={`shrink-0 rounded-full border px-3.5 py-[9px] text-[12px] font-medium transition-colors ${activeFilter === filter.key ? "border-[#f3ad1d] bg-[#f3ad1d] font-semibold text-[#21190a]" : "border-[#eee9e1] bg-[#f8f6f2] text-[#625d55] hover:bg-[#f1eee7]"}`}
              >
                {filter.label} ({filter.count})
              </button>
            ))}
          </div>
          <div className="flex min-w-0 flex-1 items-center justify-end gap-2 max-[900px]:w-full max-[900px]:flex-auto">
            <label className="flex min-w-[210px] max-w-[320px] flex-1 items-center gap-2 rounded-[10px] border border-[#e8e2d8] bg-[#faf9f6] px-3 py-[9px] text-[#8a857c] focus-within:border-[#e5ad2b]">
              <Search size={16} aria-hidden="true" />
              <input
                value={search}
                onChange={(event) => changeSearch(event.target.value)}
                placeholder="Search product name, SKU, or category..."
                className="w-full min-w-0 bg-transparent text-[12px] text-[#302e2a] outline-none placeholder:text-[#969087]"
              />
            </label>
            <button
              type="button"
              onClick={exportList}
              className="inline-flex shrink-0 items-center gap-2 rounded-[10px] border border-[#e5ded2] bg-[#f8f6f2] px-3 py-[9px] text-[12px] font-semibold text-[#514d46] transition-colors hover:bg-[#f0ece4]"
            >
              <Download size={14} /> Export List
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-[#f7f5f0] text-[10px] font-bold uppercase tracking-[.04em] text-[#77736c]">
              <tr>
                {[
                  "Product & SKU",
                  "Category",
                  "Price",
                  "Stock",
                  "Rating",
                  "Status",
                  "Action",
                ].map((heading) => (
                  <th key={heading} className={`px-5 py-3 ${heading === "Action" ? "text-center" : ""}`}>
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eee9e1]">
              {visibleProducts.length ? (
                visibleProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="h-[73px] transition-colors hover:bg-[#fffdf9]"
                  >
                    <td className="px-5 py-2.5">
                      <div className="flex items-center gap-3">
                        <span
                          className={`grid size-[40px] shrink-0 place-items-center rounded-full text-[12px] font-semibold ${product.status === "Out of Stock" ? "bg-[#fff0ef] text-[#c64d43]" : product.status === "Draft" ? "bg-[#f3f1eb] text-[#77736c]" : "bg-[#f6f1df] text-[#8a742e]"}`}
                        >
                          {product.initials}
                        </span>
                        <div className="min-w-0">
                          <p className="max-w-[290px] truncate text-[13px] font-semibold text-[#302e2a]">
                            {product.name}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#918b81]">
                            #{product.id} • {product.subtitle}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-2.5 text-[13px] text-[#302e2a]">
                      {product.category}
                    </td>
                    <td className="px-5 py-2.5 text-[13px] font-semibold text-[#302e2a]">
                      {formatPrice(product.price)}
                    </td>
                    <td
                      className={`px-5 py-2.5 text-[13px] ${product.status === "Low Stock" ? "font-medium text-[#987000]" : product.status === "Out of Stock" ? "font-medium text-[#c52f2f]" : "text-[#302e2a]"}`}
                    >
                      {product.status === "Out of Stock"
                        ? "0 Out of Stock"
                        : product.status === "Low Stock"
                          ? `${product.stock} Low Stock`
                          : `${formatNumber(product.stock)} In Stock`}
                    </td>
                    <td className="px-5 py-2.5">
                      <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#302e2a]">
                        <Star
                          size={13}
                          className="fill-[#f2b323] text-[#f2b323]"
                        />{" "}
                        {product.rating.toFixed(1)}{" "}
                        <span className="text-[11px] font-normal text-[#918b81]">
                          ({formatNumber(product.reviews)})
                        </span>
                      </span>
                    </td>
                    <td className="px-5 py-2.5">
                      <span
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-semibold ${statusClasses(product.status)}`}
                      >
                        <span className="size-1.5 rounded-full bg-current" />{" "}
                        {product.status}
                      </span>
                    </td>
                    <td className="px-5 py-2.5 text-center align-middle">
                      <button
                        type="button"
                        disabled
                        className="inline-flex min-h-[34px] min-w-[90px] items-center justify-center rounded-[9px] border border-[#ded7ca] bg-white px-3 text-[13px] font-medium text-[#302e2a] opacity-70"
                      >
                        {product.status === "Draft" ? "Edit ›" : "Manage ›"}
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
                    No products match this filter or search.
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
              {formatNumber(filteredProducts.length)}
            </strong>{" "}
            registered products
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setPage(currentPage - 1)}
              aria-label="Previous page"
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
              disabled={currentPage === totalPages}
              onClick={() => setPage(currentPage + 1)}
              aria-label="Next page"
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
