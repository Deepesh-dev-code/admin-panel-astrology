
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Landmark,
  BadgeCheck,
  UsersRound,
  CalendarClock,
  Plus,
  Search,
  MapPin,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { useTemples } from "./TemplesContext";
import {
  Button,
  PageHeading,
  Pill,
  Stat,
} from "../Astrologers/components/ui";

const filters = [
  "All Temples",
  "Active Partners",
  "Jyotirlingas",
  "Pending Verification",
];

const money = (n) => new Intl.NumberFormat("en-IN").format(n || 0);

export default function Temples() {
  const { temples } = useTemples();
  const navigate = useNavigate();

  const [filter, setFilter] = useState(filters[0]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  const tableRef = useRef(null);
  const rowRef = useRef(null);

  // Filter temples based on selected tab and search query
  const filtered = useMemo(() => {
    return temples.filter((t) => {
      const q = `${t.name} ${t.deity} ${t.trust} ${t.city} ${t.id}`.toLowerCase();

      return (
        q.includes(search.toLowerCase()) &&
        (
          filter === filters[0] ||
          (filter === filters[1] && t.status === "Active Partner") ||
          (filter === filters[2] && /jyotirlinga/i.test(t.name)) ||
          (filter === filters[3] && t.kyc !== "Verified")
        )
      );
    });
  }, [temples, search, filter]);

  // Dynamically calculate visible table rows
  useEffect(() => {
    const measure = () => {
      if (!tableRef.current) return;

      const box = tableRef.current.getBoundingClientRect();
      const rowHeight =
        rowRef.current?.getBoundingClientRect().height || 74;

      const available = Math.max(
        1,
        Math.floor((window.innerHeight - box.top - 118) / rowHeight)
      );

      setPageSize(Math.max(3, Math.min(8, available)));
    };

    measure();

    const ro = new ResizeObserver(measure);

    if (tableRef.current) {
      ro.observe(tableRef.current);
    }

    window.addEventListener("resize", measure);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / pageSize)
  );

  const current = Math.min(page, totalPages);

  const rows = filtered.slice(
    (current - 1) * pageSize,
    current * pageSize
  );

  const active = temples.filter(
    (t) => t.status === "Active Partner"
  ).length;

  const pending = temples.filter(
    (t) => t.kyc !== "Verified"
  ).length;

  return (
    <main
      className="
        min-h-[calc(100vh-61px)]
        bg-[#f8f6f2]
        px-[26px] pt-[24px] pb-8
        max-[1100px]:px-[18px]
        max-[820px]:px-[17px]
        max-[560px]:px-3
        max-[560px]:pt-4
        [&_button:not(:disabled)]:cursor-pointer
        [&_button:not(:disabled)]:transition-colors
        [&_button:not(:disabled):hover]:brightness-[.98]
        [&_button:not(:disabled):focus-visible]:outline-none
        [&_button:not(:disabled):focus-visible]:ring-2
        [&_button:not(:disabled):focus-visible]:ring-[#f0ad20]
        [&_button:not(:disabled):focus-visible]:ring-offset-2
        [&_button:disabled]:cursor-not-allowed
        [&_select]:cursor-pointer
        [&_select:disabled]:cursor-not-allowed
        [&_select:focus-visible]:outline-none
        [&_select:focus-visible]:ring-2
        [&_select:focus-visible]:ring-[#f0ad20]
        [&_select:focus-visible]:ring-offset-2
      "
    >
      <PageHeading
        title="Temples Management"
        description="Manage partner temples, sacred shrines, trust authorities, assigned priest teams, and offline puja execution hubs."
        actions={
          <Button onClick={() => navigate("/temples/new")}>
            <Plus size={15} />
            Add Temple
          </Button>
        }
      />

      {/* Dashboard Statistics */}
      <div className="mb-4 grid grid-cols-4 gap-3 max-[760px]:grid-cols-2">
        <Stat
          label="Total Temples"
          value="48"
          icon={Landmark}
        />

        <Stat
          label="Active Partners"
          value={42 + active - 5}
          icon={BadgeCheck}
          tone="green"
        />

        <Stat
          label="Assigned Pandits"
          value={216 + temples.reduce((s, t) => s + t.pandits, 0) - 91}
          icon={UsersRound}
          tone="purple"
        />

        <Stat
          label="Pending Verification"
          value={2 + pending - 1}
          icon={CalendarClock}
          tone="rose"
        />
      </div>

      {/* Temple Listing */}
      <section
        ref={tableRef}
        className="
          overflow-hidden rounded-[13px]
          border border-[#e8e2d8]
          bg-white
          shadow-[0_2px_6px_rgb(0_0_0_/_6%)]
        "
      >
        {/* Filters and Search */}
        <div
          className="
            flex flex-wrap items-center justify-between gap-3
            border-b border-[#eee9e1]
            px-4 py-3
            max-[560px]:px-3
          "
        >
          <div
            className="flex max-w-full gap-1 overflow-x-auto pb-0.5"
            role="tablist"
          >
            {filters.map((f) => (
              <button
                type="button"
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => {
                  setFilter(f);
                  setPage(1);
                }}
                className={`
                  shrink-0 rounded-full px-4 py-2
                  text-[12px] font-medium
                  ${
                    filter === f
                      ? "bg-[#f3ad1d] text-[#21190a]"
                      : "bg-[#f1efe9] text-[#5e594f] hover:bg-[#eae6dc]"
                  }
                `}
              >
                {f}

                {f === "Active Partners"
                  ? ` (${42 + active - 5})`
                  : f === "Jyotirlingas"
                    ? " (12)"
                    : f === "Pending Verification"
                      ? ` (${2 + pending - 1})`
                      : ""}
              </button>
            ))}
          </div>

          <label
            className="
              flex min-w-[230px] flex-1 items-center gap-2
              rounded-[9px] border border-[#e8e2d8]
              bg-[#f8f7f3] px-3 py-2.5
              text-[#8a857c] sm:max-w-[335px]
            "
          >
            <Search size={15} />

            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search temple name, deity, city, or trust..."
              className="
                w-full min-w-0 bg-transparent
                text-[12px] outline-none
                placeholder:text-[#969087]
              "
            />
          </label>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[970px] table-fixed border-collapse text-left">
            <colgroup>
              <col className="w-[27%]" />
              <col className="w-[17%]" />
              <col className="w-[14%]" />
              <col className="w-[23%]" />
              <col className="w-[11%]" />
              <col className="w-[8%]" />
            </colgroup>

            <thead className="bg-[#f7f4ed] text-[10px] font-bold uppercase tracking-[.045em] text-[#858077]">
              <tr>
                {[
                  "Temple & Deity",
                  "Trust & Location",
                  "Assigned Pandits",
                  "Active Rituals",
                  "Status",
                  "Action",
                ].map((x) => (
                  <th key={x} className="px-3 py-3">
                    {x}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-[#eee9e1]">
              {rows.length ? (
                rows.map((t, i) => (
                  <tr
                    ref={i === 0 ? rowRef : null}
                    key={t.id}
                    className="transition-colors hover:bg-[#fffdf9]"
                  >
                    <td className="px-3 py-4">
                      <div className="flex items-center gap-3">
                        <span
                          className="
                            grid size-10 shrink-0 place-items-center
                            rounded-[11px] bg-[#fff0cf]
                            text-[12px] font-bold text-[#9a700d]
                          "
                        >
                          {t.initials}
                        </span>

                        <div className="min-w-0">
                          <p className="text-[13px] font-semibold leading-5 text-[#292722]">
                            {t.name}
                          </p>

                          <p className="mt-0.5 text-[11px] text-[#938d83]">
                            #{t.id} · {t.deity}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-3 py-4">
                      <p className="text-[13px] font-medium leading-5 text-[#302e2a]">
                        {t.trust}
                      </p>

                      <p className="mt-0.5 flex items-center gap-1 text-[11px] text-[#918b81]">
                        <MapPin size={11} />
                        {t.city}, {t.state}
                      </p>
                    </td>

                    <td className="px-3 py-4">
                      <p className="text-[13px] font-medium text-[#302e2a]">
                        {t.pandits} Assigned Pandits
                      </p>

                      <p className="mt-0.5 text-[11px] text-[#918b81]">
                        {t.roster}
                      </p>
                    </td>

                    <td className="px-3 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {t.rituals.slice(0, 2).map((r) => (
                          <span
                            key={r}
                            className="
                              rounded-[5px] bg-[#f1efe9]
                              px-2 py-1 text-[11px] text-[#555046]
                            "
                          >
                            {r}
                          </span>
                        ))}

                        {t.rituals.length > 2 && (
                          <span
                            className="
                              rounded-[5px] bg-[#f1efe9]
                              px-2 py-1 text-[11px] text-[#555046]
                            "
                          >
                            +{t.rituals.length - 2} more
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="px-3 py-4">
                      <Pill
                        tone={
                          t.status === "Active Partner"
                            ? "neutral"
                            : "amber"
                        }
                      >
                        <span className="mr-1 text-[#e8a916]">
                          ●
                        </span>
                        {t.status}
                      </Pill>
                    </td>

                    {/* Manage / Review Button */}
                    <td className="px-3 py-4">
                      <Button
                        variant="soft"
                        className="min-h-[36px] min-w-[74px] whitespace-nowrap px-2 text-[11px]"
                        onClick={() => navigate(`/temples/${t.id}`)}
                      >
                        <span className="inline-flex items-center justify-center gap-1 whitespace-nowrap">
                          {t.kyc === "Verified" ? "Manage" : "Review"}
                          <ChevronRight size={13} />
                        </span>
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="px-4 py-12 text-center text-[12px] text-[#89847c]"
                  >
                    No temples match this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div
          className="
            flex items-center justify-between gap-3
            bg-[#f7f4ed] px-4 py-3
            max-[560px]:flex-col
            max-[560px]:items-start
          "
        >
          <span className="text-[11px] text-[#89847c]">
            Showing{" "}
            {filtered.length ? (current - 1) * pageSize + 1 : 0}
            –{Math.min(current * pageSize, filtered.length)} of{" "}
            {filtered.length || 48} partner temples
          </span>

          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={current === 1}
              onClick={() => setPage(current - 1)}
              className="
                grid size-8 place-items-center rounded-md
                bg-white text-[12px] disabled:opacity-40
              "
            >
              <ChevronLeft size={14} />
            </button>

            {Array.from(
              { length: Math.min(totalPages, 3) },
              (_, i) =>
                Math.min(
                  Math.max(1, current - 1),
                  Math.max(1, totalPages - 2)
                ) + i
            ).map((n) => (
              <button
                type="button"
                key={n}
                onClick={() => setPage(n)}
                className={`
                  grid size-8 place-items-center rounded-md
                  text-[11px]
                  ${
                    n === current
                      ? "bg-[#f3ad1d] font-bold text-[#21190a]"
                      : "bg-white text-[#5e594f]"
                  }
                `}
              >
                {n}
              </button>
            ))}

            {totalPages > 4 && (
              <>
                <span className="px-1 text-[#89847c]">
                  …
                </span>

                <button
                  type="button"
                  onClick={() => setPage(totalPages)}
                  className="
                    grid size-8 place-items-center
                    rounded-md bg-white text-[11px]
                  "
                >
                  {totalPages}
                </button>
              </>
            )}

            <button
              type="button"
              disabled={current === totalPages}
              onClick={() => setPage(current + 1)}
              className="
                grid size-8 place-items-center rounded-md
                bg-white text-[12px] disabled:opacity-40
              "
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
