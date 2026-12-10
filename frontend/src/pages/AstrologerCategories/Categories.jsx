import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Grid2X2, Plus, ChevronRight } from "lucide-react";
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
  const [filter, setFilter] = useState("All Categories");
  const [query, setQuery] = useState("");

  function updateCategory(id, updates) {
    setCategories((current) =>
      current.map((category) =>
        category.id === id ? { ...category, ...updates } : category,
      ),
    );
  }

  const activeCount = categories.filter((c) => c.status === "Active").length;
  const hiddenCount = categories.length - activeCount;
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
    <main className="min-h-[calc(100vh-61px)] bg-[#f8f6f2] px-[30px] pt-6 pb-10 max-[820px]:px-4 max-[560px]:px-3">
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

      <div className="mb-5 grid grid-cols-3 gap-4 max-[700px]:grid-cols-1">
        <Stat
          label="Total Categories"
          value={categories.length}
          icon={Grid2X2}
        />
        <Stat
          label="Active on App & Web"
          value={activeCount}
          icon={Eye}
          tone="green"
        />
        <Stat
          label="Hidden / Draft"
          value={hiddenCount}
          icon={EyeOff}
          tone="purple"
        />
      </div>

      <Panel className="!overflow-hidden !p-0">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#eee9e1] bg-white px-5 py-4">
          <div className="flex flex-wrap gap-2">
            {["All Categories", "Active", "Hidden"].map((tab) => {
              const count =
                tab === "All Categories"
                  ? categories.length
                  : tab === "Active"
                    ? activeCount
                    : hiddenCount;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`rounded-full px-4 py-2 text-[12px] font-semibold transition-colors ${filter === tab ? "bg-[#f3ad1d] text-[#21190a] shadow-sm" : "border border-[#eee9e1] bg-[#faf9f6] text-[#6c675f] hover:bg-[#f1eee7]"}`}
                >
                  {tab} <span className="opacity-75">({count})</span>
                </button>
              );
            })}
          </div>
          <div className="w-full max-w-[300px]">
            <SearchBox
              value={query}
              onChange={setQuery}
              placeholder="Search category name or keyword..."
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead className="bg-[#f8f6f2] text-[10px] font-bold uppercase tracking-[0.07em] text-[#89847c]">
              <tr>
                {[
                  "Category",
                  "Description",
                  "Assigned Astrologers",
                  "Status",
                  "Action",
                ].map((heading) => (
                  <th key={heading} className="px-5 py-4">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eee9e1]">
              {list.map((category) => {
                const count = astrologers.filter((astrologer) =>
                  (astrologer.categories || []).includes(category.id),
                ).length;
                return (
                  <tr
                    key={category.id}
                    className="h-[76px] bg-white transition-colors hover:bg-[#fffdf9]"
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-[#f1e4c7] bg-[#fff5df] text-[17px] text-[#ba8b24]">
                          {category.icon}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[13px] font-semibold text-[#302e2a]">
                            {category.name}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#999287]">
                            {category.id}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="max-w-[260px] px-5 py-3 text-[12px] leading-5 text-[#77736c]">
                      {category.tagline}
                    </td>
                    <td className="px-5 py-3">
                      <span className="text-[14px] font-semibold text-[#302e2a]">
                        {count}
                      </span>
                      <span className="ml-1.5 text-[11px] text-[#89847c]">
                        Astrologers
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <Pill
                        tone={
                          category.status === "Active" ? "green" : "neutral"
                        }
                      >
                        {category.status}
                      </Pill>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            nav(`/astrologer-categories/${category.id}/edit`)
                          }
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#e9e5dc] bg-white px-3 text-[12px] font-semibold text-[#514b42] transition-colors hover:border-[#e8b43d] hover:bg-[#fff8e9]"
                        >
                          Manage <ChevronRight size={15} />
                        </button>
                        <button
                          type="button"
                          aria-label={`Toggle ${category.name}`}
                          aria-pressed={category.status === "Active"}
                          onClick={() =>
                            updateCategory(category.id, {
                              status:
                                category.status === "Active"
                                  ? "Hidden"
                                  : "Active",
                              app: category.status !== "Active",
                            })
                          }
                          className={`relative h-5 w-9 rounded-full p-0.5 transition-colors ${category.status === "Active" ? "bg-[#f0ad20]" : "bg-[#d8d4cc]"}`}
                        >
                          <span
                            className={`block size-4 rounded-full bg-white shadow-sm transition-transform ${category.status === "Active" ? "translate-x-4" : ""}`}
                          />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {list.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-12 text-center text-[13px] text-[#89847c]"
                  >
                    No categories found. Try changing your search or filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#eee9e1] bg-white px-5 py-4 text-[11px] text-[#918b81]">
          <span>
            Showing {list.length} of {categories.length} consultation categories
            synced with AstroMul ecosystem
          </span>
          <span>Last cloud sync: just now</span>
        </div>
      </Panel>
    </main>
  );
}
