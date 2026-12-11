import { useMemo, useState } from "react";
import {
  BadgePercent,
  ChevronLeft,
  ChevronRight,
  Download,
  MessageSquareText,
  Sun,
  Video,
  Landmark,
  Store,
  Award,
  Plus,
  Search,
} from "lucide-react";
import { PageHeading, Stat } from "../Astrologers/components/ui";
import { commissionRules } from "./data/commissionData";

const FILTERS = [
  { label: "All Commission Slabs", key: "All" },
  { label: "Astrologers", key: "Astrologers" },
  { label: "Pandits & Puja", key: "Pandits & Puja" },
  { label: "Temples", key: "Temples" },
  { label: "Store Products", key: "Store Products" },
];
const PAGE_SIZE = 6;
const serviceIcons = {
  message: MessageSquareText,
  sun: Sun,
  video: Video,
  temple: Landmark,
  store: Store,
  badge: Award,
};
const formatINR = (value) => `₹${new Intl.NumberFormat("en-IN").format(value)}`;

function exportRules(rows) {
  const headers = [
    "Rule ID",
    "Rule Name",
    "Details",
    "Service Category",
    "Platform Share",
    "Partner Share",
    "Applicability",
    "Status",
  ];
  const csv = [
    headers,
    ...rows.map((rule) => [
      rule.id,
      rule.name,
      rule.detail,
      rule.service,
      `${rule.platform}%`,
      rule.partner,
      rule.applicability,
      rule.status,
    ]),
  ]
    .map((row) =>
      row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(","),
    )
    .join("\n");
  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "astromul-commission-rules.csv";
  link.click();
  URL.revokeObjectURL(url);
}

