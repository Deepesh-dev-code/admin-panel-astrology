import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Activity, BadgeCheck, Filter, Plus, Star, Users } from "lucide-react";
import {
  Button,
  PageHeading,
  Pill,
  SearchBox,
  Stat,
  Pager,
} from "./components/ui";
const tabs = [
  "All Astrologers",
  "Categories",
  "Boosted (70/30)",
  "Intro Audio",
  "Discount Offers",
  "Pending KYC",
];
const fmt = (n) => new Intl.NumberFormat("en-IN").format(n || 0);
export default function Astrologers({ astrologers }) {
  const nav = useNavigate();
  // Listing controls and measured page size keep the table responsive.
  const [tab, setTab] = useState(tabs[0]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const panel = useRef(null),
    toolbar = useRef(null),
    thead = useRef(null),
    footer = useRef(null),
    row = useRef(null),
    sizeRef = useRef(5);
  const filtered = astrologers.filter((astrologer) => {
    const normalizedQuery = query.toLowerCase();
    const matchesSearch =
      !normalizedQuery ||
      `${astrologer.name} ${astrologer.id} ${astrologer.expertise} ${astrologer.languages.join(" ")}`
        .toLowerCase()
        .includes(normalizedQuery);
    const matchesTab =
      tab === tabs[0] ||
      tab === "Categories" ||
      (tab === "Boosted (70/30)"
        ? astrologer.boostActive
        : tab === "Intro Audio"
          ? astrologer.intro !== "Approved & Live"
          : tab === "Discount Offers"
            ? astrologer.boost.includes("Promo")
            : astrologer.kyc !== "Verified");
    return matchesSearch && matchesTab;
  });

  // Recalculate visible table rows when the panel or viewport changes size.
  useEffect(() => {
    const measure = () => {
      if (
        !panel.current ||
        !toolbar.current ||
        !thead.current ||
        !footer.current ||
        !row.current
      ) {
        return;
      }

      const panelTop = panel.current.getBoundingClientRect().top;
      const availableHeight =
        window.innerHeight -
        panelTop -
        toolbar.current.getBoundingClientRect().height -
        thead.current.getBoundingClientRect().height -
        footer.current.getBoundingClientRect().height -
        30;
      const rowHeight = row.current.getBoundingClientRect().height;
      if (!rowHeight) return;

      const nextPageSize = Math.max(
        1,
        Math.floor(availableHeight / rowHeight),
      );
      if (nextPageSize !== sizeRef.current) {
        sizeRef.current = nextPageSize;
        setPageSize(nextPageSize);
        setPage(1);
      }
    };

    measure();
    const nodes = [
      panel.current,
      toolbar.current,
      thead.current,
      footer.current,
      row.current,
    ].filter(Boolean);
    const ro = new ResizeObserver(measure);
    nodes.forEach((n) => ro.observe(n));
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [filtered.length]);
  const total = Math.max(1, Math.ceil(filtered.length / pageSize)),
    safe = Math.min(page, total),
    shown = filtered.slice((safe - 1) * pageSize, safe * pageSize);
  const statusTone = (s) =>
    s === "Online"
      ? "green"
      : s === "Under Review"
        ? "blue"
        : s === "Suspended"
          ? "rose"
          : "neutral";
  return (
    <main className="min-h-[calc(100vh-61px)] bg-[#f8f6f2] px-[26px] pt-[24px] pb-7 max-[1100px]:px-[18px] max-[820px]:px-[17px] max-[560px]:px-3 max-[560px]:pt-4 [&_button:not(:disabled)]:cursor-pointer [&_button]:transition-colors [&_a]:cursor-pointer">
      {/* Page heading, navigation actions, and live summary cards. */}
      <PageHeading
        title="Astrologers Management"
        description="Manage astrologer profiles, categories, verification status, profile boosts, audio, and payout campaigns."
        actions={
          <>
            <Button
              variant="outline"
              onClick={() => nav("/astrologer-categories")}
            >
              <Filter size={13} /> Manage Categories
            </Button>
            <Button onClick={() => nav("/astrologers/new")}>
              <Plus size={14} /> Add Astrologer
            </Button>
          </>
        }
      />
      <div className="mb-4 grid grid-cols-4 gap-3 max-[700px]:grid-cols-2">
        <Stat
          label="Total Astrologers"
          value={fmt(1240 + Math.max(0, astrologers.length - 6))}
          icon={Users}
        />
        <Stat
          label="Online Now"
          value={fmt(
            412 + astrologers.filter((a) => a.status === "Online").length - 3,
          )}
          icon={Activity}
          tone="green"
        />
        <Stat
          label="Boosted Profiles"
          value={fmt(86 + astrologers.filter((a) => a.boostActive).length - 2)}
          icon={Star}
          tone="purple"
        />
        <Stat
          label="Pending Approvals"
          value={fmt(
            14 +
              astrologers.filter((a) => a.application === "Pending").length -
              1,
          )}
          icon={BadgeCheck}
          tone="rose"
        />
      </div>
      <section
        ref={panel}
        className="overflow-hidden rounded-[13px] border border-[#e8e2d8] bg-white shadow-[0_2px_6px_rgb(0_0_0_/_6%)]"
      >
        {/* Tab filters and search controls. */}
        <div
          ref={toolbar}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eee9e1] px-4 py-3"
        >
          <div
            className="flex max-w-full gap-1 overflow-x-auto pb-0.5"
            role="tablist"
          >
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => {
                  if (t === "Categories") {
                    nav("/astrologer-categories");
                    return;
                  }
                  setTab(t);
                  setPage(1);
                }}
                role="tab"
                aria-selected={tab === t}
                className={`shrink-0 rounded-[12px] px-3 py-2 text-[12px] font-semibold transition-colors ${tab === t ? "bg-[#f3ad1d] text-[#21190a]" : "bg-[#f8f6f2] text-[#6c675f] hover:bg-[#f1eee7]"}`}
              >
                {t}
                {t === "Categories" ? ` (${8})` : ""}
              </button>
            ))}
          </div>
          <div className="w-full max-w-[260px]">
            <SearchBox
              value={query}
              onChange={(v) => {
                setQuery(v);
                setPage(1);
              }}
              placeholder="Search name, expertise, or ID..."
            />
          </div>
        </div>
        {/* Scrollable records table and responsive pagination. */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] table-fixed border-collapse text-left">
            <colgroup>
              <col className="w-[25%]" />
              <col className="w-[21%]" />
              <col className="w-[15%]" />
              <col className="w-[14%]" />
              <col className="w-[12%]" />
              <col className="w-[13%]" />
            </colgroup>
            <thead
              ref={thead}
              className="bg-[#fbfaf8] text-[10px] font-bold uppercase tracking-[.05em] text-[#858077]"
            >
              <tr>
                {[
                  "Astrologer",
                  "Expertise & Languages",
                  "Rate & Rating",
                  "Promo / Boost",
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
              {shown.length ? (
                shown.map((a, i) => (
                  <tr
                    key={a.id}
                    ref={i === 0 ? row : null}
                    className="h-[67px] transition-colors hover:bg-[#fffdf9]"
                  >
                    <td className="px-3 py-2">
                      <div className="flex items-center gap-2.5">
                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#fff2d7] text-[12px] font-bold text-[#a87408]">
                          {a.avatar}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-semibold text-[#302e2a]">
                            {a.name}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#938d83]">
                            {a.id} · {a.experience} Yrs Exp
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-2">
                      <p className="text-[12px] font-semibold text-[#514d46]">
                        {a.expertise}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-[#918b81]">
                        {a.languages.join(", ")}
                      </p>
                    </td>
                    <td className="px-3 py-2">
                      <p className="text-[13px] font-semibold text-[#302e2a]">
                        ₹{a.rate}/min
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 text-[11px] text-[#8a8378]">
                        <Star
                          size={11}
                          className="fill-[#f2b323] text-[#f2b323]"
                        />
                        {a.rating} <span>({a.reviews})</span>
                      </p>
                    </td>
                    <td className="px-3 py-2">
                      <Pill
                        tone={
                          a.boostActive
                            ? "purple"
                            : a.boost.includes("Pending")
                              ? "amber"
                              : "neutral"
                        }
                      >
                        {a.boost}
                      </Pill>
                    </td>
                    <td className="px-3 py-2">
                      <Pill tone={statusTone(a.status)}>{a.status}</Pill>
                    </td>
                    <td className="px-3 py-2">
                      <Button
                        variant="outline"
                        onClick={() =>
                          nav(
                            `/astrologers/${a.id}${a.application === "Pending" ? "/review" : ""}`,
                          )
                        }
                      >
                        {a.application === "Pending" ? "Review" : "Manage"}{" "}
                        <span>›</span>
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
                    No astrologers match this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div ref={footer}>
          <Pager page={safe} total={total} onChange={setPage} />
        </div>
      </section>
    </main>
  );
}
