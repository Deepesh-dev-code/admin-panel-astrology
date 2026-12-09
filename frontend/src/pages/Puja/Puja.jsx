import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Flame,
  Plus,
  Search,
  CheckCircle2,
  Clock3,
  IndianRupee,
  Landmark,
  Video,
  Pencil,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { Button, PageHeading, Pill, Stat } from "../Astrologers/components/ui";

const FILTERS = [
  "All Pujas",
  "Offline Home/Temple",
  "Online E-Puja",
  "1–5 Pandit Anushthan",
  "Drafts",
];

const money = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;
const hasOffline = (p) => (p.channels || []).some((x) => /offline/i.test(x));
const hasOnline = (p) => (p.channels || []).some((x) => /online/i.test(x));

export default function Puja({ pujas = [] }) {
  const navigate = useNavigate();
  const tableRef = useRef(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All Pujas");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);
  const [selectedPuja, setSelectedPuja] = useState(null);

  // Measure the visible catalog space in the browser so pagination adapts
  // to the actual viewport instead of relying on a fixed number of rows.
  useEffect(() => {
    const measureRows = () => {
      const element = tableRef.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const availableHeight = Math.max(
        240,
        window.innerHeight - rect.top - 112,
      );
      setPageSize(Math.max(3, Math.min(10, Math.floor(availableHeight / 66))));
    };
    measureRows();
    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(measureRows)
        : null;
    if (tableRef.current && observer) observer.observe(tableRef.current);
    window.addEventListener("resize", measureRows);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measureRows);
    };
  }, []);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return pujas.filter((p) => {
      const searchable =
        `${p.name || ""} ${p.deity || ""} ${p.category || ""} ${p.id || ""}`.toLowerCase();
      const matchesSearch = !term || searchable.includes(term);
      const matchesFilter =
        filter === "All Pujas" ||
        (filter === "Offline Home/Temple" && hasOffline(p)) ||
        (filter === "Online E-Puja" && hasOnline(p)) ||
        (filter === "1–5 Pandit Anushthan" &&
          (p.panditTiers || p.prices?.solo != null)) ||
        (filter === "Drafts" && p.status !== "Published");
      return matchesSearch && matchesFilter;
    });
  }, [pujas, search, filter]);

  useEffect(() => setPage(1), [search, filter, pageSize, pujas.length]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const visiblePujas = filtered.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize,
  );

  const offlineCount = pujas.filter(hasOffline).length;
  const onlineCount = pujas.filter(hasOnline).length;
  const draftCount = pujas.filter((p) => p.status !== "Published").length;

  const pageNumbers = useMemo(() => {
    if (totalPages <= 5)
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (safePage <= 3) return [1, 2, 3, 4, "...", totalPages];
    if (safePage >= totalPages - 2)
      return [
        1,
        "...",
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    return [1, "...", safePage - 1, safePage, safePage + 1, "...", totalPages];
  }, [safePage, totalPages]);

  return (
    <main className="min-h-[calc(100vh-61px)] bg-[#faf9f6] px-[26px] pt-6 pb-8 max-[1100px]:px-[18px] max-[560px]:px-3">
      <PageHeading
        title="Puja & Ritual Management"
        description="Manage Vedic pujas, havan rituals, online e-pujas, and dynamic 1/3/5-pandit offline pricing tiers."
        actions={
          <Button onClick={() => navigate("/puja/new")}>
            <Plus size={15} /> Add New Puja
          </Button>
        }
      />

      <div className="mb-4 grid grid-cols-4 gap-3 max-[760px]:grid-cols-2">
        <Stat label="TOTAL PUJAS" value={pujas.length} icon={Flame} />
        <Stat
          label="OFFLINE & MULTI-PANDIT"
          value={offlineCount}
          icon={CheckCircle2}
          tone="green"
        />
        <Stat
          label="ONLINE E-PUJAS"
          value={onlineCount}
          icon={Landmark}
          tone="purple"
        />
        <Stat
          label="DRAFTS & INACTIVE"
          value={draftCount}
          icon={Clock3}
          tone="rose"
        />
      </div>

      <section
        ref={tableRef}
        className="overflow-hidden rounded-[13px] border border-[#e8e2d8] bg-white shadow-[0_2px_6px_rgb(0_0_0_/_5%)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eee9e1] px-4 py-3">
          <div className="flex flex-wrap gap-1.5">
            {FILTERS.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setFilter(value)}
                className={`rounded-full px-3.5 py-2 text-[12px] font-semibold transition-colors ${filter === value ? "bg-[#f3ad1d] text-[#21190a]" : "bg-[#f1efe9] text-[#5e594f] hover:bg-[#e9e5dc]"}`}
              >
                {value}
                {value === "All Pujas" ? ` (${pujas.length})` : ""}
              </button>
            ))}
          </div>
          <label className="flex min-w-[220px] flex-1 items-center gap-2 rounded-[9px] border border-[#e8e2d8] bg-[#faf9f6] px-3 py-2.5 text-[#8a857c] sm:max-w-[340px]">
            <Search size={15} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search puja name, deity, category, or ID..."
              className="w-full bg-transparent text-[12px] outline-none"
            />
          </label>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] text-left">
            <thead className="bg-[#f7f4ed] text-[10px] font-bold uppercase tracking-wide text-[#858077]">
              <tr>
                {[
                  "Puja & Category",
                  "Execution Mode",
                  "Pandit Tiers & Pricing",
                  "Bookings",
                  "Status",
                  "Action",
                ].map((heading) => (
                  <th key={heading} className="px-4 py-3">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eee9e1]">
              {visiblePujas.length ? (
                visiblePujas.map((p) => (
                  <tr key={p.id} className="hover:bg-[#fffdf9]">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-[#fff0cd] text-[11px] font-bold text-[#936b12]">
                          {(p.name || "P")
                            .split(/\s+/)
                            .slice(0, 2)
                            .map((part) => part[0])
                            .join("")
                            .toUpperCase()}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[13px] font-semibold text-[#292722]">
                            {p.name}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#918b81]">
                            {p.id} · {p.deity} · {p.category}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex flex-wrap gap-1">
                        {hasOffline(p) && (
                          <Pill>
                            <Landmark size={12} className="mr-1 inline" />
                            Offline
                          </Pill>
                        )}
                        {hasOnline(p) && (
                          <Pill>
                            <Video size={12} className="mr-1 inline" />
                            Online
                          </Pill>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-[13px] font-semibold text-[#302e2a]">
                        1P: {money(p.prices?.solo)} · 3P:{" "}
                        {money(p.prices?.group)} · 5P: {money(p.prices?.grand)}
                      </p>
                      {hasOnline(p) && (
                        <p className="mt-1 text-[11px] text-[#918b81]">
                          Online: {money(p.prices?.online)}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-[13px] font-semibold text-[#302e2a]">
                      {Number(p.bookings || 0).toLocaleString("en-IN")} Bookings
                    </td>
                    <td className="px-4 py-3.5">
                      <Pill tone={p.status === "Published" ? "green" : "amber"}>
                        {p.status === "Published" ? "Active" : "Draft"}
                      </Pill>
                    </td>
                    <td className="px-4 py-3.5">
                      <button
                        type="button"
                        onClick={() => setSelectedPuja(p)}
                        className="inline-flex items-center gap-1 rounded-[7px] border border-[#e8e2d8] px-3 py-1.5 text-[13px] font-semibold text-[#514b41] hover:bg-[#fff7e7]"
                      >
                        {p.status === "Published" ? "Manage" : "Edit"}{" "}
                        <Pencil size={12} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-12 text-center text-[12px] text-[#918b81]"
                  >
                    No pujas found. Try another filter or add a new puja.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#eee9e1] px-4 py-3">
          <p className="text-[12px] text-[#858077]">
            Showing {filtered.length ? (safePage - 1) * pageSize + 1 : 0}–
            {Math.min(safePage * pageSize, filtered.length)} of{" "}
            {filtered.length} registered pujas
          </p>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Previous page"
              disabled={safePage === 1}
              onClick={() => setPage((v) => Math.max(1, v - 1))}
              className="grid size-7 place-items-center rounded-md border border-[#e8e2d8] text-[#625e57] disabled:opacity-35"
            >
              <ChevronLeft size={14} />
            </button>
            {pageNumbers.map((number, index) =>
              number === "..." ? (
                <span
                  key={`dots-${index}`}
                  className="px-1 text-[12px] text-[#918b81]"
                >
                  ...
                </span>
              ) : (
                <button
                  key={number}
                  type="button"
                  onClick={() => setPage(number)}
                  className={`grid size-7 place-items-center rounded-md text-[12px] font-semibold ${safePage === number ? "bg-[#f3ad1d] text-[#21190a]" : "border border-[#e8e2d8] text-[#625e57] hover:bg-[#fff7e7]"}`}
                >
                  {number}
                </button>
              ),
            )}
            <button
              type="button"
              aria-label="Next page"
              disabled={safePage === totalPages}
              onClick={() => setPage((v) => Math.min(totalPages, v + 1))}
              className="grid size-7 place-items-center rounded-md border border-[#e8e2d8] text-[#625e57] disabled:opacity-35"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {selectedPuja && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedPuja(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label="Puja details"
            className="w-full max-w-[520px] rounded-xl border border-[#e8e2d8] bg-white p-5 shadow-xl"
          >
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <h2 className="text-[17px] font-bold text-[#292722]">
                  {selectedPuja.name}
                </h2>
                <p className="mt-1 text-[11px] text-[#918b81]">
                  {selectedPuja.id} · {selectedPuja.deity}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close details"
                onClick={() => setSelectedPuja(null)}
                className="rounded-md p-1 text-[#746e64] hover:bg-[#f4f1eb]"
              >
                <X size={18} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-[12px]">
              <div className="rounded-lg bg-[#faf8f2] p-3">
                <p className="text-[10px] text-[#918b81]">Category</p>
                <p className="mt-1 font-semibold">{selectedPuja.category}</p>
              </div>
              <div className="rounded-lg bg-[#faf8f2] p-3">
                <p className="text-[10px] text-[#918b81]">Duration</p>
                <p className="mt-1 font-semibold">{selectedPuja.duration}</p>
              </div>
              <div className="col-span-2 rounded-lg bg-[#faf8f2] p-3">
                <p className="text-[10px] text-[#918b81]">Description</p>
                <p className="mt-1">
                  {selectedPuja.description || "No description added."}
                </p>
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <Button variant="outline" onClick={() => setSelectedPuja(null)}>
                Close
              </Button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