export default function Commission() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filteredRules = useMemo(() => {
    const term = search.trim().toLowerCase();
    return commissionRules.filter((rule) => {
      const matchesCategory =
        activeFilter === "All" || rule.category === activeFilter;
      const searchable = [
        rule.id,
        rule.name,
        rule.detail,
        rule.service,
        rule.partner,
        rule.applicability,
        rule.status,
      ]
        .join(" ")
        .toLowerCase();
      return matchesCategory && searchable.includes(term);
    });
  }, [activeFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filteredRules.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visibleRules = filteredRules.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );
  const start = filteredRules.length ? (currentPage - 1) * PAGE_SIZE + 1 : 0;
  const end = Math.min(currentPage * PAGE_SIZE, filteredRules.length);

  const updateFilter = (key) => {
    setActiveFilter(key);
    setPage(1);
  };
  const updateSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  return (
    <main className="min-h-[calc(100vh-61px)] bg-[#f8f6f2] px-[26px] pt-[24px] pb-8 max-[1100px]:px-[18px] max-[560px]:px-3 max-[560px]:pt-4 [&_button:not(:disabled)]:cursor-pointer">
      <PageHeading
        title="Commission"
        description="Configure platform commission percentages, multi-pandit dakshina splits, temple shares, and net revenue earned."
        actions={
          <button
            type="button"
            disabled
            title="Commission rule creation is not available yet"
            className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-[10px] border border-[#f0ad20] bg-[#f3ad1d] px-4 text-[12px] font-semibold text-[#21190a] opacity-70 disabled:cursor-not-allowed"
          >
            <Plus size={16} /> Add Commission Rule
          </button>
        }
      />

      <div className="mb-5 grid grid-cols-4 gap-3 max-[900px]:grid-cols-2">
        <Stat
          label="Net Commission (MTD)"
          value={formatINR(1148200)}
          icon={BadgePercent}
        />
        <Stat
          label="Astrologer Share"
          value={formatINR(582400)}
          icon={Award}
          tone="purple"
        />
        <Stat
          label="Puja & Temple Share"
          value={formatINR(394800)}
          icon={Landmark}
          tone="green"
        />
        <Stat
          label="Store Margin & Fees"
          value={formatINR(171000)}
          icon={Store}
          tone="amber"
        />
      </div>

      <section className="overflow-hidden rounded-[14px] border border-[#eee9e1] bg-white shadow-[0_2px_6px_rgb(0_0_0_/_4%)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eee9e1] px-5 py-4 max-[560px]:px-3">
          <div
            className="flex max-w-full gap-1.5 overflow-x-auto pb-0.5"
            role="tablist"
            aria-label="Commission categories"
          >
            {FILTERS.map((filter) => (
              <button
                key={filter.key}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter.key}
                onClick={() => updateFilter(filter.key)}
                className={`shrink-0 rounded-[10px] border px-3.5 py-[9px] text-[12px] font-medium transition-colors ${activeFilter === filter.key ? "border-[#f3ad1d] bg-[#f3ad1d] font-semibold text-[#21190a]" : "border-transparent bg-[#f5f3ed] text-[#625d55] hover:bg-[#efede6]"}`}
              >
                {filter.label}
                {filter.key === "All" ? " (12)" : ""}
              </button>
            ))}
          </div>
          <div className="flex min-w-0 flex-1 items-center justify-end gap-2 max-[900px]:w-full">
            <label className="flex min-w-[190px] max-w-[310px] flex-1 items-center gap-2 rounded-[10px] border border-[#e8e2d8] bg-[#faf9f6] px-3 py-[9px] text-[#8a857c] focus-within:border-[#e5ad2b]">
              <Search size={15} aria-hidden="true" />
              <input
                value={search}
                onChange={(event) => updateSearch(event.target.value)}
                placeholder="Search rule name, category, or ID..."
                className="w-full min-w-0 bg-transparent text-[12px] text-[#302e2a] outline-none placeholder:text-[#969087]"
              />
            </label>
            <button
              type="button"
              onClick={() => exportRules(filteredRules)}
              className="inline-flex shrink-0 items-center gap-2 rounded-[10px] border border-[#e5ded2] bg-white px-3 py-[9px] text-[12px] font-semibold text-[#302e2a] transition-colors hover:bg-[#faf8f3]"
            >
              <Download size={14} /> Export Rules
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1120px] text-left">
            <thead className="bg-[#f8f6f1] text-[11px] font-bold uppercase tracking-[.035em] text-[#77736c]">
              <tr>
                {[
                  "Rule & Slab ID",
                  "Service Category",
                  "Platform Share",
                  "Partner / Provider Share",
                  "Applicability",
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
              {visibleRules.length ? (
                visibleRules.map((rule) => {
                  const Icon = serviceIcons[rule.icon] || Store;
                  return (
                    <tr
                      key={rule.id}
                      className="min-h-[86px] transition-colors hover:bg-[#fffdf9]"
                    >
                      <td className="px-5 py-4">
                        <p className="m-0 max-w-[220px] text-[13px] font-semibold leading-[1.45] text-[#302e2a]">
                          {rule.name}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#918b81]">
                          #{rule.id} • {rule.detail}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex max-w-[205px] items-center gap-2 text-[13px] text-[#302e2a]">
                          <Icon size={17} className="shrink-0 text-[#6f706b]" />
                          <span>{rule.service}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex min-w-[112px] rounded-[7px] bg-[#fff0d2] px-3 py-2 text-[13px] font-semibold leading-[1.4] text-[#302e2a]">
                          {rule.platform}% Platform
                        </span>
                      </td>
                      <td className="px-5 py-4 text-[13px] font-medium text-[#302e2a]">
                        {rule.partner}
                      </td>
                      <td className="px-5 py-4 text-[13px] leading-[1.6] text-[#625d55]">
                        {rule.applicability}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${rule.status === "Active" ? "bg-[#f0f0e9] text-[#514d34]" : "bg-[#e8e5e0] text-[#625d55]"}`}
                        >
                          <span className="size-1.5 rounded-full bg-[#9a7900]" />
                          {rule.status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center align-middle">
                        <button
                          type="button"
                          disabled
                          title="Commission rule editing is not available yet"
                          className="inline-flex min-h-[42px] min-w-[58px] items-center justify-center gap-0.5 rounded-[9px] border border-transparent bg-[#f7f5ef] px-3 text-[13px] font-medium text-[#302e2a] opacity-75 disabled:cursor-not-allowed"
                        >
                          Edit
                          <ChevronRight size={18} strokeWidth={2.5} />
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
                    No commission rules match this filter or search.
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
              {start}–{end}
            </strong>{" "}
            of{" "}
            <strong className="font-semibold text-[#302e2a]">
              {filteredRules.length}
            </strong>{" "}
            commission slabs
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
