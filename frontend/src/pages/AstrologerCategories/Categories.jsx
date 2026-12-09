import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Grid2X2, Plus } from "lucide-react";
import {
  Button,
  PageHeading,
  Panel,
  Pill,
  SearchBox,
  Stat,
} from "../Astrologers/components/ui";
export default function Categories({ categories, astrologers, setCategories }) {
  const nav = useNavigate();
  // Listing filters and category visibility updates.
  const [filter, setFilter] = useState("All Categories");
  const [query, setQuery] = useState("");
  // Keep the shared category collection in sync with the listing toggle.
  function updateCategory(id, updates) {
    setCategories((current) =>
      current.map((category) =>
        category.id === id ? { ...category, ...updates } : category,
      ),
    );
  }
  const list = categories.filter(
    (category) =>
      (filter === "All Categories" ||
        (filter === "Active"
          ? category.status === "Active"
          : category.status !== "Active")) &&
      `${category.name} ${category.id} ${category.tagline}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  return (
    <main className="min-h-[calc(100vh-61px)] bg-[#f8f6f2] px-[26px] pt-5 pb-8 max-[820px]:px-4 max-[560px]:px-3 [&_button:not(:disabled)]:cursor-pointer [&_button]:transition-colors [&_a]:cursor-pointer">
      {/* Category page heading and collection summary. */}
      <PageHeading
        title="Astrologer Categories"
        description="Manage consultation categories and specialties displayed across the Customer App, Astrologer App, and Website."
        back="/astrologers"
        actions={
          <Button onClick={() => nav("/astrologer-categories/new")}>
            <Plus size={14} /> Add Category
          </Button>
        }
      />
      <div className="mb-4 grid grid-cols-3 gap-3 max-[600px]:grid-cols-1">
        <Stat
          label="Total Categories"
          value={categories.length}
          icon={Grid2X2}
        />
        <Stat
          label="Active on App & Web"
          value={categories.filter((c) => c.status === "Active").length}
          icon={Eye}
          tone="green"
        />
        <Stat
          label="Hidden / Draft"
          value={categories.filter((c) => c.status !== "Active").length}
          icon={EyeOff}
          tone="purple"
        />
      </div>
      <Panel className="!p-0">
        {/* Status tabs and category search. */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eee9e1] px-4 py-3">
          <div className="flex gap-1">
            {["All Categories", "Active", "Hidden"].map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`rounded-[12px] px-3 py-2 text-[12px] font-semibold transition-colors ${filter === t ? "bg-[#f3ad1d] text-[#21190a]" : "bg-[#f8f6f2] text-[#6c675f] hover:bg-[#f1eee7]"}`}
              >
                {t}
                {t === "All Categories"
                  ? ` (${categories.length})`
                  : t === "Active"
                    ? ` (${categories.filter((c) => c.status === "Active").length})`
                    : ` (${categories.filter((c) => c.status !== "Active").length})`}
              </button>
            ))}
          </div>
          <div className="w-full max-w-[260px]">
            <SearchBox
              value={query}
              onChange={setQuery}
              placeholder="Search category name or keyword..."
            />
          </div>
        </div>
        {/* Category details, assigned astrologer counts, and visibility action. */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left">
            <thead className="bg-[#fbfaf8] text-[10px] font-bold uppercase tracking-wide text-[#89847c]">
              <tr>
                {[
                  "Category",
                  "Description",
                  "Assigned Astrologers",
                  "Status",
                  "Action",
                ].map((x) => (
                  <th key={x} className="px-4 py-3">
                    {x}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eee9e1]">
              {list.map((c) => {
                const count = astrologers.filter((a) =>
                  a.categories.includes(c.id),
                ).length;
                return (
                  <tr
                    key={c.id}
                    className="h-[61px] transition-colors hover:bg-[#fffdf9]"
                  >
                    <td className="px-4 py-2">
                      <div className="flex items-center gap-2.5">
                        <span className="grid size-8 place-items-center rounded-lg bg-[#fff4dc] text-[14px] text-[#ba8b24]">
                          {c.icon}
                        </span>
                        <div>
                          <p className="text-[13px] font-semibold text-[#302e2a]">
                            {c.name}
                          </p>
                          <p className="text-[11px] text-[#999287]">{c.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="max-w-[230px] px-4 py-2 text-[12px] text-[#77736c]">
                      {c.tagline}
                    </td>
                    <td className="px-4 py-2">
                      <b className="text-[13px] font-semibold">{count}</b>
                      <span className="ml-1 text-[11px] text-[#89847c]">
                        Astrologers
                      </span>
                    </td>
                    <td className="px-4 py-2">
                      <Pill tone={c.status === "Active" ? "green" : "neutral"}>
                        {c.status}
                      </Pill>
                    </td>
                    <td className="px-4 py-2">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          className="min-h-[30px] px-3 py-[7px] text-[11px]"
                          onClick={() =>
                            nav(`/astrologer-categories/${c.id}/edit`)
                          }
                        >
                          Edit
                        </Button>
                        <button
                          type="button"
                          aria-label={`Toggle ${c.name}`}
                          onClick={() =>
                            updateCategory(c.id, {
                              status:
                                c.status === "Active" ? "Hidden" : "Active",
                              app: c.status !== "Active",
                            })
                          }
                          className={`h-5 w-9 rounded-full p-0.5 transition-colors ${c.status === "Active" ? "bg-[#f0ad20]" : "bg-[#d8d4cc]"}`}
                        >
                          <span
                            className={`block size-4 rounded-full bg-white transition-transform ${c.status === "Active" ? "translate-x-4" : ""}`}
                          />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#eee9e1] px-4 py-3 text-[11px] text-[#918b81]">
          <span>
            Showing all {list.length} consultation categories synced with
            AstroMul ecosystem
          </span>
          <span>Last cloud sync: just now</span>
        </div>
      </Panel>
    </main>
  );
}
